import { describe, it, expect, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useDebounce } from './use-debounce'

// Mock timers
vi.useFakeTimers()

describe('useDebounce', () => {
  it('should return initial value immediately', () => {
    const { result } = renderHook(() => useDebounce('initial', 500))
    
    expect(result.current).toBe('initial')
  })

  it('should debounce value changes', async () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      {
        initialProps: { value: 'initial', delay: 500 }
      }
    )

    expect(result.current).toBe('initial')

    // Change value
    rerender({ value: 'updated', delay: 500 })
    
    // Value should not change immediately
    expect(result.current).toBe('initial')

    // Fast forward time by 250ms (less than delay)
    act(() => {
      vi.advanceTimersByTime(250)
    })
    
    // Value should still be initial
    expect(result.current).toBe('initial')

    // Fast forward time by another 250ms (total 500ms)
    act(() => {
      vi.advanceTimersByTime(250)
    })
    
    // Value should now be updated
    expect(result.current).toBe('updated')
  })

  it('should reset timer on rapid value changes', async () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      {
        initialProps: { value: 'initial', delay: 500 }
      }
    )

    // Change value multiple times rapidly
    rerender({ value: 'change1', delay: 500 })
    
    act(() => {
      vi.advanceTimersByTime(200)
    })
    
    rerender({ value: 'change2', delay: 500 })
    
    act(() => {
      vi.advanceTimersByTime(200)
    })
    
    rerender({ value: 'final', delay: 500 })
    
    // Value should still be initial after 400ms total
    expect(result.current).toBe('initial')

    // Fast forward by 500ms from last change
    act(() => {
      vi.advanceTimersByTime(500)
    })
    
    // Value should now be the final value
    expect(result.current).toBe('final')
  })

  it('should handle different delay values', async () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      {
        initialProps: { value: 'initial', delay: 100 }
      }
    )

    rerender({ value: 'updated', delay: 100 })
    
    // Fast forward by 100ms
    act(() => {
      vi.advanceTimersByTime(100)
    })
    
    expect(result.current).toBe('updated')
  })

  it('should work with different data types', async () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      {
        initialProps: { value: { count: 0 }, delay: 300 }
      }
    )

    const newValue = { count: 1 }
    rerender({ value: newValue, delay: 300 })
    
    act(() => {
      vi.advanceTimersByTime(300)
    })
    
    expect(result.current).toBe(newValue)
  })
})
