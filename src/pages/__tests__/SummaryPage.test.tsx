import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { configureStore } from '@reduxjs/toolkit'
import { describe, expect, it, vi, afterEach } from 'vitest'

import formReducer from '../../store/formSlice'

const sampleSelection = {
  studentName: 'Robin Carter',
  classId: 'class-12',
  subject: 'Physics',
}

async function loadSummaryPageWithMocks(selection: typeof sampleSelection | null) {
  const mockDispatch = vi.fn()
  const mockNavigate = vi.fn()

  vi.doMock('../../store/hooks', () => ({
    useAppDispatch: () => mockDispatch,
    useAppSelector: (selector: (state: unknown) => unknown) =>
      selector({ form: { selection } }),
  }))

  vi.doMock('react-router-dom', async () => {
    const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom')
    return { ...actual, useNavigate: () => mockNavigate }
  })

  const module = await import('../SummaryPage')
  return { SummaryPage: module.default, mockDispatch, mockNavigate }
}

describe('SummaryPage - unit tests', () => {
  afterEach(() => {
    vi.resetModules()
    vi.clearAllMocks()
  })

  it('renders the NoData state when no selection is stored', async () => {
    const { SummaryPage, mockNavigate } = await loadSummaryPageWithMocks(null)
    const user = userEvent.setup()

    render(<SummaryPage />)

    expect(screen.getByText(/no data available/i)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /go to form/i }))
    expect(mockNavigate).toHaveBeenCalledWith('/')
  })

  it('emits actions when the user restarts from the summary', async () => {
    const { SummaryPage, mockDispatch, mockNavigate } = await loadSummaryPageWithMocks(
      sampleSelection,
    )
    const user = userEvent.setup()

    render(<SummaryPage />)

    await user.click(screen.getByRole('button', { name: /start over/i }))

    expect(mockDispatch).toHaveBeenCalledWith(
      expect.objectContaining({ type: 'form/clearSelection' }),
    )
    expect(mockNavigate).toHaveBeenCalledWith('/')
  })
})

describe('SummaryPage - integration tests', () => {
  afterEach(() => {
    vi.resetModules()
  })

  it('displays the selection from the Redux store and navigates on edit', async () => {
    const module = await import('../SummaryPage')
    const SummaryPage = module.default
    const testStore = configureStore({
      reducer: { form: formReducer },
      preloadedState: { form: { selection: sampleSelection } },
    })
    const user = userEvent.setup()

    const LocationTracker = () => {
      const location = useLocation()
      return <span data-testid="location">{location.pathname}</span>
    }

    render(
      <Provider store={testStore}>
        <MemoryRouter initialEntries={['/summary']}>
          <LocationTracker />
          <Routes>
            <Route path="/" element={<p>Form Route</p>} />
            <Route path="/summary" element={<SummaryPage />} />
          </Routes>
        </MemoryRouter>
      </Provider>,
    )

    expect(screen.getByText('Robin Carter')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /edit selection/i }))

    expect(screen.getByTestId('location')).toHaveTextContent('/')
  })

})
