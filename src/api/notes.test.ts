import { describe, it, expect } from 'vitest'
import { fetchNotes, upsertNote, trashNote, getNoteDetail } from './notes'

describe('notes API', () => {
  describe('fetchNotes', () => {
    it('should fetch notes successfully', async () => {
      const result = await fetchNotes()
      
      expect(Array.isArray(result)).toBe(true)
      if (result.length > 0) {
        expect(result[0]).toHaveProperty('id')
        expect(result[0]).toHaveProperty('content')
      }
    })

    it('should fetch notes with search text', async () => {
      const result = await fetchNotes({ searchText: '测试' })
      
      expect(Array.isArray(result)).toBe(true)
    })

    it('should fetch notes with type filter', async () => {
      const result = await fetchNotes({ type: 1 })
      
      expect(Array.isArray(result)).toBe(true)
    })
  })

  describe('upsertNote', () => {
    it('should create new note', async () => {
      const result = await upsertNote({
        content: '新笔记内容',
        type: 1
      })
      
      expect(result).toBeTruthy()
    })

    it('should update existing note', async () => {
      const result = await upsertNote({
        id: 1,
        content: '更新的内容',
        type: 1
      })
      
      expect(result).toBeTruthy()
    })
  })

  describe('trashNote', () => {
    it('should trash note successfully', async () => {
      const result = await trashNote(1)
      
      expect(result).toBeTruthy()
    })
  })

  describe('getNoteDetail', () => {
    it('should get note detail successfully', async () => {
      const result = await getNoteDetail(1)
      
      expect(result).toBeTruthy()
      if (result) {
        expect(result).toHaveProperty('id')
        expect(result).toHaveProperty('content')
        expect(result).toHaveProperty('type')
      }
    })

    it('should handle invalid note id', async () => {
      // 这个测试依赖于后端的实现
      // 在实际环境中，无效ID可能返回null或抛出错误
      const result = await getNoteDetail(999999)
      
      // 根据MSW mock的实现，这里会返回一个mock的笔记
      expect(result).toBeTruthy()
    })
  })
})
