/* oxlint-disable react/only-export-components */

import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: {},
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const plant = action.payload
      const existingPlant = state.items[plant.id]

      if (existingPlant) {
        existingPlant.quantity += 1
        return
      }

      state.items[plant.id] = {
        ...plant,
        quantity: 1,
      }
    },
    updateQuantity: (state, action) => {
      const { itemId, quantity } = action.payload
      const item = state.items[itemId]

      if (!item) {
        return
      }

      if (quantity <= 0) {
        delete state.items[itemId]
        return
      }

      item.quantity = quantity
    },
    removeItem: (state, action) => {
      delete state.items[action.payload]
    },
  },
})

export const { addItem, updateQuantity, removeItem } = cartSlice.actions

export const selectCartItemsMap = (state) => state.cart.items

export const selectCartItems = (state) => Object.values(state.cart.items)

export const selectCartCount = (state) =>
  Object.values(state.cart.items).reduce(
    (totalQuantity, item) => totalQuantity + item.quantity,
    0,
  )

export const selectCartTotal = (state) =>
  Object.values(state.cart.items).reduce(
    (totalCost, item) => totalCost + item.price * item.quantity,
    0,
  )

export default cartSlice.reducer