import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import "./Auth.css"
import { register } from "../services/api"

export default function Register() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const handleRegister = async () => {
    setError("")

    try {
      await register({ email, password })
      navigate("/home", { replace: true })
    } catch (error) {
      setError(error.message || "Registration failed")
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create account</h2>
        <p className="subtitle">Start your experience!</p>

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

        <button className="auth-button" onClick={handleRegister}>
          Sign Up
        </button>

        {error ? <p className="auth-footer">{error}</p> : null}

        <p className="auth-footer">
          Already have an account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  )
}
