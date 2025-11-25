import React, { useState } from 'react'
import { useCart } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {loadStripe} from "@stripe/stripe-js"
import {Elements, CardElement, useStripe, useElements} from "@stripe/react-stripe-js"

const stripePromise = loadStripe("pk_test_51RxOnLJT14xWQenxd1QAyuc4mdUFFlSx3No0e2Low9NOg1COykUuwhteu2gLNDjUTxknXxzSs0ySAGwKIFpVzjXI00OlPIinRj")

function CheckoutForm({cart, user, placeOrder}) {
  const stripe = useStripe()
  const elements = useElements()
  const navigate = useNavigate()

  const [shippingInfo, setShippingInfo] = useState({ name: '', address: '', phone: '' })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setShippingInfo({ ...shippingInfo, [e.target.name]: e.target.value })
  }

  const total = cart.reduce((sum, item) => sum + Number(item.price), 0)

  const handlePlaceOrder = async (e) => {
    e.preventDefault()

    if (!user) {
      alert("Please log in to place an order.")
      navigate("/login")
      return
    }

    if (!shippingInfo.name || !shippingInfo.address || !shippingInfo.phone) {
      alert("Please fill in all shipping details.")
      return
    }

    setLoading(true)

    try {
      const res = await fetch("http://localhost:5000/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: total * 100 }) 
      })

      const data = await res.json()
      console.log("Backend response:", data)

      const clientSecret = data?.clientSecret
      if (!clientSecret) {
        alert("Payment initialization failed. No clientSecret received.")
        setLoading(false)
        return
      }

      const card = elements.getElement(CardElement)
      if (!stripe || !card) {
        alert("Payment form not ready.")
        setLoading(false)
        return
      }

      const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card,
          billing_details: { email: user.email, name: shippingInfo.name }
        }
      })

      if (error) {
        alert(error.message)
      } else if (paymentIntent.status === "succeeded") {
        placeOrder({
          userId: user.uid,
          items: cart,
          shippingInfo,
          total,
          status: "Paid"
        })
        navigate("/order")
      }
    } catch (err) {
      console.error(err)
      alert("Payment failed")
    }

    setLoading(false)
  }

  return (
    <form onSubmit={handlePlaceOrder} className="p-6">
      <h1 className="text-3xl font-bold mb-6">Checkout 🛒</h1>

      <ul>
        {cart.map((item, index) => (
          <li key={`${item.name}-${index}`} className="border p-4 mb-2">
            {item.name} - ${item.price}
          </li>
        ))}
      </ul>

      <h2 className="text-xl font-semibold mt-4">Total: ${total}</h2>

      <div className="mt-6">
        <h3 className="font-semibold mb-2">Shipping Information</h3>
        <input type="text" name="name" placeholder="Full Name"
          value={shippingInfo.name} onChange={handleChange}
          className="border rounded p-2 w-full mb-3" />
        <input type="text" name="address" placeholder="Address"
          value={shippingInfo.address} onChange={handleChange}
          className="border rounded p-2 w-full mb-3" />
        <input type="text" name="phone" placeholder="Phone Number"
          value={shippingInfo.phone} onChange={handleChange}
          className="border rounded p-2 w-full mb-3" />
      </div>

      <div className="mt-6">
        <h3 className="font-semibold mb-2">Payment Details</h3>
        <CardElement className="border p-2 rounded" />
      </div>

      <button type="submit" disabled={!stripe || loading}
        className="bg-green-600 text-white px-4 py-2 mt-6 rounded">
        {loading ? "Processing..." : `Pay ₹${total}`}
      </button>
    </form>
  )
}

export default function Checkout() {
  const { cart, placeOrder } = useCart()
  const { user } = useAuth()

  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm cart={cart} user={user} placeOrder={placeOrder} />
    </Elements>
  )
}