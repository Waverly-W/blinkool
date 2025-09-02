import request from 'supertest'
import { join, resolve } from 'path'
import { Test } from '@nestjs/testing'
import type { INestApplication } from '@nestjs/common'
import * as dotenv from 'dotenv'


describe('Upload E2E', () => {
  let app: INestApplication

  beforeAll(async () => {
    dotenv.config({ path: resolve(__dirname, '../.env') })
    const { AppModule } = await import('../src/app.module')
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile()
    app = moduleRef.createNestApplication()
    await app.init()
  })

  afterAll(async () => {
    await app.close()
  })

  async function login() {
    const server = app.getHttpServer()
    const res = await request(server).post('/v1/user/login').send({ name: 'admin', password: 'admin123' })
    return res.body.bearerToken as string
  }

  it('upload file should return url', async () => {
    const server = app.getHttpServer()
    const token = await login()
    const filePath = join(__dirname, 'fixtures', 'hello.txt')
    const content = 'hello world\n'

    require('fs').mkdirSync(join(__dirname, 'fixtures'), { recursive: true })
    require('fs').writeFileSync(filePath, content)

    const res = await request(server)
      .post('/v1/file/upload')
      .set('Authorization', `Bearer ${token}`)
      .attach('file', filePath)
      .expect(201)

    expect(res.body.url).toBeDefined()
  })
})

