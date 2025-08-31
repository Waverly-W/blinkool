import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { NoteTypeFilter } from './note-type-filter'

describe('NoteTypeFilter', () => {
  const mockOnTypeChange = vi.fn()

  beforeEach(() => {
    mockOnTypeChange.mockClear()
  })

  it('should render all filter buttons', () => {
    render(
      <NoteTypeFilter
        activeType={-1}
        onTypeChange={mockOnTypeChange}
        currentPath="/notes"
      />
    )

    // 检查所有按钮是否存在
    expect(screen.getByTitle(/所有 - 显示所有类型的笔记/)).toBeInTheDocument()
    expect(screen.getByTitle(/闪念 - 快速记录的想法和灵感/)).toBeInTheDocument()
    expect(screen.getByTitle(/笔记 - 详细的笔记和文档/)).toBeInTheDocument()
    expect(screen.getByTitle(/待办 - 需要完成的任务和事项/)).toBeInTheDocument()
    expect(screen.getByTitle(/归档 - 已归档的笔记/)).toBeInTheDocument()
    expect(screen.getByTitle(/回收站 - 已删除的笔记/)).toBeInTheDocument()
  })

  it('should highlight active type', () => {
    render(
      <NoteTypeFilter
        activeType={1}
        onTypeChange={mockOnTypeChange}
        currentPath="/notes"
      />
    )

    const buttons = screen.getAllByRole('button')

    // 笔记类型按钮应该是激活状态
    const noteButton = screen.getByTitle(/笔记 - 详细的笔记和文档/)
    expect(noteButton).toHaveClass('bg-primary')
  })

  it('should call onTypeChange when button is clicked', () => {
    render(
      <NoteTypeFilter
        activeType={-1}
        onTypeChange={mockOnTypeChange}
        currentPath="/notes"
      />
    )

    // 点击闪念按钮
    const flashButton = screen.getByTitle(/闪念 - 快速记录的想法和灵感/)
    fireEvent.click(flashButton)

    expect(mockOnTypeChange).toHaveBeenCalledWith(0)
  })

  it('should handle all type filter correctly', () => {
    render(
      <NoteTypeFilter
        activeType={1}
        onTypeChange={mockOnTypeChange}
        currentPath="/notes"
      />
    )

    // 点击所有按钮
    const allButton = screen.getByTitle(/所有 - 显示所有类型的笔记/)
    fireEvent.click(allButton)

    expect(mockOnTypeChange).toHaveBeenCalledWith(-1)
  })

  it('should cycle through all types', () => {
    const { rerender } = render(
      <NoteTypeFilter
        activeType={-1}
        onTypeChange={mockOnTypeChange}
        currentPath="/notes"
      />
    )

    // 测试每个类型的切换
    const types = [
      { type: 0, title: /闪念 - 快速记录的想法和灵感/ },
      { type: 1, title: /笔记 - 详细的笔记和文档/ },
      { type: 2, title: /待办 - 需要完成的任务和事项/ },
      { type: -1, title: /所有 - 显示所有类型的笔记/ }
    ]

    types.forEach(({ type, title }) => {
      const button = screen.getByTitle(title)
      fireEvent.click(button)
      expect(mockOnTypeChange).toHaveBeenCalledWith(type)
    })
  })

  it('should highlight archived page correctly', () => {
    render(
      <NoteTypeFilter
        activeType={-1}
        onTypeChange={mockOnTypeChange}
        currentPath="/notes/archived"
        viewMode="archived"
      />
    )

    // 归档按钮应该是激活状态
    const archivedButton = screen.getByTitle(/归档 - 已归档的笔记/)
    expect(archivedButton).toHaveClass('bg-primary')
  })

  it('should highlight trash page correctly', () => {
    render(
      <NoteTypeFilter
        activeType={-1}
        onTypeChange={mockOnTypeChange}
        currentPath="/notes/trash"
        viewMode="trash"
      />
    )

    // 回收站按钮应该是激活状态
    const trashButton = screen.getByTitle(/回收站 - 已删除的笔记/)
    expect(trashButton).toHaveClass('bg-primary')
  })
})
