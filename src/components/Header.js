import { useState, useRef, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { FaUserCircle } from "react-icons/fa"
import "./Header.css"
import logo from "../assets/logo.png"

export default function Header() {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
  const navigate = useNavigate()

  const user = JSON.parse(localStorage.getItem("user"))

  const handleLogout = () => {
    localStorage.removeItem("isAuth")
    navigate("/")
  }

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <header className="header">
      <div className="logo">
        <img src={logo} alt="logo" className="logo-img" />
      </div>

      <div className="profile" ref={menuRef}>
        <div className="avatar" onClick={() => setOpen(!open)}>
          <FaUserCircle size={22} />
        </div>

        {open && (
          <div className="dropdown">
            <div className="user-info">{user?.email}</div>

            <button onClick={() => navigate("/dashboard")}>
              Profile
            </button>

            <button className="logout" onClick={handleLogout}>
              Log out
            </button>
          </div>
        )}
      </div>
    </header>
  )
}