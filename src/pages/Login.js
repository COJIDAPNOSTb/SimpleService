import { useState } from "react"
import { Link } from "react-router-dom"
import "./Auth.css"
import { useNavigate } from "react-router-dom"
import { login } from "../services/api"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const handleLogin = async () => {
    setError("")

    try {
      await login({ email, password })
      navigate("/home", { replace: true })
    } catch (error) {
      setError(error.message || "Login failed")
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

        {error ? <p className="auth-footer">{error}</p> : null}

        <p className="auth-footer">
          No account? <Link to="/register">Create one</Link>
        </p>
      </div>
    </div>
  )
}
