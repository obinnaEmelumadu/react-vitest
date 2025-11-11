import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'

import { SelectionSummary } from '../SelectionSummary'
import type { SelectionFormValues } from '../../types/selection'

const baseSelection: SelectionFormValues = {
  studentName: 'Taylor Morgan',
  classId: 'class-9',
  subject: 'Algebra I',
}

describe('SelectionSummary', () => {
  it('displays a loading state while data is being fetched', () => {
    render(
      <SelectionSummary
        data={baseSelection}
        onEdit={vi.fn()}
        onRestart={vi.fn()}
        isLoading
      />,
    )

    expect(screen.getByRole('status')).toHaveTextContent('Loading the latest selection')
    expect(screen.queryByText('Edit Selection')).not.toBeInTheDocument()
  })

  it('renders a failing state with the provided error message', () => {
    render(
      <SelectionSummary
        data={baseSelection}
        onEdit={vi.fn()}
        onRestart={vi.fn()}
        errorMessage="Unable to load summary"
      />,
    )

    expect(screen.getByRole('alert')).toHaveTextContent('Unable to load summary')
    expect(screen.getByRole('button', { name: /try again/i })).toBeInTheDocument()
  })

  it('shows the user selection when valid data is provided', () => {
    render(<SelectionSummary data={baseSelection} onEdit={vi.fn()} onRestart={vi.fn()} />)

    expect(screen.getByText('Taylor Morgan')).toBeInTheDocument()
    expect(screen.getByText('Class 9 · Foundations')).toBeInTheDocument()
    expect(screen.getByText('Algebra I')).toBeInTheDocument()
  })

  it('warns the user when invalid data slips through', () => {
    const invalidSelection: SelectionFormValues = { studentName: '', classId: '', subject: '' }

    render(<SelectionSummary data={invalidSelection} onEdit={vi.fn()} onRestart={vi.fn()} />)

    expect(screen.getByRole('alert')).toHaveTextContent('Selection details are incomplete')
    expect(screen.queryByText('Edit Selection')).not.toBeInTheDocument()
  })

  it('fires callbacks when the user interacts with the action buttons', async () => {
    const handleEdit = vi.fn()
    const handleRestart = vi.fn()
    const user = userEvent.setup()

    render(<SelectionSummary data={baseSelection} onEdit={handleEdit} onRestart={handleRestart} />)

    await user.click(screen.getByRole('button', { name: /edit selection/i }))
    await user.click(screen.getByRole('button', { name: /start over/i }))

    expect(handleEdit).toHaveBeenCalledTimes(1)
    expect(handleRestart).toHaveBeenCalledTimes(1)
  })
})

