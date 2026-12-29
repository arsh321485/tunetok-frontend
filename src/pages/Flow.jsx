import { useEffect, useState } from "react"
import { Link, useLocation, useNavigate, useParams } from "react-router-dom"
import { api } from "../api"
import { stepPath, useAuth } from "../auth"
import { Back, ErrorNote, Progress, Stage } from "../ui"

const BOARDS = [
  ["CBSE", "Central Board"],
  ["CISCE", "ICSE / ISC"],
  ["CIE-India", "Cambridge"],
  ["IB-India", "IB"],
  ["NIOS", "Open schooling"],
]
const STATE_BOARDS = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
  "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar", "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry",
]
const EXAM_GROUPS = [
  { id: "Engineering", items: ["JEE Main", "JEE Advanced (Paper 1 & 2) + AAT", "BITSAT", "VITEEE", "MHT CET (Maharashtra, PCM & PCB)", "Karnataka CET", "WBJEE", "GATE"] },
  { id: "Medical", items: ["NEET", "NEET PG", "AIIMS"] },
  { id: "Civil services", items: ["UPSC", "SSC CGL", "NDA"] },
  { id: "Management", items: ["CAT", "XAT", "SNAP", "CMAT"] },
  { id: "International", items: ["SAT", "ACT", "GRE", "GMAT", "IELTS", "TOEFL"] },
]
const DEGREES = {
  college: ["B.Tech", "MBBS", "B.Com", "B.A.", "B.Sc", "LL.B", "B.Pharm", "Nursing"],
  postgraduate: ["MBA", "M.Tech", "M.Sc", "M.A.", "MD/MS", "LL.M"],
}
const OPTIONALS = ["Hindi", "Sanskrit", "Computer Applications", "Artificial Intelligence"]
const SUBJECTS = {
  "10": ["English Language & Literature", "Mathematics", "Science", "Social Science"],
  "11-science": ["English", "Physics", "Chemistry", "Mathematics"],
  "11-commerce": ["English", "Accountancy", "Business Studies", "Economics"],
  "11-humanities": ["English", "History", "Geography", "Political Science"],
}
const AVATARS = [
  { id: "circle", bg: "#C8F55A", shape: "circle" },
  { id: "square", bg: "#6C8CFF", shape: "square" },
  { id: "tri", bg: "#F09A4A", shape: "tri" },
  { id: "star", bg: "#F4F4F6", shape: "star" },
  { id: "dash", bg: "#3DCFC4", shape: "dash" },
  { id: "smile", bg: "#C9A6FF", shape: "smile" },
  { id: "tent", bg: "#E6C15A", shape: "tent" },
  { id: "pill", bg: "#7A78E6", shape: "pill" },
]
const COUNTRIES = ["India", "United States", "United Kingdom", "United Arab Emirates", "Singapore", "Other"]

function catalogProgramme(name) {
  if (name.startsWith("JEE")) return "JEE"
  if (name.startsWith("NEET")) return "NEET"
  return name
}

function subjectsFor(draft) {
  if (draft.kind !== "school") {
    if (draft.programme === "JEE") return ["Physics", "Chemistry", "Mathematics"]
    if (draft.programme === "NEET") return ["Physics", "Chemistry", "Biology"]
    return [draft.label || draft.programme || "Your papers"]
  }
  if (draft.class_name === "11" || draft.class_name === "12") {
    return SUBJECTS[`11-${draft.stream || "science"}`] || SUBJECTS["11-science"]
  }
  return SUBJECTS["10"]
}

export function SignUp() {
  const navigate = useNavigate()
  const signingIn = useLocation().pathname === "/signin"
  const [email, setEmail] = useState("")
  const [accepted, setAccepted] = useState(false)
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)
  async function submit(event) {
    event.preventDefault()
    setBusy(true)
    setError("")
    try {
      const data = await api.requestOtp({ email, accepted_terms: accepted })
      sessionStorage.setItem("tt_email", data.email)
      if (data.dev_code) sessionStorage.setItem("tt_dev_code", data.dev_code)
      else sessionStorage.removeItem("tt_dev_code")
      navigate("/code")
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }
  return (
    <Stage>
      <form className="stack" onSubmit={submit} style={{ minHeight: "80vh" }}>
        <div className="logo">Tune<span>Tok</span></div>
        <h1>{signingIn ? "Sign in" : "Create your account"}</h1>
        <p className="lead">{signingIn ? "Enter the email on your account. We email a fresh code. There is no password." : "Your email is your login. No password to remember: we send a code each time you sign in."}</p>
        <label className="field">Email
          <input type="email" required value={email} placeholder="you@example.com" onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} />
          <span>I agree to the <Link to="/legal/terms">Terms</Link> and the <Link to="/legal/privacy">Privacy Notice</Link>. You must be 13 or older (16 in some countries).</span>
        </label>
        <ErrorNote>{error}</ErrorNote>
        <button className="btn btn-block" disabled={busy}>{busy ? "Sending" : "Send me a code"}</button>
        <p className="faint spacer" style={{ textAlign: "center" }}>{signingIn ? <>New here? <Link to="/signup">Create an account</Link>.</> : <>Already have an account? <Link to="/signin">Sign in</Link> with the same email.</>} Runs in your browser. No app store, no downloads.</p>
      </form>
    </Stage>
  )
}

