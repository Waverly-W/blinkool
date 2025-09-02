"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let NotesService = class NotesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async list(userId, dto) {
        const page = Number(dto.page ?? 1);
        const size = Number(dto.size ?? 20);
        const where = {
            accountId: userId,
            isArchived: dto.isArchived ?? false,
            isRecycle: dto.isRecycle ?? false,
        };
        if (dto.type !== undefined && dto.type !== -1)
            where.type = Number(dto.type);
        if (dto.searchText)
            where.content = { contains: String(dto.searchText), mode: 'insensitive' };
        if (dto.startDate || dto.endDate) {
            where.createdAt = {
                gte: dto.startDate ? new Date(dto.startDate) : undefined,
                lte: dto.endDate ? new Date(dto.endDate) : undefined,
            };
        }
        return this.prisma.note.findMany({
            where,
            orderBy: { createdAt: dto.orderBy === 'asc' ? 'asc' : 'desc' },
            take: size,
            skip: (page - 1) * size,
        });
    }
    async detail(userId, id) {
        return this.prisma.note.findFirst({ where: { id, accountId: userId } });
    }
    async upsert(userId, body) {
        if (body.id) {
            // 保存更新前内容到历史表（若当前有内容）
            const existing = await this.prisma.note.findFirst({ where: { id: body.id, accountId: userId } });
            if (existing) {
                const lastVersion = await this.prisma.noteHistory.findFirst({
                    where: { noteId: existing.id },
                    orderBy: { version: 'desc' },
                });
                const nextVersion = (lastVersion?.version ?? 0) + 1;
                await this.prisma.noteHistory.create({
                    data: {
                        noteId: existing.id,
                        version: nextVersion,
                        content: existing.content ?? '',
                        accountId: userId,
                    },
                });
            }
            return this.prisma.note.update({
                where: { id: body.id },
                data: {
                    content: body.content ?? null,
                    type: body.type ?? undefined,
                },
            });
        }
        return this.prisma.note.create({
            data: {
                accountId: userId,
                content: body.content ?? null,
                type: body.type ?? 1,
            },
        });
    }
    async batchTrash(userId, ids) {
        await this.prisma.note.updateMany({
            where: { id: { in: ids }, accountId: userId },
            data: { isRecycle: true },
        });
        return { success: true };
    }
    async history(userId, body) {
        const page = Number(body.page ?? 1);
        const size = Number(body.size ?? 20);
        return this.prisma.noteHistory.findMany({
            where: { noteId: Number(body.noteId), note: { accountId: userId } },
            orderBy: { version: 'desc' },
            take: size,
            skip: (page - 1) * size,
            select: { noteId: true, version: true, createdAt: true, accountId: true },
        });
    }
    async version(userId, body) {
        const row = await this.prisma.noteHistory.findFirst({
            where: { noteId: Number(body.noteId), version: Number(body.version), note: { accountId: userId } },
        });
        return row;
    }
    async rollback(userId, body) {
        // 读取旧版本
        const ver = await this.version(userId, body);
        if (!ver)
            return null;
        // 将当前内容写入历史，再把历史内容写回当前
        const existing = await this.prisma.note.findFirst({ where: { id: body.noteId, accountId: userId } });
        if (!existing)
            return null;
        const lastVersion = await this.prisma.noteHistory.findFirst({ where: { noteId: existing.id }, orderBy: { version: 'desc' } });
        const nextVersion = (lastVersion?.version ?? 0) + 1;
        await this.prisma.noteHistory.create({ data: { noteId: existing.id, version: nextVersion, content: existing.content ?? '', accountId: userId } });
        return this.prisma.note.update({ where: { id: body.noteId }, data: { content: ver.content } });
    }
};
exports.NotesService = NotesService;
exports.NotesService = NotesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], NotesService);
//# sourceMappingURL=notes.service.js.map