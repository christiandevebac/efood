import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Prato } from '../../models/Restaurante'

type CarrinhoState = {
  items: Prato[]
  isOpen: boolean
}

const initialState: CarrinhoState = {
  items: [],
  isOpen: false
}

const carrinhoSlice = createSlice({
  name: 'carrinho',
  initialState,
  reducers: {
    add: (state, action: PayloadAction<Prato>) => {
      state.items.push(action.payload)
    },
    remove: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },
    open: (state) => {
      state.isOpen = true
    },
    close: (state) => {
      state.isOpen = false
    },
    clear: (state) => {
      state.items = []
    }
  }
})

export const { add, remove, open, close, clear } = carrinhoSlice.actions
export default carrinhoSlice.reducer

