import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@/test/utils'
import { SearchTrigger } from './search-trigger'

// Mock next/navigation
const mockPush = vi.fn()
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}))

describe('SearchTrigger', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should render input variant by default', () => {
    render(<SearchTrigger />)
    
    expect(screen.getByText('搜索...')).toBeInTheDocument()
    expect(screen.getByText('Ctrl')).toBeInTheDocument()
    expect(screen.getByText('K')).toBeInTheDocument()
  })

  it('should render button variant', () => {
    render(<SearchTrigger variant="button" />)
    
    expect(screen.getByRole('button')).toBeInTheDocument()
    expect(screen.queryByText('搜索...')).not.toBeInTheDocument()
  })

  it('should open modal when clicked', () => {
    render(<SearchTrigger />)
    
    const trigger = screen.getByText('搜索...')
    fireEvent.click(trigger)
    
    // 模态框应该打开（通过检查搜索输入框是否存在）
    expect(screen.getByPlaceholderText('搜索笔记...')).toBeInTheDocument()
  })

  it('should open modal when button clicked', () => {
    render(<SearchTrigger variant="button" />)
    
    const button = screen.getByRole('button')
    fireEvent.click(button)
    
    // 模态框应该打开
    expect(screen.getByPlaceholderText('搜索笔记...')).toBeInTheDocument()
  })

  it('should handle Ctrl+K shortcut', () => {
    render(<SearchTrigger />)
    
    // 模拟 Ctrl+K 快捷键
    fireEvent.keyDown(document, { key: 'k', ctrlKey: true })
    
    // 模态框应该打开
    expect(screen.getByPlaceholderText('搜索笔记...')).toBeInTheDocument()
  })

  it('should handle Cmd+K shortcut on Mac', () => {
    render(<SearchTrigger />)
    
    // 模拟 Cmd+K 快捷键
    fireEvent.keyDown(document, { key: 'k', metaKey: true })
    
    // 模态框应该打开
    expect(screen.getByPlaceholderText('搜索笔记...')).toBeInTheDocument()
  })

  it('should apply custom className', () => {
    render(<SearchTrigger className="custom-class" />)
    
    const trigger = screen.getByText('搜索...').closest('div')
    expect(trigger).toHaveClass('custom-class')
  })
})
