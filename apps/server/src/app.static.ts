import { INestApplication } from '@nestjs/common'
import { join } from 'path'
import { existsSync } from 'fs'
import { ExpressAdapter } from '@nestjs/platform-express'
import * as express from 'express'

export function setupStatic(app: INestApplication) {
  const uploadDir = process.env.UPLOAD_DIR || './uploads'
  const resolved = join(process.cwd(), uploadDir)
  if (!existsSync(resolved)) return

  const server = app.getHttpAdapter() as any as ExpressAdapter
  const instance = (server.getInstance?.() ?? server) as express.Express
  instance.use('/files', express.static(resolved))
  // 这样 /files/2025/09/01/xxx.png 可被直接访问
}

