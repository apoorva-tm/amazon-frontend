import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { auth, googleProvider } from '../firebase'
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth'

function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password)

     

      navigate("/") 
    } catch (error) {
      console.error(error.message)

      
      if (error.code === "auth/wrong-password") {
        alert("Invalid email or password.")
      } else if (error.code === "auth/user-not-found") {
        alert("No account found with this email.")
      } else if (error.code === "auth/user-disabled") {
        alert("Account disabled. Contact support.")
      } else {
        alert("Login failed: " + error.message)
      }
    }
  }

 
  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider)
      navigate("/")
    } catch (error) {
      console.error(error.message)
      alert("Google login failed: " + error.message)
    }
  }

  return (
    <div>
      <div className="flex flex-col items-center justify-center h-screen">
        <div>
          <img
            src="https://static.vecteezy.com/system/resources/previews/019/136/319/non_2x/amazon-logo-amazon-icon-free-free-vector.jpg"
            className="w-25 h-25 align-middle"
            alt="Amazon Logo"
          />
        </div>
        <form
          onSubmit={handleLogin}
          className="bg-white p-4 rounded shadow-md w-96 mt-1"
        >
          <h2 className="text-2xl font-bold mb-4">Sign In</h2>

          <input
            type="email"
            placeholder="Email"
            className="border rounded-xl p-2 w-full mb-3"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="border rounded-xl p-2 w-full mb-3"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="bg-amber-300 text-black w-full py-2 rounded"
          >
            Continue
          </button>

          <p className="mx-25 p-2 mt-5">New to Amazon?</p>
          <Link to="/register">
            <button className="border rounded-xl mx-15 p-3 mt-3 text-black w-max hover:bg-amber-300">
              Create your Amazon account
            </button>
          </Link>

          <p className="mt-2 text-center">------------- or ---------------</p>

          <button
            onClick={handleGoogleLogin}
            type="button"
            className="border mx-auto p-2 mt-3 text-black w-max flex items-center"
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/720/720255.png"
              className="w-7 h-7 mr-2"
              alt="Google Icon"
            />
            Login with Google
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login