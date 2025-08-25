import { configureStore } from '@reduxjs/toolkit'
// import cartReducer from './features/cartSlice'
// import authReducer from './features/authSlice'
// import productReducer from './features/productSlice'

const store = configureStore({
  reducer: {
    // cart: cartReducer,
    // auth: authReducer,
    // products: productReducer
  }
})

export default store
