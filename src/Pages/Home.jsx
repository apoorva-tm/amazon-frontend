import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useCart } from '../context/CartContext'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'

function Home() {
  const [products, setProducts] = useState([])
  const [filter, setFilter] = useState('All')
  const { addToCart } = useCart()

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/products')
        setProducts(res.data)
      } catch (error) {
        console.error('Error fetching products:', error)
      }
    }
    fetchProducts()
  }, [])

  const filteredProducts =
    filter === 'All'
      ? products
      : products.filter((p) => p.category === filter)

  return (
    
   <div>
     <div className="p-6">
      <Navbar/>
      <h1 className="text-3xl font-bold mb-6">Product Home Page 🛒</h1>

      <select
        className="border p-2 mb-6"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="All">All</option>
        <option value="Electronics">Electronics</option>
        <option value="Fashion">Fashion</option>
        <option value="Home">Home</option>
      </select>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product._id || product.id}
            className="border rounded shadow p-4 hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold">{product.name}</h2>
            <p className="text-gray-600">{product.category}</p>
            <p className="text-green-600 font-bold">${product.price}</p>
            <img src={product.image} alt="img" className='w-60 h-60  mx-6' />
      <button
  className="bg-amber-400 rounded-2xl p-3 mt-2 hover:bg-amber-300 me-30 mx-25"
  onClick={() => {
    addToCart(product)
    alert(`${product.name} has been added to your cart 🛒`)
  }}
>
  Add to Cart
</button>
          </div>
        ))}
      </div>
    </div>
    <Footer/>
   </div>
    
  )
}

export default Home