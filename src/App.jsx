import { Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './Pages/Login'
import Register from './Pages/Register'
import Home from './Pages/Home'
import Cart from './Pages/Cart'
import Checkout from './Pages/Checkout'
import OrderConfirmation from './Pages/OrderConfirmation'
import Orders from './Pages/Orders'
import PrivateRoute from './Components/PrivateRoute'
import CheckoutPageWrapper from './Components/CheckoutWrapper'

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/cart' element={<Cart />} />
        <Route path="/checkout" element={ <PrivateRoute><CheckoutPageWrapper /></PrivateRoute>}/>
        <Route path='/order' element={<OrderConfirmation/>} />
        <Route path='/orders' element={<PrivateRoute><Orders/></PrivateRoute>} />
      </Routes>
    </>
  )
}

export default App