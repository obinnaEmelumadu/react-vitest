import React from 'react'
import { renderHook, act } from '@testing-library/react'
import { configureStore } from '@reduxjs/toolkit'
import { Provider } from 'react-redux'
import { afterEach, describe, expect, it, vi } from 'vitest'

import formReducer, { saveSelection } from '../formSlice'
import type { SelectionFormValues } from '../../types/selection'

const sampleSelection: SelectionFormValues = {
  studentName: 'Alex Lee',
  classId: 'class-11',
  subject: 'Pre-Calculus',
}

describe('store hooks - unit tests', () => {
  afterEach(() => {
    vi.resetModules()
    vi.clearAllMocks()
  })

  it('returns the dispatch and selector results from react-redux', async () => {
    const dispatchMock = vi.fn()
    const stateMock = { form: { selection: sampleSelection } }

    vi.doMock('react-redux', () => ({
      useDispatch: () => dispatchMock,
      useSelector: (selector: (state: typeof stateMock) => unknown) => selector(stateMock),
    }))

    const hooks = await import('../hooks')
    const dispatch = hooks.useAppDispatch()
    const selection = hooks.useAppSelector((state) => state.form.selection)

    expect(dispatch).toBe(dispatchMock)
    expect(selection).toEqual(sampleSelection)
  })
})

describe('store hooks - integration tests', () => {
  afterEach(() => {
    vi.resetModules()
  })

  it('interacts with a real Redux store via Provider', async () => {
    vi.doUnmock('react-redux')
    const hooks = await import('../hooks')
    const store = configureStore({ reducer: { form: formReducer } })

    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <Provider store={store}>{children}</Provider>
    )

    const { result: dispatchRef } = renderHook(() => hooks.useAppDispatch(), { wrapper })
    const { result: selectionRef } = renderHook(
      () => hooks.useAppSelector((state) => state.form.selection),
      { wrapper },
    )

    act(() => {
      dispatchRef.current(saveSelection(sampleSelection))
    })

    expect(selectionRef.current).toEqual(sampleSelection)
  })
})

