import { describe, it, expect, beforeEach, vi } from 'vitest'
import { getToken, setToken, clearToken, isLoggedIn } from './auth'

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
}

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
})

describe('auth utils', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('getToken', () => {
    it('should return token from localStorage', () => {
      localStorageMock.getItem.mockReturnValue('test-token')
      expect(getToken()).toBe('test-token')
      expect(localStorageMock.getItem).toHaveBeenCalledWith('bearerToken')
    })

    it('should return null when no token', () => {
      localStorageMock.getItem.mockReturnValue(null)
      expect(getToken()).toBeNull()
    })
  })

  describe('setToken', () => {
    it('should save token to localStorage', () => {
      setToken('new-token')
      expect(localStorageMock.setItem).toHaveBeenCalledWith('bearerToken', 'new-token')
    })
  })

  describe('clearToken', () => {
    it('should remove token from localStorage', () => {
      clearToken()
      expect(localStorageMock.removeItem).toHaveBeenCalledWith('bearerToken')
    })
  })

  describe('isLoggedIn', () => {
    it('should return true when token exists', () => {
      localStorageMock.getItem.mockReturnValue('test-token')
      expect(isLoggedIn()).toBe(true)
    })

    it('should return false when no token', () => {
      localStorageMock.getItem.mockReturnValue(null)
      expect(isLoggedIn()).toBe(false)
    })
  })
})
