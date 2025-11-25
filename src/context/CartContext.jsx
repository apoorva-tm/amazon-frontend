import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

// Load cart for a specific user
const getInitialCart = (userId) => {
  const stored = localStorage.getItem(`cart_${userId}`)
  return stored ? JSON.parse(stored) : []
}

// Load orders for a specific user
const getInitialOrders = (userId) => {
  const stored = localStorage.getItem(`orders_${userId}`)
  return stored ? JSON.parse(stored) : []
}

// Reducer function
const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART':
      return { ...state, cart: [...state.cart, action.payload] }

    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(
          (item) => item._id !== action.payload && item.id !== action.payload
        ),
      }

    case 'CLEAR_CART':
      return { ...state, cart: [] }

    case 'PLACE_ORDER':
      const newOrder = {
        id: Date.now(),
        userId: action.userId, // ✅ store which user placed it
        items: state.cart,
        total: state.cart.reduce((sum, item) => sum + item.price, 0),
        status: 'Placed',
      }
      return {
        ...state,
        orders: [...state.orders, newOrder],
        cart: [],
      }

    default:
      return state
  }
}

// Create Context
const CartContext = createContext()

// Provider Component
export const CartProvider = ({ children }) => {
  const { user } = useAuth()
  const userId = user?.uid || 'guest'

  const initialState = {
    cart: getInitialCart(userId),
    orders: getInitialOrders(userId),
  }

  const [state, dispatch] = useReducer(cartReducer, initialState)

  // Persist cart and orders to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(`cart_${userId}`, JSON.stringify(state.cart))
    localStorage.setItem(`orders_${userId}`, JSON.stringify(state.orders))
  }, [state.cart, state.orders, userId])

  const addToCart = (product) =>
    dispatch({ type: 'ADD_TO_CART', payload: product })

  const removeFromCart = (id) =>
    dispatch({ type: 'REMOVE_FROM_CART', payload: id })

  const clearCart = () => dispatch({ type: 'CLEAR_CART' })

  const placeOrder = () => dispatch({ type: 'PLACE_ORDER', userId })

  return (
    <CartContext.Provider
      value={{
        cart: state.cart,
        orders: state.orders,
        addToCart,
        removeFromCart,
        clearCart,
        placeOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

// Custom hook
export const useCart = () => useContext(CartContext)