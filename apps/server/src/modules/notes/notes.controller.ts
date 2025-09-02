import { Body, Controller, Post, Req, UseGuards, Get, Query } from '@nestjs/common'
import { NotesService } from './notes.service'
import { JwtAuthGuard } from '../auth/jwt.guard'
import { NoteListDto } from './dto/note-list.dto'
import { NoteDetailDto } from './dto/note-detail.dto'
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger'
import { NoteUpsertDto } from './dto/note-upsert.dto'

@ApiTags('Notes')
@ApiBearerAuth()
@Controller('v1/note')
@UseGuards(JwtAuthGuard)
export class NotesController {
  constructor(private service: NotesService) {}

  @Post('list')
  @ApiOperation({ summary: '笔记列表' })
  async list(@Body() body: NoteListDto, @Req() req: any) {
    return this.service.list(req.user.id, body)
  }

  @Post('detail')
  @ApiOperation({ summary: '笔记详情' })
  async detail(@Body() body: NoteDetailDto, @Req() req: any) {
    return this.service.detail(req.user.id, body.id)
  }

  @Post('upsert')
  @ApiOperation({ summary: '创建/更新笔记（content 原样存储）' })
  async upsert(@Body() body: NoteUpsertDto, @Req() req: any) {
    return this.service.upsert(req.user.id, body)
  }

  @Post('batch-trash')
  @ApiOperation({ summary: '批量移入回收站' })
  async batchTrash(@Body() body: { ids: number[] }, @Req() req: any) {
    return this.service.batchTrash(req.user.id, body.ids)
  }

  @Get('history')
  @ApiOperation({ summary: '笔记历史版本列表' })
  async history(@Query() query: { noteId: number; page?: number; size?: number }, @Req() req: any) {
    return this.service.history(req.user.id, query)
  }

  @Get('version')
  @ApiOperation({ summary: '读取笔记指定版本' })
  async version(@Query() query: { noteId: number; version: number }, @Req() req: any) {
    return this.service.version(req.user.id, query)
  }

  @Post('rollback')
  @ApiOperation({ summary: '将指定版本内容回滚为当前内容' })
  async rollback(@Body() body: { noteId: number; version: number }, @Req() req: any) {
    return this.service.rollback(req.user.id, body)
  }
}

