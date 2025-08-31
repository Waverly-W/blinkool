import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@/test/utils'
import { LogoutButton } from './logout-button'

// Mock next/navigation
const mockReplace = vi.fn()
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    replace: mockReplace
  })
}))

// Mock auth utils
vi.mock('@/lib/auth', () => ({
  clearToken: vi.fn(),
  isLoggedIn: vi.fn(() => true)
}))

// Mock env utils
vi.mock('@/lib/env', () => ({
  clearApiBaseOverride: vi.fn()
}))

describe('LogoutButton', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should render logout button when logged in', async () => {
    render(<LogoutButton />)

    await waitFor(() => {
      expect(screen.getByText('退出登录')).toBeInTheDocument()
    })
  })

  it('should clear token, clear API override and redirect on click', async () => {
    const { clearToken } = await import('@/lib/auth')
    const { clearApiBaseOverride } = await import('@/lib/env')

    render(<LogoutButton />)

    await waitFor(() => {
      const button = screen.getByText('退出登录')
      fireEvent.click(button)
    })

    expect(clearToken).toHaveBeenCalled()
    expect(clearApiBaseOverride).toHaveBeenCalled()
    expect(mockReplace).toHaveBeenCalledWith('/login')
  })
})
