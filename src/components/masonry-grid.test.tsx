import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@/test/utils'
import { SmartMasonryGrid } from './masonry-grid'

// Mock ResizeObserver
class MockResizeObserver {
  observe = vi.fn()
  unobserve = vi.fn()
  disconnect = vi.fn()
}

global.ResizeObserver = MockResizeObserver

describe('SmartMasonryGrid', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should render children in server-side mode', () => {
    render(
      <SmartMasonryGrid>
        <div>Item 1</div>
        <div>Item 2</div>
        <div>Item 3</div>
      </SmartMasonryGrid>
    )
    
    expect(screen.getByText('Item 1')).toBeInTheDocument()
    expect(screen.getByText('Item 2')).toBeInTheDocument()
    expect(screen.getByText('Item 3')).toBeInTheDocument()
  })

  it('should apply custom className', () => {
    const { container } = render(
      <SmartMasonryGrid className="custom-class">
        <div>Item 1</div>
      </SmartMasonryGrid>
    )
    
    expect(container.firstChild).toHaveClass('custom-class')
  })

  it('should render with default props', () => {
    render(
      <SmartMasonryGrid>
        <div>Item 1</div>
      </SmartMasonryGrid>
    )
    
    // 验证组件正常渲染
    expect(screen.getByText('Item 1')).toBeInTheDocument()
  })

  it('should handle empty children', () => {
    render(<SmartMasonryGrid>{null}</SmartMasonryGrid>)

    // 应该不会崩溃
    const container = document.querySelector('.relative')
    expect(container).toBeInTheDocument()
  })

  it('should render with custom column settings', () => {
    render(
      <SmartMasonryGrid
        columnWidth={300}
        columnGutter={30}
        rowGutter={25}
        maxColumnCount={3}
      >
        <div>Item 1</div>
        <div>Item 2</div>
      </SmartMasonryGrid>
    )
    
    expect(screen.getByText('Item 1')).toBeInTheDocument()
    expect(screen.getByText('Item 2')).toBeInTheDocument()
  })
})
