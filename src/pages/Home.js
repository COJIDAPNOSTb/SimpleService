import { useNavigate } from "react-router-dom"
import Header from "../components/Header"
import Footer from "../components/Footer"
import "./Home.css"

export default function Home() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem("user"))

  const handleLogout = () => {
    localStorage.removeItem("isAuth")
    navigate("/")
  }

  return (
    <div className="page">
      <Header />

      <main className="main">
        <h1>Coming soon...</h1>
      </main>

      <Footer />
    </div>
  )
}