export function Code() {
  const navigate = useNavigate()
  const { accept } = useAuth()
  const email = sessionStorage.getItem("tt_email") || ""
  const [code, setCode] = useState(sessionStorage.getItem("tt_dev_code") || "")
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)
  async function submit(event) {
    event.preventDefault()
    setBusy(true)
    setError("")
    try {
      const data = await api.verifyOtp({ email, code })
      accept(data)
      navigate(data.user.onboarding_complete ? "/home" : stepPath(data.user.step || "where"))
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }
  return (
    <Stage>
      <form className="stack" onSubmit={submit}>
        <Back to="/signup" />
        <h1>Check your email</h1>
        <p className="lead">We sent a 6-digit code to {email || "your email"}. It expires in 10 minutes.</p>
        {sessionStorage.getItem("tt_dev_code") ? <p className="faint">SendGrid is not configured, so the local code is filled in for you.</p> : null}
        <label className="field">Code
          <input inputMode="numeric" autoComplete="one-time-code" value={code} onChange={(e) => setCode(e.target.value)} required />
        </label>
        <ErrorNote>{error}</ErrorNote>
        <button className="btn btn-block" disabled={busy}>Verify email</button>
      </form>
    </Stage>
  )
}

function Glyph({ name }) {
  const props = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" }
  if (name === "school") return <svg {...props}><path d="M3 10 12 5l9 5-9 5z" /><path d="M7 12.5V17c2.2 1.4 7.8 1.4 10 0v-4.5" /></svg>
  if (name === "exam") return <svg {...props}><path d="M8 4h8v3a4 4 0 0 1-8 0z" /><path d="M8 7H6a2 2 0 0 0 2 4" /><path d="M16 7h2a2 2 0 0 1-2 4" /><path d="M12 11v3" /><path d="M9 20h6" /><path d="M10 14h4v6h-4z" /></svg>
  if (name === "college") return <svg {...props}><path d="M4 20V10" /><path d="M20 20V10" /><path d="M3 10h18" /><path d="M12 10V6" /><path d="M8 20v-4h8v4" /></svg>
  return <svg {...props}><path d="M6 4h9l3 3v13H6z" /><path d="M15 4v4h4" /><path d="M9 12h6" /><path d="M9 16h6" /></svg>
}

function AvatarShape({ shape }) {
  if (shape === "square") return <span style={{ width: 18, height: 18, border: "2px solid #111", borderRadius: 3 }} />
  if (shape === "tri") return <span style={{ width: 0, height: 0, borderLeft: "10px solid transparent", borderRight: "10px solid transparent", borderBottom: "18px solid #111" }} />
  if (shape === "star") return <span style={{ fontSize: 18, lineHeight: 1 }}>★</span>
  if (shape === "dash") return <span style={{ width: 16, height: 16, border: "2px solid #111", borderRadius: "50%", display: "grid", placeItems: "center", fontSize: 14 }}>−</span>
  if (shape === "smile") return <span style={{ fontSize: 18, lineHeight: 1 }}>☺</span>
  if (shape === "tent") return <span style={{ width: 0, height: 0, borderLeft: "11px solid transparent", borderRight: "11px solid transparent", borderBottom: "16px solid #111" }} />
  if (shape === "pill") return <span style={{ width: 22, height: 12, border: "2px solid #fff", borderRadius: 99 }} />
  return <span style={{ width: 16, height: 16, border: "2.5px solid #111", borderRadius: "50%" }} />
}

