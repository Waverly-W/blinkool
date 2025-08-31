import { describe, it, expect } from 'vitest'
import { login } from './auth'

describe('auth API', () => {
  describe('login', () => {
    it('should login successfully with correct credentials', async () => {
      const result = await login({ name: 'test', password: 'password' })
      
      expect(result).toEqual({
        bearerToken: 'mock-token-123'
      })
    })

    it('should throw error with incorrect credentials', async () => {
      await expect(
        login({ name: 'wrong', password: 'wrong' })
      ).rejects.toThrow()
    })

    it('should handle token field from response', async () => {
      // 测试 token 字段的归一化处理
      const result = await login({ name: 'test', password: 'password' })
      expect(result.bearerToken).toBe('mock-token-123')
    })
  })
})
