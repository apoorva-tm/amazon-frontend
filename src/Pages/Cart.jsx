import React from 'react'
import { useCart } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'

function Cart() {
  const { cart, removeFromCart, clearCart } = useCart()
  const navigate = useNavigate()

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Your Cart 🛒</h1>

      {cart.length === 0 ? (
        <p className="text-gray-600">Your cart is empty.</p>
      ) : (
        <>
          <ul>
            {cart.map((item, index) => (
              <li
                key={item._id || item.id || index}
                className="border p-4 mb-2 flex items-center justify-between"
              >
               
                <div className="flex items-center">
                  <img
                    src={item.image || 'https://via.placeholder.com/64'}
                    alt={item.name}
                    className="w-16 h-16 object-cover mr-3 rounded"
                  />
                  <span>{item.name} - ${item.price}</span>
                </div>

                <button
                  onClick={() => removeFromCart(item._id || item.id)}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

         
          <button
            onClick={clearCart}
            className="bg-gray-800 text-white px-4 py-2 mt-4 rounded mr-4"
          >
            Clear Cart
          </button>

          
          <button
            onClick={() => navigate('/checkout')}
            className="bg-green-600 text-white px-4 py-2 mt-4 rounded"
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  )
}

export default Cart