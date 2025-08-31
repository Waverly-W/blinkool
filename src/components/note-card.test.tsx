import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@/test/utils'
import { NoteCard } from './note-card'
import { Note } from '@/types/note'

// Mock next/link
vi.mock('next/link', () => ({
  default: ({ children, href }: { children: React.ReactNode; href: string }) => (
    <a href={href}>{children}</a>
  ),
}))

// Mock Date.prototype.toLocaleString
const mockToLocaleString = vi.fn(() => '2024/01/01 12:00')
global.Date.prototype.toLocaleString = mockToLocaleString

const mockNote: Note = {
  id: 1,
  content: '这是一个测试笔记内容 #测试标签 **粗体文本**',
  type: 1,
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-01T02:00:00Z',
  isFavorite: false,
}

describe('NoteCard', () => {
  it('should render note card with basic information', () => {
    render(<NoteCard note={mockNote} />)
    
    expect(screen.getByText('笔记')).toBeInTheDocument()
    expect(screen.getByText('这是一个测试笔记内容 #测试标签 粗体文本')).toBeInTheDocument()
    expect(screen.getByText('2024/01/01 12:00')).toBeInTheDocument()
  })

  it('should show favorite star when note is favorited', () => {
    const favoritedNote = { ...mockNote, isFavorite: true }
    render(<NoteCard note={favoritedNote} />)
    
    const star = document.querySelector('.lucide-star')
    expect(star).toBeInTheDocument()
  })

  it('should extract and display tags', () => {
    render(<NoteCard note={mockNote} />)
    
    expect(screen.getByText('#测试标签')).toBeInTheDocument()
  })

  it('should show different type badges', () => {
    // 测试闪念类型
    const flashNote = { ...mockNote, type: 0 as const }
    const { rerender } = render(<NoteCard note={flashNote} />)
    expect(screen.getByText('闪念')).toBeInTheDocument()

    // 测试待办类型
    const todoNote = { ...mockNote, type: 2 as const }
    rerender(<NoteCard note={todoNote} />)
    expect(screen.getByText('待办')).toBeInTheDocument()
  })

  it('should call onEdit when edit button is clicked', () => {
    const onEdit = vi.fn()
    render(<NoteCard note={mockNote} onEdit={onEdit} />)
    
    // 打开下拉菜单
    const menuButton = screen.getByRole('button')
    fireEvent.click(menuButton)
    
    // 点击编辑按钮
    const editButton = screen.getByText('编辑')
    fireEvent.click(editButton)
    
    expect(onEdit).toHaveBeenCalledWith(mockNote)
  })

  it('should call onTrash when delete button is clicked', () => {
    const onTrash = vi.fn()
    render(<NoteCard note={mockNote} onTrash={onTrash} />)
    
    // 打开下拉菜单
    const menuButton = screen.getByRole('button')
    fireEvent.click(menuButton)
    
    // 点击删除按钮
    const deleteButton = screen.getByText('删除')
    fireEvent.click(deleteButton)
    
    expect(onTrash).toHaveBeenCalledWith(mockNote)
  })

  it('should truncate long content', () => {
    const longContent = 'a'.repeat(300)
    const longNote = { ...mockNote, content: longContent }
    render(<NoteCard note={longNote} />)
    
    const contentElement = screen.getByText(/a+\.\.\./)
    expect(contentElement).toBeInTheDocument()
  })

  it('should render view details link', () => {
    render(<NoteCard note={mockNote} />)

    // 打开下拉菜单
    const menuButton = screen.getByRole('button')
    fireEvent.click(menuButton)

    const viewLink = screen.getByText('查看详情')
    expect(viewLink.closest('a')).toHaveAttribute('href', '/notes/1')
  })

  it('should call onTypeChange when type badge is clicked', () => {
    const onTypeChange = vi.fn()
    render(<NoteCard note={mockNote} onTypeChange={onTypeChange} />)

    // 点击类型标签
    const typeBadge = screen.getByText('笔记')
    fireEvent.click(typeBadge)

    // 应该调用 onTypeChange，从笔记(1)切换到待办(2)
    expect(onTypeChange).toHaveBeenCalledWith(mockNote, 2)
  })

  it('should cycle through note types correctly', () => {
    const onTypeChange = vi.fn()

    // 测试从闪念(0)切换到笔记(1)
    const flashNote = { ...mockNote, type: 0 as const }
    const { rerender } = render(<NoteCard note={flashNote} onTypeChange={onTypeChange} />)
    fireEvent.click(screen.getByText('闪念'))
    expect(onTypeChange).toHaveBeenCalledWith(flashNote, 1)

    // 测试从待办(2)切换到闪念(0)
    const todoNote = { ...mockNote, type: 2 as const }
    rerender(<NoteCard note={todoNote} onTypeChange={onTypeChange} />)
    fireEvent.click(screen.getByText('待办'))
    expect(onTypeChange).toHaveBeenCalledWith(todoNote, 0)
  })
})