export function Where() {
  const navigate = useNavigate()
  const options = [
    ["school", "school", "School", "Class 5 to 12, open schooling · CBSE, CISCE, IB, Cambridge and every state board", "/class"],
    ["exam", "exam", "Competitive exam", "JEE, NEET, UPSC, CAT, SSC, banking, law, defence, olympiads and 100+ more", "/exam"],
    ["college", "college", "College (undergraduate)", "B.Tech, MBBS, B.Com, B.A., B.Sc, LL.B, nursing, pharmacy and 40+ programmes", "/exam"],
    ["postgraduate", "post", "Postgraduate", "MBA, M.Tech, M.Sc, M.A., MD/MS, LL.M and 25+ programmes", "/exam"],
  ]
  return (
    <Stage>
      <Back />
      <Progress step={1} />
      <h1>Where are you right now?</h1>
      <p className="lead">One track at a time. Pick the one you are in today; you can switch later and nothing is lost.</p>
      {options.map(([kind, icon, title, body, to]) => (
        <button key={kind} className="choice" type="button" onClick={() => navigate(to, { state: { kind } })}>
          <span className="mark"><Glyph name={icon} /></span>
          <span className="grow"><strong>{title}</strong><small>{body}</small></span>
          <span className="chev">›</span>
        </button>
      ))}
      <p className="faint">Not sure? Start with School; you can switch in two taps from Home.</p>
    </Stage>
  )
}

export function ClassBoard() {
  const navigate = useNavigate()
  const location = useLocation()
  const [className, setClassName] = useState(location.state?.class_name || "10")
  const [board, setBoard] = useState(location.state?.board || "CBSE")
  const [stream, setStream] = useState(location.state?.stream || "science")
  const [statesOpen, setStatesOpen] = useState(false)
  const senior = className === "11" || className === "12"
  const label = className === "Open" ? `Open schooling · ${board}` : `Class ${className} · ${board}`
  return (
    <Stage>
      <Back to="/where" />
      <Progress step={2} />
      <h1>Your class and board</h1>
      <p className="lead">Three quick taps. We fill the subjects from the official syllabus.</p>
      <div className="sum-chip"><span className="mark"><Glyph name="school" /></span><strong>{label}</strong></div>
      <p className="kicker">1 · Class</p>
      <div className="class-grid">
        {["5", "6", "7", "8", "9", "10", "11", "12", "Open"].map((n) => (
          <button key={n} type="button" className={`class-chip ${className === n ? "on" : ""}`} onClick={() => setClassName(n)}>{n}</button>
        ))}
      </div>
      <p className="kicker">2 · Board</p>
      <div className="board-grid">
        {BOARDS.map(([name, body]) => (
          <button key={name} type="button" className={`chip ${board === name ? "on" : ""}`} onClick={() => setBoard(name)}><b>{name}</b><span>{body}</span></button>
        ))}
      </div>
      <button className="choice" type="button" onClick={() => setStatesOpen((open) => !open)}>
        <span className="grow"><strong>My state board (36 states and UTs)</strong></span>
        <span className="chev">{statesOpen ? "⌄" : "›"}</span>
      </button>
      {statesOpen ? (
        <div className="chips">
          {STATE_BOARDS.map((name) => (
            <button key={name} type="button" className={`chip ${board === name ? "on" : ""}`} onClick={() => setBoard(name)}><b>{name}</b></button>
          ))}
        </div>
      ) : null}
      {senior ? (
        <>
          <p className="kicker">3 · Stream</p>
          <div className="chips">
            {["science", "commerce", "humanities"].map((name) => (
              <button key={name} type="button" className={`chip ${stream === name ? "on" : ""}`} onClick={() => setStream(name)}><b>{name}</b></button>
            ))}
          </div>
        </>
      ) : null}
      <button className="btn btn-block" type="button" onClick={() => navigate("/track", { state: { kind: "school", class_name: className === "Open" ? "open" : className, board, stream: senior ? stream : "", label } })}>Show my subjects</button>
    </Stage>
  )
}

