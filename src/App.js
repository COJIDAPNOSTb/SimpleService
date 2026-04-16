import { useEffect, useState } from "react"
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Home from "./pages/Home"
import { hasStoredTokens, subscribeToAuthState } from "./services/api"

function App() {
  const [isAuth, setIsAuth] = useState(hasStoredTokens())

  useEffect(() => {
    const syncAuthState = () => {
      setIsAuth(hasStoredTokens())
    }

    return subscribeToAuthState(syncAuthState)
  }, [])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={isAuth ? <Navigate to="/home" /> : <Login />} />
        <Route
          path="/register"
          element={isAuth ? <Navigate to="/home" /> : <Register />}
        />
        <Route
          path="/home"
          element={isAuth ? <Home /> : <Navigate to="/" />}
        />
        <Route path="*" element={<Navigate to={isAuth ? "/home" : "/"} />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
