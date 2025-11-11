import React from 'react'
import { render, screen, act } from '@testing-library/react'
import { Provider, useSelector } from 'react-redux'
import { beforeEach, describe, expect, it } from 'vitest'

import { store, type RootState } from '../index'
import { clearSelection, saveSelection } from '../formSlice'
import type { SelectionFormValues } from '../../types/selection'

const sampleSelection: SelectionFormValues = {
  studentName: 'Morgan Fry',
  classId: 'class-12',
  subject: 'Physics',
}

describe('store/index - unit tests', () => {
  beforeEach(() => {
    store.dispatch(clearSelection())
  })

  it('exposes the expected Redux store interface', () => {
    expect(typeof store.dispatch).toBe('function')
    expect(typeof store.getState).toBe('function')
    expect(typeof store.subscribe).toBe('function')
  })

  it('starts with a null selection state', () => {
    expect(store.getState().form.selection).toBeNull()
  })
})

describe('store/index - integration tests', () => {
  beforeEach(() => {
    store.dispatch(clearSelection())
  })

  it('propagates state updates to connected React components', () => {
    const TestReader = () => {
      const selection = useSelector(
        (state: RootState) => state.form.selection?.studentName ?? 'No selection',
      )

      return <p>{selection}</p>
    }

    render(
      <Provider store={store}>
        <TestReader />
      </Provider>,
    )

    expect(screen.getByText('No selection')).toBeInTheDocument()

    act(() => {
      store.dispatch(saveSelection(sampleSelection))
    })

    expect(screen.getByText('Morgan Fry')).toBeInTheDocument()
  })
})