export function ExamPick() {
  const navigate = useNavigate()
  const location = useLocation()
  const [tab, setTab] = useState(location.state?.kind === "postgraduate" ? "postgraduate" : location.state?.kind === "college" ? "college" : "exam")
  const [group, setGroup] = useState("Engineering")
  const [query, setQuery] = useState("")
  const [picked, setPicked] = useState("JEE Main")
  const pool = tab === "exam"
    ? EXAM_GROUPS.filter((item) => item.id === group).flatMap((item) => item.items)
    : DEGREES[tab]
  const visible = pool.filter((name) => name.toLowerCase().includes(query.trim().toLowerCase()))
  return (
    <Stage>
      <Back to="/where" />
      <Progress step={2} />
      <h1>Which one are you preparing for?</h1>
      <p className="lead">Pick one. Its papers become your subjects, in the order they appear on the test.</p>
      <div className="chips">
        {[["exam", "Exams"], ["college", "Undergraduate"], ["postgraduate", "Postgraduate"]].map(([id, title]) => (
          <button key={id} type="button" className={`chip fill ${tab === id ? "on" : ""}`} onClick={() => { setTab(id); setPicked(""); setQuery("") }}><b>{title}</b></button>
        ))}
      </div>
      {tab === "exam" ? <input className="exam-search field" placeholder="Search 117 exams" value={query} onChange={(e) => setQuery(e.target.value)} /> : null}
      {tab === "exam" ? (
        <div className="chips">
          {EXAM_GROUPS.map((item) => (
            <button key={item.id} type="button" className={`chip fill ${group === item.id ? "on" : ""}`} onClick={() => setGroup(item.id)}><b>{item.id}</b></button>
          ))}
        </div>
      ) : null}
      <div className="exam-list">
        {visible.map((name) => (
          <button key={name} type="button" className={`exam-row ${picked === name ? "on" : ""}`} onClick={() => setPicked(name)}>{name}</button>
        ))}
      </div>
      <button className="btn btn-block" type="button" disabled={!picked} onClick={() => navigate("/track", { state: { kind: tab, programme: catalogProgramme(picked), label: picked, board: "", class_name: "", stream: "" } })}>Show my subjects</button>
    </Stage>
  )
}

export function TrackReview() {
  const navigate = useNavigate()
  const location = useLocation()
  const draft = location.state || null
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)
  const [optional, setOptional] = useState([])
  const [subjects, setSubjects] = useState(() => (location.state ? subjectsFor(location.state) : []))
  const { accept } = useAuth()
  useEffect(() => {
    const next = location.state
    if (!next || next.kind !== "school") return undefined
    let cancel = false
    api.syllabus({ class_name: next.class_name, board: next.board, stream: next.stream || "" })
      .then((data) => {
        if (!cancel && data.subjects?.length) setSubjects(data.subjects.map((subject) => subject.name))
      })
      .catch(() => {})
    return () => { cancel = true }
  }, [location.state])
  if (!draft) return <Stage><p>Choose where you are first.</p><Link to="/where">Back</Link></Stage>
  const label = draft.label || (draft.kind === "school" ? `Class ${draft.class_name} · ${draft.board}` : draft.programme)
  const editTo = draft.kind === "school" ? "/class" : "/exam"
  async function save() {
    setBusy(true)
    setError("")
    try {
      const user = await api.saveTrack(draft)
      accept({ user })
      navigate(user.onboarding_complete ? "/home" : "/terms")
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }
  return (
    <Stage>
      <Back />
      <Progress step={3} />
      <h1>Here is your track</h1>
      <p className="lead">Everything below unlocks the moment you finish. Add an optional subject if your school offers one.</p>
      <div className="track-hero">
        <span className="mark" style={{ background: "#0b0b10", color: "#C8F55A" }}><Glyph name="school" /></span>
        <span className="grow"><strong>{label}</strong><small>{subjects.length} core subjects · songs and videos for every chapter</small></span>
        <button type="button" onClick={() => navigate(editTo, { state: draft })}>Edit</button>
      </div>
      {subjects.map((name, index) => (
        <div className="card subject-line" key={name}><span className="mark">{index + 1}</span><strong>{name}</strong><em>core</em></div>
      ))}
      {optional.map((name) => (
        <div className="card subject-line" key={name}><span className="mark">+</span><strong>{name}</strong><em>optional</em></div>
      ))}
      <button className="dash-btn" type="button" onClick={() => setOptional((rows) => rows.length >= OPTIONALS.length ? rows : [...rows, OPTIONALS[rows.length]])}>+ Add an optional subject (Hindi, Sanskrit, Computer Applications, AI…)</button>
      <p className="faint">One track at a time. When you move to Class 11 or start an exam, switch from Home: your stars and versions stay with you.</p>
      <ErrorNote>{error}</ErrorNote>
      <button className="btn btn-block" type="button" disabled={busy} onClick={save}>Looks right</button>
    </Stage>
  )
}

