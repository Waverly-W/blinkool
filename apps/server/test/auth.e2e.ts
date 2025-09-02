import request from 'supertest'
import { Test } from '@nestjs/testing'
import type { INestApplication } from '@nestjs/common'
import * as dotenv from 'dotenv'
import { resolve } from 'path'

describe('Auth E2E', () => {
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

  it('login should return bearerToken', async () => {
    const server = app.getHttpServer()
    const res = await request(server)
      .post('/v1/user/login')
      .send({ name: 'admin', password: 'admin123' })
      .expect(201)

    expect(res.body.bearerToken).toBeDefined()
  })
})

