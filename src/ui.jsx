import { NavLink, useNavigate } from "react-router-dom"

export function Stage({ children, nav = false }) {
  return (
    <div className="stage">
      <div className="app">
        <div className={`app-body${nav ? " with-nav" : ""}`}>{children}</div>
        {nav ? <TabBar /> : null}
      </div>
    </div>
  )
}

export function Back({ to = -1 }) {
  const navigate = useNavigate()
  return (
    <button className="back" type="button" aria-label="Back" onClick={() => (typeof to === "number" ? navigate(to) : navigate(to))}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
    </button>
  )
}

export function Progress({ step, total = 5 }) {
  return (
    <div className="progress" aria-hidden="true">
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={i < step ? "on" : ""} />
      ))}
    </div>
  )
}

export function ErrorNote({ children }) {
  if (!children) return null
  return <p className="error">{children}</p>
}

export function TabBar() {
  return (
    <nav className="tabbar">
      <NavLink to="/home">Home</NavLink>
      <NavLink to="/subjects">Subjects</NavLink>
      <NavLink to="/palaces">Palaces</NavLink>
      <NavLink to="/songify">Songify</NavLink>
      <NavLink to="/library">Library</NavLink>
    </nav>
  )
}

export function formatTime(seconds) {
  const value = Math.max(0, Math.floor(seconds || 0))
  return `${Math.floor(value / 60)}:${String(value % 60).padStart(2, "0")}`
}
