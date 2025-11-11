import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'

import { NoData } from '../NoData'

describe('NoData', () => {
  it('shows a loading state when data is being fetched', () => {
    render(<NoData title="Status" isLoading />)

    expect(screen.getByRole('status')).toHaveTextContent('Loading content')
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('renders an error state when provided', () => {
    const retry = vi.fn()
    render(<NoData errorMessage="Something went wrong" onAction={retry} />)

    expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong')
    expect(screen.getByRole('button', { name: /go to form/i })).toBeInTheDocument()
  })

  it('displays custom copy when valid props are passed', () => {
    render(
      <NoData
        title="Nothing to see"
        description="Please choose an option."
        actionLabel="Back to start"
        onAction={vi.fn()}
      />,
    )

    expect(screen.getByText('Nothing to see')).toBeInTheDocument()
    expect(screen.getByText('Please choose an option.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /back to start/i })).toBeInTheDocument()
  })

  it('falls back to defaults when invalid props are provided', () => {
    render(<NoData title="  " description="" actionLabel="" />)

    expect(screen.getByText('No data available')).toBeInTheDocument()
    expect(
      screen.getByText('There is no selection stored yet. Complete the form to see your summary here.'),
    ).toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('executes the provided callback when the action button is clicked', async () => {
    const handleAction = vi.fn()
    const user = userEvent.setup()

    render(<NoData onAction={handleAction} />)

    await user.click(screen.getByRole('button', { name: /go to form/i }))

    expect(handleAction).toHaveBeenCalledTimes(1)
  })
})

