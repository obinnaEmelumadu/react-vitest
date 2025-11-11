import { configureStore } from '@reduxjs/toolkit'
import { describe, expect, it } from 'vitest'

import formReducer, { clearSelection, saveSelection } from '../formSlice'
import type { SelectionFormValues } from '../../types/selection'

const sampleSelection: SelectionFormValues = {
  studentName: 'Jordan Rivers',
  classId: 'class-10',
  subject: 'Geometry',
}

describe('formSlice - unit tests', () => {
  it('saves selection data when saveSelection is dispatched', () => {
    const nextState = formReducer(undefined, saveSelection(sampleSelection))
    expect(nextState.selection).toEqual(sampleSelection)
  })

  it('clears selection back to null', () => {
    const populatedState = { selection: sampleSelection }
    const nextState = formReducer(populatedState, clearSelection())
    expect(nextState.selection).toBeNull()
  })
})

describe('formSlice - integration tests', () => {
  it('updates the Redux store when actions are dispatched', () => {
    const store = configureStore({ reducer: { form: formReducer } })

    store.dispatch(saveSelection(sampleSelection))
    expect(store.getState().form.selection).toEqual(sampleSelection)

    store.dispatch(clearSelection())
    expect(store.getState().form.selection).toBeNull()
  })
})

