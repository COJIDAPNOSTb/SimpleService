import { useState } from "react"
import { Link } from "react-router-dom"
import "./Auth.css"
import { useNavigate } from "react-router-dom"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()
  

  const handleLogin = () => {
    const user = JSON.parse(localStorage.getItem("user"))
  
    if (user && user.email === email && user.password === password) {
      localStorage.setItem("isAuth", "true")
      navigate("/home")
    } else {
      alert("Wrong data")
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Welcome back</h2>
        <p className="subtitle">Login to your account</p>

        <input
          className="auth-input"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="auth-input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="auth-button" onClick={handleLogin}>
          Sign In
        </button>

        <p className="auth-footer">
          No account? <Link to="/register">Create one</Link>
        </p>
      </div>
    </div>
  )
}