import React from 'react'
import { useNavigate } from 'react-router-dom'

function OrderConfirmation() {
  const navigate = useNavigate()

  return (
    <div className="p-6 text-center">
      <h1 className="text-3xl font-bold mb-6 text-green-700">
        Order Confirmed 🎉
      </h1>
      <p className="text-lg mb-4">
        Thank you for your purchase! Your order has been placed successfully.
      </p>

     
      <div className="flex justify-center mb-6">
        <img
          src="https://cdn-icons-png.flaticon.com/512/845/845646.png"
          alt="Success"
          className="w-16 h-16"
        />
      </div>

      <button
        onClick={() => navigate('/orders')}
        className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition"
      >
        View Orders
      </button>

      <button
        onClick={() => navigate('/')}
        className="ml-4 bg-gray-600 text-white px-6 py-2 rounded hover:bg-gray-700 transition"
      >
        Back to Home
      </button>
    </div>
  )
}

export default OrderConfirmation