import { describe, it, expect, beforeEach, vi } from 'vitest'
import { searchNotes, getSearchSuggestions, getSearchHistory, addSearchHistory, clearSearchHistory } from './search'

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

describe('search API', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('searchNotes', () => {
    it('should search notes successfully', async () => {
      const result = await searchNotes({ query: '测试' })

      expect(result).toHaveProperty('notes')
      expect(result).toHaveProperty('total')
      expect(result).toHaveProperty('page')
      expect(result).toHaveProperty('size')
      expect(result).toHaveProperty('hasMore')
      expect(Array.isArray(result.notes)).toBe(true)
    })

    it('should filter by type', async () => {
      const result = await searchNotes({ query: '测试', type: 1 })

      expect(result.notes.every(note => note.type === 1)).toBe(true)
    })

    it('should handle empty query', async () => {
      const result = await searchNotes({})

      expect(result).toHaveProperty('notes')
      expect(Array.isArray(result.notes)).toBe(true)
    })
  })

  describe('getSearchSuggestions', () => {
    it('should get search suggestions for valid query', async () => {
      const result = await getSearchSuggestions('测试')

      expect(Array.isArray(result)).toBe(true)
      // 验证建议的结构
      if (result.length > 0) {
        expect(result[0]).toHaveProperty('type')
        expect(result[0]).toHaveProperty('value')
        expect(result[0]).toHaveProperty('count')
        expect(['content', 'tag']).toContain(result[0].type)
      }
    })

    it('should return empty array for empty query', async () => {
      const result = await getSearchSuggestions('')

      expect(Array.isArray(result)).toBe(true)
      expect(result).toHaveLength(0)
    })

    it('should return empty array for single character query', async () => {
      const result = await getSearchSuggestions('a')

      expect(Array.isArray(result)).toBe(true)
      expect(result).toHaveLength(0)
    })

    it('should extract different types of suggestions', async () => {
      const result = await getSearchSuggestions('关键词')

      expect(Array.isArray(result)).toBe(true)
      // 测试建议的多样性和去重
      const values = result.map(s => s.value)

      // 验证没有重复的建议
      expect(new Set(values).size).toBe(values.length)

      // 验证建议类型的有效性
      result.forEach(suggestion => {
        expect(['content', 'tag']).toContain(suggestion.type)
      })
    })
  })

  describe('search history', () => {
    it('should get empty search history initially', async () => {
      localStorageMock.getItem.mockReturnValue(null)

      const result = await getSearchHistory()

      expect(Array.isArray(result)).toBe(true)
      expect(result).toHaveLength(0)
    })

    it('should get existing search history', async () => {
      const mockHistory = ['测试1', '测试2']
      localStorageMock.getItem.mockReturnValue(JSON.stringify(mockHistory))

      const result = await getSearchHistory()

      expect(result).toEqual(mockHistory)
    })

    it('should add search history successfully', async () => {
      localStorageMock.getItem.mockReturnValue(JSON.stringify(['旧搜索']))

      await addSearchHistory('新搜索')

      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        'blinkool-search-history',
        JSON.stringify(['新搜索', '旧搜索'])
      )
    })

    it('should clear search history', async () => {
      await clearSearchHistory()

      expect(localStorageMock.removeItem).toHaveBeenCalledWith('blinkool-search-history')
    })
  })
})
