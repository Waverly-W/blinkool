import { Controller, Post, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common'
import { FileInterceptor } from '@nestjs/platform-express'
import { JwtAuthGuard } from '../auth/jwt.guard'
import { createStorage } from '../../storage/storage.factory'
import multer from 'multer'
import { ApiBearerAuth, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger'
import { ApiBody } from '@nestjs/swagger'

const storage = createStorage()
const maxSize = Number(process.env.MAX_UPLOAD_SIZE || 10 * 1024 * 1024)

@ApiTags('Files')
@ApiBearerAuth()
@Controller()
@UseGuards(JwtAuthGuard)
export class FilesController {
  @Post('v1/file/upload')
  @ApiOperation({ summary: '上传文件（本地/对象存储）' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({ schema: { type: 'object', properties: { file: { type: 'string', format: 'binary' } } } })
  @UseInterceptors(
    FileInterceptor('file', {
      storage: multer.memoryStorage(),
      limits: { fileSize: maxSize },
    })
  )
  async upload(@UploadedFile() file: Express.Multer.File) {
    const res = await storage.upload({ buffer: file.buffer, filename: file.originalname, contentType: file.mimetype })
    // 兼容前端 upload.ts 期望的字段：{ url, filename, size, type }
    // 若使用 S3/R2，则 url 为你提供的公开域名直链（例如 https://pic.waverlywang.top/<key>）
    return { filename: res.name, url: res.url, size: res.size, type: res.type, name: res.name, path: res.path }
  }
}

