import { useNavigate } from "react-router-dom"
import { useState } from "react"
import "./SignUp.css"

const SignUp = () => {
  let emailadd = "user@gmail.com"
  let password = "user@123"

  let navigate = useNavigate()

  let [email, setEmail] = useState("")
  let [pass, setPass] = useState("")

  let handleSignup = () => {
    if (email === emailadd && pass === password) {
      alert("✅ Successful SignUp")
      navigate("/")
    } else {
      alert("❌ Invalid Email or Password")
    }
  }

  return (
    <div className="signup-container dark">
      <div className="signup-box dark">
        <h1 className="signup-title">Sign Up</h1>

        <label htmlFor="email">Email Address</label>
        <input
          type="email"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <label htmlFor="password">Password</label>
        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPass(e.target.value)}
        />

        <button className="signup-btn" onClick={handleSignup}>
          Sign Up
        </button>
      </div>
    </div>
  )
}

export default SignUp
