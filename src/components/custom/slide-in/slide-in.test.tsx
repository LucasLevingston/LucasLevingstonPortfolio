import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { SlideIn } from './SlideIn'

describe('SlideIn', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      }
    )
  })

  it('renders its children', () => {
    render(
      <SlideIn from="left">
        <p>Section content</p>
      </SlideIn>
    )

    expect(screen.getByText('Section content')).toBeInTheDocument()
  })
})
