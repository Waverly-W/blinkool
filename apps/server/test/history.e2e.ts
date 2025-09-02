import request from 'supertest'
import { Test } from '@nestjs/testing'
import type { INestApplication } from '@nestjs/common'
import * as dotenv from 'dotenv'
import { resolve } from 'path'

describe('History E2E', () => {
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

  it('upsert update twice -> history 2 versions -> read version 1', async () => {
    const server = app.getHttpServer()
    const token = await login()

    // 新建
    const created = await request(server)
      .post('/v1/note/upsert')
      .set('Authorization', `Bearer ${token}`)
      .send({ content: 'v0', type: 1 })
      .expect(201)
    const noteId = created.body.id

    // 第一次更新（会将 v0 写入历史 version=1）
    await request(server)
      .post('/v1/note/upsert')
      .set('Authorization', `Bearer ${token}`)
      .send({ id: noteId, content: 'v1' })
      .expect(201)

    // 第二次更新（会将 v1 写入历史 version=2）
    await request(server)
      .post('/v1/note/upsert')
      .set('Authorization', `Bearer ${token}`)
      .send({ id: noteId, content: 'v2' })
      .expect(201)

    // 查询历史（应有 2 条）
    const history = await request(server)
      .get('/v1/note/history')
      .set('Authorization', `Bearer ${token}`)
      .query({ noteId })
      .expect(200)

    expect(Array.isArray(history.body)).toBe(true)
    expect(history.body.length).toBeGreaterThanOrEqual(2)
    expect(history.body[0].version).toBeGreaterThanOrEqual(2)

    // 读取版本 1，内容应为 v0
    const version1 = await request(server)
      .get('/v1/note/version')
      .set('Authorization', `Bearer ${token}`)
      .query({ noteId, version: 1 })
      .expect(200)

    expect(version1.body?.content).toBe('v0')
  })
})

