import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { api } from "../api"
import { useAuth } from "../auth"
import { ErrorNote, Stage, formatTime } from "../ui"

function subjectLine(subject) {
  if (subject.chapter_count) {
    const songs = subject.video_count ? `${subject.video_count} ${subject.video_count === 1 ? "song" : "songs"}` : "notes ready"
    return `${subject.chapter_count} chapters · ${songs}`
  }
  return subject.ready ? "Notes ready" : "Syllabus listed, songs still being made"
}

function greeting() {
  const hour = new Date().getHours()
  if (hour < 12) return "Good morning"
  if (hour < 18) return "Good afternoon"
  return "Good evening"
}

export function Home() {
  const { user } = useAuth()
  const [data, setData] = useState(null)
  const [error, setError] = useState("")
  useEffect(() => { api.home().then(setData).catch((err) => setError(err.message)) }, [])
  const plan = user?.plan === "premium" ? "Premium" : user?.plan === "basic" ? "Basic" : "Free samples"
  return (
    <Stage nav>
      <div className="row">
        <div className="grow">
          <p className="faint">{greeting()}</p>
          <h1>{user?.name || "there"}</h1>
        </div>
        <Link className="mark" to="/account">{(user?.name || "T").slice(0, 1).toUpperCase()}</Link>
      </div>
      <p className="lead">Your study library · {plan}</p>
      {user?.track ? <Link className="pill" to="/track/manage">{user.track.label}</Link> : null}
      <ErrorNote>{error}</ErrorNote>
      {data?.continue ? (
        <Link className="card" to={`/play/${data.continue.id}`}>
          <span className="mark">▶</span>
          <span className="grow"><strong>{data.continue.title}</strong><small>{data.continue.subject} · {formatTime(data.continue.left_seconds)} left</small></span>
        </Link>
      ) : null}
      <h2>Premium tools</h2>
      <Link className="choice" to="/songify"><span className="mark">S</span><span><strong>Songify</strong><small>Paste your notes, get a song</small></span></Link>
      <Link className="choice" to="/questions"><span className="mark">Q</span><span><strong>Important questions</strong><small>Likely questions for your exam</small></span></Link>
      <Link className="banner" to="/draw">
        <strong>Win free Premium this term</strong>
        <p className="faint">Add your exam timetable and term coverage to enter the draw. {data?.draw?.status === "entered" ? "You are entered." : ""}</p>
      </Link>
      <h2>Your subjects</h2>
      {(data?.subjects || []).map((subject) => (
        <Link key={subject.slug} className="card subject-row" to={subject.ready ? `/subjects/${subject.slug}` : "/subjects"}>
          <span><strong>{subject.name}</strong><small>{subjectLine(subject)}</small></span>
        </Link>
      ))}
      <h2>Free this week</h2>
      {(data?.free_this_week || []).map((item) => (
        <Link key={item.id} className="card" to={`/play/${item.id}`}>
          <span className="grow"><strong>{item.title}</strong><small>{item.subject} · {item.has_audio ? `${item.genre_label || "Song"}${item.genre_bpm ? ` · ${item.genre_bpm} BPM` : ""} · ${formatTime(item.duration_seconds)}` : "Notes"}</small></span>
        </Link>
      ))}
    </Stage>
  )
}

export function Subjects() {
  const { user } = useAuth()
  const subjects = user?.track?.subjects || []
  return (
    <Stage nav>
      <h1>Subjects</h1>
      <p className="lead">{user?.track?.label || "Pick a track to see subjects."}</p>
      {subjects.map((subject) => (
        <Link key={subject.slug} className="card" to={subject.ready ? `/subjects/${subject.slug}` : "/subjects"}>
          <span className="mark">{subject.name.slice(0, 1)}</span>
          <span><strong>{subject.name}</strong><small>{subjectLine(subject)}</small></span>
        </Link>
      ))}
      {!subjects.length ? <Link to="/where">Choose a track</Link> : null}
    </Stage>
  )
}

