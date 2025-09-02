import { Injectable } from '@nestjs/common'
import { PrismaService } from '../../prisma/prisma.service'

@Injectable()
export class NotesService {
  constructor(private prisma: PrismaService) {}

  async list(userId: number, dto: any) {
    const page = Number(dto.page ?? 1)
    const size = Number(dto.size ?? 20)
    const where: any = {
      accountId: userId,
      isArchived: dto.isArchived ?? false,
      isRecycle: dto.isRecycle ?? false,
    }
    if (dto.type !== undefined && dto.type !== -1) where.type = Number(dto.type)
    if (dto.searchText) where.content = { contains: String(dto.searchText), mode: 'insensitive' }
    if (dto.startDate || dto.endDate) {
      where.createdAt = {
        gte: dto.startDate ? new Date(dto.startDate) : undefined,
        lte: dto.endDate ? new Date(dto.endDate) : undefined,
      }
    }
    return this.prisma.note.findMany({
      where,
      orderBy: { createdAt: dto.orderBy === 'asc' ? 'asc' : 'desc' },
      take: size,
      skip: (page - 1) * size,
    })
  }

  async detail(userId: number, id: number) {
    return this.prisma.note.findFirst({ where: { id, accountId: userId } })
  }

  async upsert(userId: number, body: { id?: number; content?: string | null; type?: 0|1|2 }) {
    if (body.id) {
      // 保存更新前内容到历史表（若当前有内容）
      const existing = await this.prisma.note.findFirst({ where: { id: body.id, accountId: userId } })
      if (existing) {
        const lastVersion = await this.prisma.noteHistory.findFirst({
          where: { noteId: existing.id },
          orderBy: { version: 'desc' },
        })
        const nextVersion = (lastVersion?.version ?? 0) + 1
        await this.prisma.noteHistory.create({
          data: {
            noteId: existing.id,
            version: nextVersion,
            content: existing.content ?? '',
            accountId: userId,
          },
        })
      }

      return this.prisma.note.update({
        where: { id: body.id },
        data: {
          content: body.content ?? null,
          type: body.type ?? undefined,
        },
      })
    }
    return this.prisma.note.create({
      data: {
        accountId: userId,
        content: body.content ?? null,
        type: body.type ?? 1,
      },
    })
  }

  async batchTrash(userId: number, ids: number[]) {
    await this.prisma.note.updateMany({
      where: { id: { in: ids }, accountId: userId },
      data: { isRecycle: true },
    })
    return { success: true }
  }

  async history(userId: number, body: { noteId: number; page?: number; size?: number }) {
    const page = Number(body.page ?? 1)
    const size = Number(body.size ?? 20)
    return this.prisma.noteHistory.findMany({
      where: { noteId: Number(body.noteId), note: { accountId: userId } },
      orderBy: { version: 'desc' },
      take: size,
      skip: (page - 1) * size,
      select: { noteId: true, version: true, createdAt: true, accountId: true },
    })
  }

  async version(userId: number, body: { noteId: number; version: number }) {
    const row = await this.prisma.noteHistory.findFirst({
      where: { noteId: Number(body.noteId), version: Number(body.version), note: { accountId: userId } },
    })
    return row
  }

  async rollback(userId: number, body: { noteId: number; version: number }) {
    // 读取旧版本
    const ver = await this.version(userId, body)
    if (!ver) return null
    // 将当前内容写入历史，再把历史内容写回当前
    const existing = await this.prisma.note.findFirst({ where: { id: body.noteId, accountId: userId } })
    if (!existing) return null

    const lastVersion = await this.prisma.noteHistory.findFirst({ where: { noteId: existing.id }, orderBy: { version: 'desc' } })
    const nextVersion = (lastVersion?.version ?? 0) + 1
    await this.prisma.noteHistory.create({ data: { noteId: existing.id, version: nextVersion, content: existing.content ?? '', accountId: userId } })

    return this.prisma.note.update({ where: { id: body.noteId }, data: { content: ver.content } })
  }
}

