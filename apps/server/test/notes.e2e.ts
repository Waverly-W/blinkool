import request from 'supertest'
import { Test } from '@nestjs/testing'
import type { INestApplication } from '@nestjs/common'
import * as dotenv from 'dotenv'
import { resolve } from 'path'

describe('Notes E2E', () => {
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

  it('upsert -> list -> detail -> batch-trash', async () => {
    const server = app.getHttpServer()
    const token = await login()
    const content = '# 测试标题\n\n- [ ] 任务1'

    const upsert = await request(server)
      .post('/v1/note/upsert')
      .set('Authorization', `Bearer ${token}`)
      .send({ content, type: 1 })
      .expect(201)

    const noteId = upsert.body.id
    expect(noteId).toBeDefined()

    const list = await request(server)
      .post('/v1/note/list')
      .set('Authorization', `Bearer ${token}`)
      .send({ page: 1, size: 10 })
      .expect(201)

    expect(Array.isArray(list.body)).toBe(true)

    const detail = await request(server)
      .post('/v1/note/detail')
      .set('Authorization', `Bearer ${token}`)
      .send({ id: noteId })
      .expect(201)

    expect(detail.body?.id).toBe(noteId)
    expect(detail.body?.content).toBe(content)

    await request(server)
      .post('/v1/note/batch-trash')
      .set('Authorization', `Bearer ${token}`)
      .send({ ids: [noteId] })
      .expect(201)
  })
})

