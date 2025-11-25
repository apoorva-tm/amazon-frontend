import React from 'react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

function Orders() {
  const { user } = useAuth()
  const { orders } = useCart()

  // ✅ Filter orders for the logged-in user
  const userOrders = orders.filter((order) => order.userId === user?.uid)

  const getStatusBadge = (status) => {
    let colorClass = 'bg-gray-500'
    if (status === 'Placed') colorClass = 'bg-blue-500'
    if (status === 'Shipped') colorClass = 'bg-yellow-500'
    if (status === 'Delivered') colorClass = 'bg-green-600'

    return (
      <span className={`${colorClass} text-white px-2 py-1 rounded text-xs`}>
        {status}
      </span>
    )
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Your Orders 📦</h1>

      {userOrders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <ul>
          {userOrders.map((order) => (
            <li key={order.id} className="border p-4 mb-4 rounded shadow">
              <h2 className="font-semibold text-lg">Order #{order.id}</h2>
              <p className="text-gray-700">Total: ₹{order.total}</p>

              <div className="mt-2">Status: {getStatusBadge(order.status)}</div>

              <p className="text-gray-500 text-sm mt-1">
                Date: {new Date(order.id).toLocaleString()}
              </p>

              <ul className="mt-4">
                {order.items.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-center mb-2 border-b pb-2"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover mr-3 rounded"
                    />
                    <span className="text-gray-800">
                      {item.name} - ₹{item.price}
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Orders