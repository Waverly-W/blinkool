import 'reflect-metadata'
import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import { json, urlencoded } from 'express'
import * as dotenv from 'dotenv'
import { setupStatic } from './app.static'
import { ValidationPipe } from '@nestjs/common'

dotenv.config()

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true })
  app.setGlobalPrefix('api')
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }))
  app.use(json({ limit: process.env.MAX_UPLOAD_SIZE || '10mb' }))
  app.use(urlencoded({ extended: true }))

  setupStatic(app)

  try {
    const config = new DocumentBuilder()
      .setTitle('Blinkool API')
      .setDescription('Backend for notes')
      .setVersion('1.0')
      .addBearerAuth()
      .build()
    const document = SwaggerModule.createDocument(app, config)
    SwaggerModule.setup('/api/api-docs', app, document)
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e)
    console.warn('Swagger init failed, continue without docs:', msg)
  }

  const port = Number(process.env.PORT || 8080)
  await app.listen(port)
  console.log(`API listening on http://localhost:${port}`)
}
bootstrap()

