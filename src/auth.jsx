import { createContext, useContext, useEffect, useState } from "react"
import { api, setToken } from "./api"

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(false)

  async function refresh() {
    const token = localStorage.getItem("tt_token")
    if (!token) {
      setUser(null)
      setReady(true)
      return null
    }
    try {
      const me = await api.me()
      if (localStorage.getItem("tt_token") !== token) return null
      setUser(me)
      return me
    } catch {
      if (localStorage.getItem("tt_token") !== token) return null
      setToken("")
      setUser(null)
      return null
    } finally {
      setReady(true)
    }
  }

  useEffect(() => {
    refresh()
  }, [])

  function accept(data) {
    if (data?.token) setToken(data.token)
    if (data?.user) setUser(data.user)
    else if (data?.email) setUser(data)
  }

  return (
    <AuthContext.Provider value={{ user, ready, refresh, accept, setUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}

export function stepPath(step) {
  if (step === "terms") return "/terms"
  if (step === "about") return "/about"
  if (step === "plan") return "/plan"
  if (step === "done") return "/home"
  return "/where"
}
