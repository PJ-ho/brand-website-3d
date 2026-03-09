import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SampleButton } from '@/components/SampleButton'

describe('SampleButton', () => {
  it('should render button with children', () => {
    render(<SampleButton>Click me</SampleButton>)
    expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument()
  })

  it('should render primary variant by default', () => {
    render(<SampleButton>Primary</SampleButton>)
    const button = screen.getByRole('button')
    expect(button).toHaveClass('bg-blue-600')
    expect(button).toHaveClass('text-white')
  })

  it('should render secondary variant when specified', () => {
    render(<SampleButton variant="secondary">Secondary</SampleButton>)
    const button = screen.getByRole('button')
    expect(button).toHaveClass('bg-gray-200')
    expect(button).toHaveClass('text-gray-800')
  })

  it('should merge custom className', () => {
    render(<SampleButton className="custom-class">Custom</SampleButton>)
    const button = screen.getByRole('button')
    expect(button).toHaveClass('custom-class')
    expect(button).toHaveClass('px-4') // base styles still applied
  })

  it('should be clickable', async () => {
    const handleClick = vi.fn()
    render(<SampleButton onClick={handleClick}>Click me</SampleButton>)
    
    await userEvent.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('should be disabled when disabled prop is passed', () => {
    render(<SampleButton disabled>Disabled</SampleButton>)
    expect(screen.getByRole('button')).toBeDisabled()
  })
})
