import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import Header from "../components/Header"
import Footer from "../components/Footer"
import "./Home.css"
import { clearAuthSession, getCurrentUser } from "../services/api"

export default function Home() {
  const [userEmail, setUserEmail] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    let isMounted = true

    const loadCurrentUser = async () => {
      try {
        const data = await getCurrentUser()

        if (isMounted) {
          setUserEmail(data.email)
        }
      } catch {
        clearAuthSession()

        if (isMounted) {
          navigate("/", { replace: true })
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    loadCurrentUser()

    return () => {
      isMounted = false
    }
  }, [navigate])

  return (
    <div className="page">
      <Header userEmail={userEmail} />

      <main className="main">
        <h1>{isLoading ? "Loading..." : `Welcome, ${userEmail || "user"}!`}</h1>
      </main>

      <Footer />
    </div>
  )
}
