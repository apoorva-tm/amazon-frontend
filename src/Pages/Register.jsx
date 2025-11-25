import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { auth, googleProvider } from '../firebase'
import { createUserWithEmailAndPassword, signInWithPopup, sendEmailVerification, updateProfile } from 'firebase/auth'

function Register() {
  const [name, setName] = useState("")        
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  
  const handleSignup = async (e) => {
    e.preventDefault()
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)

      
      await updateProfile(userCredential.user, {
        displayName: name,
      })

      
      await sendEmailVerification(userCredential.user)
      alert("Verification email sent! Please check your inbox.")

      navigate("/") 
    } catch (error) {
      console.error(error.message)

      
      if (error.code === "auth/email-already-in-use") {
        alert("Account already exists.")
      } else if (error.code === "auth/invalid-email") {
        alert("Invalid email address.")
      } else if (error.code === "auth/weak-password") {
        alert("Password is too weak.")
      } else {
        alert("Signup failed: " + error.message)
      }
    }
  }

  
  const handleGoogleSignup = async () => {
    try {
      await signInWithPopup(auth, googleProvider)
      navigate("/")
    } catch (error) {
      console.error(error.message)
      alert("Google signup failed: " + error.message)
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
          onSubmit={handleSignup}
          className="bg-white p-4 rounded shadow-md w-96"
        >
          <h2 className="text-2xl font-bold mb-4">Sign Up</h2>

         
          <input
            type="text"
            placeholder="Name"
            className="border rounded-xl p-2 w-full mb-3"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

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
            Verify Email
          </button>

          <p className="mx-2 p-3 mt-3 text-black w-max">
            Already have an account?{" "}
            <a href="/login">
              <span className="text-blue-600 underline">Sign In</span>
            </a>
          </p>

          <p className="mt-2 text-center">---------------- or ---------------</p>

          <button
            onClick={handleGoogleSignup}
            type="button"
            className="border mx-auto p-2 mt-3 text-black w-max flex items-center"
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/720/720255.png"
              className="w-7 h-7 mr-2"
              alt="Google Icon"
            />
            Sign Up with Google
          </button>
        </form>
      </div>
    </div>
  )
}

export default Register