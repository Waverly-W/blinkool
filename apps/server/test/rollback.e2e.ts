import request from 'supertest'
import { Test } from '@nestjs/testing'
import type { INestApplication } from '@nestjs/common'
import * as dotenv from 'dotenv'
import { resolve } from 'path'

describe('Rollback E2E', () => {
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

  it('create v0 -> update v1 -> rollback to v0', async () => {
    const server = app.getHttpServer()
    const token = await login()

    // 新建 v0
    const created = await request(server)
      .post('/v1/note/upsert')
      .set('Authorization', `Bearer ${token}`)
      .send({ content: 'v0', type: 1 })
      .expect(201)
    const noteId = created.body.id

    // 更新为 v1（历史 version=1 保存 v0）
    await request(server)
      .post('/v1/note/upsert')
      .set('Authorization', `Bearer ${token}`)
      .send({ id: noteId, content: 'v1' })
      .expect(201)

    // 回滚到版本1（v0）
    const rb = await request(server)
      .post('/v1/note/rollback')
      .set('Authorization', `Bearer ${token}`)
      .send({ noteId, version: 1 })
      .expect(201)

    // 读取当前详情应为 v0
    const detail = await request(server)
      .post('/v1/note/detail')
      .set('Authorization', `Bearer ${token}`)
      .send({ id: noteId })
      .expect(201)

    expect(detail.body?.content).toBe('v0')
  })
})

