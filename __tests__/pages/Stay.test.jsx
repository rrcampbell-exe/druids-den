import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router'
import { Stay } from '../../src/pages/PublicPages'

vi.hoisted(() => {
  vi.stubEnv('VITE_AIRBNB_BOOKING_URL', '')
  vi.stubEnv('VITE_VRBO_BOOKING_URL', undefined)
})

describe('Stay page', () => {
  it('links directly to Vrbo and keeps general inquiries separate', () => {
    render(<BrowserRouter><Stay /></BrowserRouter>)

    const links = screen.getAllByRole('link', { name: 'Book on Vrbo' })
    expect(links).toHaveLength(2)
    for (const link of links) {
      expect(link).toHaveAttribute('href', 'https://www.vrbo.com/5611314')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    }
    expect(document.body.textContent).not.toMatch(/coming soon|Airbnb/i)
    expect(screen.getAllByRole('link', { name: 'General questions? Reach out by email' })).toHaveLength(1)
    expect(screen.getByRole('link', { name: 'Explore the cabin' })).toBeInTheDocument()
    expect(document.body.textContent).not.toMatch(/verified listing links are not available|does not reserve a stay|inquiry does not confirm/i)
  })
})