export function Terms() {
  const navigate = useNavigate()
  const { user, accept } = useAuth()
  const exam = user?.track?.kind && user.track.kind !== "school"
  const [count, setCount] = useState(exam ? 1 : 2)
  const [rows, setRows] = useState(exam
    ? [{ name: "Exam date", exam_on: "" }]
    : [{ name: "Term 1", starts_on: "2026-04-01" }, { name: "Term 2", starts_on: "" }, { name: "Term 3", starts_on: "" }])
  const [error, setError] = useState("")
  function setCountSafe(next) {
    setCount(next)
    if (!exam) setRows((current) => current.map((row, index) => ({ ...row, name: `Term ${index + 1}` })))
  }
  async function save(useBoard) {
    setError("")
    const terms = useBoard
      ? [{ name: "Term 1", starts_on: "2026-04-01" }, { name: "Term 2", starts_on: "2026-09-01" }]
      : rows.slice(0, count).filter((row) => row.starts_on || row.exam_on)
    if (!terms.length) {
      setError("Add a date, or use your board's calendar.")
      return
    }
    try {
      const next = await api.saveTerms({ terms })
      accept({ user: next })
      navigate("/about")
    } catch (err) {
      setError(err.message)
    }
  }
  const shown = rows.slice(0, count)
  return (
    <Stage>
      <Back />
      <Progress step={4} />
      <h1>When do your terms start?</h1>
      <p className="lead">We line up the right chapters for each term, remind you before exams and run the free Premium draw every term.</p>
      {!exam ? (
        <>
          <p className="kicker">Your school year has</p>
          <div className="term-pills">
            <button type="button" className={count === 2 ? "on" : ""} onClick={() => setCountSafe(2)}>2 terms</button>
            <button type="button" className={count === 3 ? "on" : ""} onClick={() => setCountSafe(3)}>3 terms</button>
          </div>
        </>
      ) : null}
      {shown.map((row, index) => (
        <div className="term-card" key={row.name}>
          <span className="mark">{index + 1}</span>
          <span className="grow"><strong>{row.name} starts</strong><small className={index === 0 ? "lime" : ""}>{index === 0 ? "From your board's session start" : "From your school calendar"}</small></span>
          <input type="date" value={row.starts_on || row.exam_on || ""} onChange={(e) => {
            const copy = [...rows]
            copy[index] = exam ? { ...row, exam_on: e.target.value } : { ...row, starts_on: e.target.value }
            setRows(copy)
          }} />
        </div>
      ))}
      <p className="note-box">Preparing for a competitive exam instead? This step asks for your exam date, and the draw runs on the exam's calendar.</p>
      <ErrorNote>{error}</ErrorNote>
      <button className="btn btn-block" type="button" onClick={() => save(false)}>Continue</button>
      {!exam ? <button className="text-link" type="button" onClick={() => save(true)}>Not sure yet? Use my board's calendar</button> : null}
    </Stage>
  )
}

export function About() {
  const navigate = useNavigate()
  const { accept } = useAuth()
  const [form, setForm] = useState({ name: "", day: "", month: "", year: "", country: "India", avatar: "circle", parent_email: "" })
  const [error, setError] = useState("")
  const [note, setNote] = useState("")
  const age = form.year ? new Date().getFullYear() - Number(form.year) : 18
  const needsParent = (form.country === "India" && age < 18) || (form.country === "United Kingdom" && age < 16)
  function set(key, value) { setForm((f) => ({ ...f, [key]: value })) }
  async function save(event) {
    event.preventDefault()
    setError("")
    try {
      const month = String(form.month).padStart(2, "0")
      const day = String(form.day).padStart(2, "0")
      const user = await api.saveMe({
        name: form.name,
        country: form.country,
        avatar: form.avatar,
        dob: `${form.year}-${month}-${day}`,
        parent_email: needsParent ? form.parent_email : "",
      })
      accept({ user })
      if (!user.parent_consent_ok) {
        setNote(user.consent_sent ? "We emailed your parent to confirm this account. You can continue once they open the link." : "A parent needs to confirm this account, but we could not send the email. Please try again later.")
        return
      }
      navigate("/plan")
    } catch (err) {
      setError(err.message)
    }
  }
  return (
    <Stage>
      <form className="stack" onSubmit={save}>
        <Back to="/terms" />
        <Progress step={5} />
        <h1>Almost done: about you</h1>
        <p className="lead">Your name and avatar show in the app. Date of birth and country only set the age rule and your price.</p>
        <label className="field">What should we call you?
          <input required placeholder="Your name" value={form.name} onChange={(e) => set("name", e.target.value)} />
        </label>
        <p className="kicker" style={{ textTransform: "none", letterSpacing: 0, color: "var(--muted)" }}>Date of birth</p>
        <div className="grid-3">
          <select required value={form.day} onChange={(e) => set("day", e.target.value)}>
            <option value="">Day</option>
            {Array.from({ length: 31 }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}
          </select>
          <select required value={form.month} onChange={(e) => set("month", e.target.value)}>
            <option value="">Month</option>
            {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((name, i) => <option key={name} value={i + 1}>{name}</option>)}
          </select>
          <select required value={form.year} onChange={(e) => set("year", e.target.value)}>
            <option value="">Year</option>
            {Array.from({ length: 25 }, (_, i) => 2014 - i).map((y) => <option key={y}>{y}</option>)}
          </select>
        </div>
        <label className="field">Country of residence
          <select value={form.country} onChange={(e) => set("country", e.target.value)}>{COUNTRIES.map((c) => <option key={c}>{c}</option>)}</select>
        </label>
        {needsParent ? <label className="field">Parent email
          <input type="email" required value={form.parent_email} onChange={(e) => set("parent_email", e.target.value)} />
        </label> : null}
        <p className="kicker" style={{ textTransform: "none", letterSpacing: 0, color: "var(--muted)" }}>Pick an avatar</p>
        <div className="avatar-grid">
          {AVATARS.map((item) => (
            <button type="button" key={item.id} className={`avatar-btn ${form.avatar === item.id ? "on" : ""}`} style={{ background: item.bg, color: item.id === "pill" ? "#fff" : "#111" }} onClick={() => set("avatar", item.id)} aria-label={item.id}>
              <AvatarShape shape={item.shape} />
            </button>
          ))}
        </div>
        <ErrorNote>{error}</ErrorNote>
        {note ? <p className="faint">{note}</p> : null}
        <button className="btn btn-block">Continue</button>
      </form>
    </Stage>
  )
}

export function Plan() {
  const navigate = useNavigate()
  const { accept } = useAuth()
  const [plan, setPlan] = useState("premium")
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)
  async function choose(next) {
    setBusy(true)
    setError("")
    try {
      const user = await api.choosePlan(next)
      accept({ user })
      navigate("/home")
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }
  const label = plan === "basic" ? "Continue with Basic · $29 / year" : "Continue with Premium · $59 / year"
  return (
    <Stage>
      <Back to="/about" />
      <h1>Pick your plan</h1>
      <p className="lead">Paid once a year. Cancel any time, 7-day refund.</p>
      <button type="button" className={`plan-pick ${plan === "basic" ? "on" : ""}`} onClick={() => setPlan("basic")}>
        <div className="price-row"><strong>Basic</strong><span><b>$29</b> / year</span></div>
        <ul>
          <li>✓ Every song and video for your track</li>
          <li>✓ Original voice plus 1 male and 1 female voice</li>
          <li>✓ Change the music and genre</li>
          <li>✓ One memory palace (Home)</li>
          <li>✓ Lyrics, theory and the learning panel</li>
        </ul>
      </button>
      <button type="button" className={`plan-pick gold ${plan === "premium" ? "on" : ""}`} onClick={() => setPlan("premium")}>
        <div className="price-row"><span><strong>Premium</strong> <span className="badge">BEST FOR EXAM YEAR</span></span><span><b>$59</b> / year</span></div>
        <ul>
          <li>✓ Everything in Basic</li>
          <li>✓ Pick from 10+ voices</li>
          <li>✓ Focus beats: an optional 40 Hz beat under any song or video</li>
          <li>✓ Every memory palace, or request your own</li>
          <li>✓ Important questions for your exam</li>
          <li>✓ Songify: turn any notes into a song or a rap</li>
        </ul>
      </button>
      <ErrorNote>{error}</ErrorNote>
      <button className={`btn btn-block ${plan === "premium" ? "btn-gold" : ""}`} type="button" disabled={busy} onClick={() => choose(plan)}>{label}</button>
      <p className="faint" style={{ textAlign: "center" }}>Apple Pay · Google Pay · UPI · cards</p>
      <button className="text-link" type="button" onClick={() => choose("free")}>Try free samples first</button>
    </Stage>
  )
}

export function Consent() {
  const { token } = useParams()
  const [message, setMessage] = useState("Confirming…")
  useEffect(() => {
    api.acceptConsent(token).then((data) => setMessage(data.detail)).catch((err) => setMessage(err.message))
  }, [token])
  return <Stage><h1>Parent confirmation</h1><p className="lead">{message}</p><Link to="/plan">Continue</Link></Stage>
}