export function Subject() {
  const { slug } = useParams()
  const [data, setData] = useState(null)
  const [error, setError] = useState("")
  useEffect(() => { api.subject(slug).then(setData).catch((err) => setError(err.message)) }, [slug])
  return (
    <Stage nav>
      <Link to="/subjects">Subjects</Link>
      <h1>{data?.name || "Subject"}</h1>
      <p className="lead">{data ? `${data.chapters.length} chapters · ${data.video_count} songs recorded. Every chapter has the mnemonic, the notes, and the lyric lines.` : ""}</p>
      <ErrorNote>{error}</ErrorNote>
      {(data?.chapters || []).map((chapter) => (
        <Link key={chapter.id} className="card" to={`/chapters/${chapter.id}`}>
          <span className="mark">{chapter.number}</span>
          <span>
            <strong>{chapter.title}</strong>
            <small>{chapter.summary ? `${chapter.summary} · ` : ""}{chapter.items || 0} {chapter.items === 1 ? "mnemonic" : "mnemonics"} · {chapter.songs ? `${chapter.songs} ${chapter.songs === 1 ? "song" : "songs"}` : "notes ready"}</small>
          </span>
        </Link>
      ))}
    </Stage>
  )
}

export function Chapter() {
  const { id } = useParams()
  const [data, setData] = useState(null)
  useEffect(() => { api.chapter(id).then(setData).catch(() => setData(null)) }, [id])
  return (
    <Stage nav>
      <Link to={data ? `/subjects/${data.subject_slug}` : "/subjects"}>{data?.subject}</Link>
      <h1>{data?.title}</h1>
      {(data?.items || []).map((item) => (
        <Link key={item.id} className="card" to={`/play/${item.id}`}>
          <span className="grow">
            <strong>{item.title}</strong>
            <small>{item.hook || "Mnemonic notes"}{item.genre_label ? ` · ${item.genre_label}` : ""}</small>
          </span>
          <span className="tag">{item.has_audio ? (item.genre_label || "Song") : "Notes"}</span>
        </Link>
      ))}
    </Stage>
  )
}

export function Library() {
  const [tab, setTab] = useState("all")
  const [q, setQ] = useState("")
  const [items, setItems] = useState([])
  useEffect(() => { api.library(tab, q).then(setItems).catch(() => setItems([])) }, [tab, q])
  return (
    <Stage nav>
      <h1>Library</h1>
      <label className="field">Search<input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Photosynthesis" /></label>
      <div className="seg">
        {[["all", "All"], ["starred", "Starred"], ["palace", "Palace"], ["lesson", "Lessons"]].map(([id, label]) => (
          <button key={id} className={tab === id ? "on" : ""} type="button" onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>
      {items.map((item) => (
        <Link key={item.id} className="card" to={`/play/${item.id}`}>
          <span className="grow"><strong>{item.title}{item.starred ? " ★" : ""}</strong><small>{item.has_audio ? (item.genre_label || "Song") : "Notes"} · {item.subject}{item.hook ? ` · ${item.hook}` : ""}</small></span>
        </Link>
      ))}
      {!items.length ? <p className="faint">Nothing in this tab yet.</p> : null}
    </Stage>
  )
}

export function TrackManage() {
  const { user, accept } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState("")
  async function reactivate(id) {
    try {
      const next = await api.saveTrack({ reactivate_id: id, kind: "school" })
      accept({ user: next })
    } catch (err) {
      setError(err.message)
    }
  }
  return (
    <Stage nav>
      <h1>Your track</h1>
      <div className="card"><span><strong>Current</strong><small>{user?.track?.label}</small></span></div>
      <p className="lead">New school year? Move up in one tap. Your stars and versions come with you.</p>
      <button className="btn btn-block" type="button" onClick={() => navigate("/where")}>Switch to something else</button>
      <h2>Past tracks</h2>
      {(user?.past_tracks || []).filter((t) => t.status !== "active").map((track) => (
        <button key={track.id} className="choice" type="button" onClick={() => reactivate(track.id)}>
          <span><strong>{track.label}</strong><small>archived · stars kept · switching back is free</small></span>
        </button>
      ))}
      <ErrorNote>{error}</ErrorNote>
      <p className="faint">One track is active at a time. You can switch once every 30 days; switching back is always free.</p>
    </Stage>
  )
}

export function Account() {
  const { user, setUser } = useAuth()
  const navigate = useNavigate()
  async function signOut() {
    try { await api.logout() } catch { /* already signed out */ }
    localStorage.removeItem("tt_token")
    setUser(null)
    navigate("/")
  }
  return (
    <Stage nav>
      <h1>{user?.name || "Account"}</h1>
      <p className="lead">{user?.email}</p>
      <p>Plan: {user?.plan}. Songify this month: {user?.songify_used}/{user?.songify_limit}.</p>
      <Link className="btn" to="/plan">Change plan</Link>
      <button className="btn-ghost" type="button" onClick={signOut}>Sign out</button>
      <p className="faint">Birth date is not stored. We keep an age band and the date you become an adult in your country.</p>
    </Stage>
  )
}
