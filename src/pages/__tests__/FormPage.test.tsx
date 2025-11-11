import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { configureStore } from '@reduxjs/toolkit'
import { describe, expect, it, vi, afterEach } from 'vitest'

import formReducer from '../../store/formSlice'

const sampleSelection = {
  studentName: 'Jamie Lee',
  classId: 'class-9',
  subject: 'Algebra I',
}

async function loadFormPageWithMocks(selection: typeof sampleSelection | null) {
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

  const module = await import('../FormPage')
  return { FormPage: module.default, mockDispatch, mockNavigate }
}

describe('FormPage - unit tests', () => {
  afterEach(() => {
    vi.resetModules()
    vi.clearAllMocks()
  })

  it('prefills the form when selection data already exists', async () => {
    const { FormPage } = await loadFormPageWithMocks(sampleSelection)

    render(<FormPage />)

    expect(screen.getByDisplayValue('Jamie Lee')).toBeInTheDocument()
    expect(screen.getByDisplayValue('Class 9 · Foundations')).toBeInTheDocument()
    expect(screen.getByDisplayValue('Algebra I')).toBeInTheDocument()
  })

  it('dispatches the selection and navigates to /summary on submit', async () => {
    const { FormPage, mockDispatch, mockNavigate } = await loadFormPageWithMocks(null)
    const user = userEvent.setup()

    render(<FormPage />)

    await user.type(screen.getByLabelText(/full name/i), 'Riley Stone')
    await user.selectOptions(screen.getByLabelText(/class/i), 'class-10')

    await waitFor(() => {
      expect(screen.getByLabelText(/subject/i)).not.toBeDisabled()
    })

    await user.selectOptions(screen.getByLabelText(/subject/i), 'Geometry')
    await user.click(screen.getByRole('button', { name: /review selection/i }))

    expect(mockDispatch).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'form/saveSelection',
        payload: { studentName: 'Riley Stone', classId: 'class-10', subject: 'Geometry' },
      }),
    )
    expect(mockNavigate).toHaveBeenCalledWith('/summary')
  })
})

describe('FormPage - integration tests', () => {
  afterEach(() => {
    vi.resetModules()
  })

  it('saves the form into the Redux store and navigates to the summary route', async () => {
    vi.doUnmock('../../store/hooks')
    vi.doUnmock('react-router-dom')

    const module = await import('../FormPage')
    const FormPage = module.default

    const testStore = configureStore({ reducer: { form: formReducer } })
    const user = userEvent.setup()

    const LocationTracker = () => {
      const location = useLocation()
      return <span data-testid="location">{location.pathname}</span>
    }

    render(
      <Provider store={testStore}>
        <MemoryRouter initialEntries={['/']}>
          <LocationTracker />
          <Routes>
            <Route path="/" element={<FormPage />} />
            <Route path="/summary" element={<p>Summary Route</p>} />
          </Routes>
        </MemoryRouter>
      </Provider>,
    )

    await user.type(screen.getByLabelText(/full name/i), 'Taylor Morgan')
    await user.selectOptions(screen.getByLabelText(/class/i), 'class-11')
    await waitFor(() => expect(screen.getByLabelText(/subject/i)).not.toBeDisabled())
    await user.selectOptions(screen.getByLabelText(/subject/i), 'Pre-Calculus')

    await user.click(screen.getByRole('button', { name: /review selection/i }))

    await waitFor(() =>
      expect(screen.getByTestId('location')).toHaveTextContent('/summary'),
    )

    expect(testStore.getState().form.selection).toEqual({
      studentName: 'Taylor Morgan',
      classId: 'class-11',
      subject: 'Pre-Calculus',
    })
  })
})
