import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

import type { SelectionFormValues } from '../types/selection'

type FormState = {
  selection: SelectionFormValues | null
}

const initialState: FormState = {
  selection: null,
}

const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    saveSelection(state, action: PayloadAction<SelectionFormValues>) {
      state.selection = action.payload
    },
    clearSelection(state) {
      state.selection = null
    },
  },
})

export const { saveSelection, clearSelection } = formSlice.actions
export default formSlice.reducer
