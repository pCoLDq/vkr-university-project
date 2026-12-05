import { createReducer } from '@reduxjs/toolkit'
import { setCart } from './actions'

const initialState = {
  cart: []
};

export default createReducer(initialState, {
  [setCart]: (state, action) => {
    state.cart = action.payload;
  },
})