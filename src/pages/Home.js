import { useNavigate } from "react-router-dom"

export default function Home() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem("user"))

  const handleLogout = () => {
    localStorage.removeItem("isAuth")
    navigate("/")
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Home</h2>
        <p className="subtitle">Welcome, {user?.email}</p>

        <button className="auth-button" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  )
}