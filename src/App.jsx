import { useEffect } from "react"
import { Navigate, Route, Routes, useLocation, useParams } from "react-router-dom"
import { stepPath, useAuth } from "./auth"
import Landing from "./pages/Landing"
import { About, ClassBoard, Code, Consent, ExamPick, Plan, SignUp, Terms, TrackReview, Where } from "./pages/Flow"
import { Draw, Questions, Songify } from "./pages/Premium"
import { Palaces, PalaceWalk } from "./pages/Palace"
import { Player } from "./pages/Player"
import { Account, Chapter, Home, Library, Subject, Subjects, TrackManage } from "./pages/Study"
import { Stage } from "./ui"

function Splash() {
  return <Stage><p className="lead">Opening TuneTok…</p></Stage>
}

function Guard({ children, app = false, flexible = false }) {
  const { user, ready } = useAuth()
  if (!ready) return <Splash />
  if (!user) return <Navigate to="/signup" replace />
  if (app && !user.onboarding_complete) return <Navigate to={stepPath(user.step)} replace />
  if (!app && !flexible && user.onboarding_complete) return <Navigate to="/home" replace />
  return children
}

const LEGAL = {
  terms: ["Terms", "TuneTok is a study service. Songs stream in the browser. You need to be 13 or older, and a parent confirms the account where local law requires it."],
  privacy: ["Privacy", "We store your email, name, country, age band and the date you become an adult. We do not store your date of birth. Songify notes stay on your account and are not used to train models. Sign-in codes are emailed with SendGrid and only a hash is kept."],
  refunds: ["Refunds", "A paid year can be refunded within 7 days from the account page once billing is connected. Where local law gives you longer, that applies."],
  contact: ["Contact", "Write to hello@tunetok.app for account help, a mistake in a mnemonic, or a parent confirmation that did not arrive."],
}

function Legal() {
  const { page } = useParams()
  const [title, body] = LEGAL[page] || ["TuneTok", ""]
  return <Stage><h1>{title}</h1><p className="lead">{body}</p><a href="/">Back to TuneTok</a></Stage>
}

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/legal/:page" element={<Legal />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/signin" element={<SignUp />} />
      <Route path="/code" element={<Code />} />
      <Route path="/consent/:token" element={<Consent />} />
      <Route path="/where" element={<Guard flexible><Where /></Guard>} />
      <Route path="/class" element={<Guard flexible><ClassBoard /></Guard>} />
      <Route path="/exam" element={<Guard flexible><ExamPick /></Guard>} />
      <Route path="/track" element={<Guard flexible><TrackReview /></Guard>} />
      <Route path="/terms" element={<Guard><Terms /></Guard>} />
      <Route path="/about" element={<Guard><About /></Guard>} />
      <Route path="/plan" element={<Guard flexible><Plan /></Guard>} />
      <Route path="/home" element={<Guard app><Home /></Guard>} />
      <Route path="/subjects" element={<Guard app><Subjects /></Guard>} />
      <Route path="/subjects/:slug" element={<Guard app><Subject /></Guard>} />
      <Route path="/chapters/:id" element={<Guard app><Chapter /></Guard>} />
      <Route path="/play/:id" element={<Player />} />
      <Route path="/palaces" element={<Guard app><Palaces /></Guard>} />
      <Route path="/palaces/:slug" element={<Guard app><PalaceWalk /></Guard>} />
      <Route path="/library" element={<Guard app><Library /></Guard>} />
      <Route path="/track/manage" element={<Guard app><TrackManage /></Guard>} />
      <Route path="/songify" element={<Guard app><Songify /></Guard>} />
      <Route path="/questions" element={<Guard app><Questions /></Guard>} />
      <Route path="/draw" element={<Guard app><Draw /></Guard>} />
      <Route path="/account" element={<Guard app><Account /></Guard>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
