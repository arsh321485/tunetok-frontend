import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { api, mediaUrl } from "../api"
import { useAuth } from "../auth"
import { ErrorNote, Stage } from "../ui"

const STYLES = ["pop", "lofi", "acoustic", "hiphop", "rap", "piano"]
const SPEEDS = [["slow", "Slow"], ["study", "Study"], ["medium", "Medium"], ["fast", "Fast"]]
const VOICES = [["aria", "Aria"], ["leo", "Leo"], ["nova", "Nova"], ["kai", "Kai"]]
const LENGTHS = [["short", "Short"], ["verse", "Verse"], ["full", "Full"]]

export function Songify() {
  const { user, refresh } = useAuth()
  const location = useLocation()
  const [tab, setTab] = useState("create")
  const [notes, setNotes] = useState(location.state?.notes || "Ohm's law: at constant temperature, the current through a conductor is directly proportional to the potential difference across it. V = IR.")
  const [style, setStyle] = useState("pop")
  const [speed, setSpeed] = useState("study")
  const [voice, setVoice] = useState("aria")
  const [length, setLength] = useState("verse")
  const [song, setSong] = useState(null)
  const [songs, setSongs] = useState([])
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)
  const premium = user?.plan === "premium"
  useEffect(() => { if (premium) api.songs().then(setSongs).catch(() => {}) }, [premium])
  async function make(event) {
    event.preventDefault()
    setBusy(true)
    setError("")
    try {
      const made = await api.songify({ notes, style, speed, voice, length_label: length })
      setSong(made)
      setSongs((list) => [made, ...list])
      refresh()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }
  return (
    <Stage nav>
      <h1>Songify</h1>
      <div className="seg">
        <button className={tab === "create" ? "on" : ""} type="button" onClick={() => setTab("create")}>Create</button>
        <button className={tab === "library" ? "on" : ""} type="button" onClick={() => setTab("library")}>Yours</button>
      </div>
      {!premium ? (
        <div className="lock">
          <strong>Songify is a Premium feature</strong>
          <p className="lead">Turn any notes into a song or a rap, pick the style, speed and voice, and keep everything you make in this tab.</p>
          <Link className="btn" to="/plan">See Premium</Link>
          <Link to="/draw">Or enter this term's free Premium draw</Link>
        </div>
      ) : tab === "create" ? (
        <form className="stack" onSubmit={make}>
          <label className="field">What to Songify<textarea value={notes} onChange={(e) => setNotes(e.target.value)} /></label>
          <Picker label="Style" value={style} set={setStyle} options={STYLES.map((name) => [name, name])} />
          <Picker label="Speed" value={speed} set={setSpeed} options={SPEEDS} />
          <Picker label="Voice" value={voice} set={setVoice} options={VOICES} />
          <Picker label="Length" value={length} set={setLength} options={LENGTHS} />
          <button className="btn btn-block" disabled={busy}>{busy ? "Songifying your notes…" : "Make the song"}</button>
          <p className="faint">{user.songify_used} of {user.songify_limit} songs used this month. Songs stay private to your account.</p>
          <ErrorNote>{error}</ErrorNote>
          {song ? <SongCard song={song} /> : null}
        </form>
      ) : (
        <div className="stack">
          {songs.map((item) => <SongCard key={item.id} song={item} />)}
          {!songs.length ? <p className="faint">Nothing Songified yet.</p> : null}
        </div>
      )}
    </Stage>
  )
}

function Picker({ label, value, set, options }) {
  return (
    <div>
      <p className="kicker">{label}</p>
      <div className="chips">
        {options.map(([key, name]) => <button type="button" key={key} className={`chip ${value === key ? "on" : ""}`} onClick={() => set(key)}><b>{name}</b></button>)}
      </div>
    </div>
  )
}

function SongCard({ song }) {
  const [time, setTime] = useState(0)
  const words = song.words || []
  const line = [...words].reverse().find((word) => word.t <= time)
  return (
    <article className="card" style={{ display: "block" }}>
      <strong>{song.title}</strong>
      <p className="faint">{song.style} · {song.voice} · {song.detail}</p>
      {song.audio_url ? <audio crossOrigin="anonymous" src={mediaUrl(song.audio_url)} controls onTimeUpdate={(e) => setTime(e.target.currentTime)} style={{ width: "100%" }} /> : <p className="faint">No audio file yet. The highlight below is estimated until ElevenLabs and Whisper are configured.</p>}
      <div>
        {(song.lyrics || "").split("\n").map((text) => (
          <p key={text} className={`lyric ${line && text.includes(line.word) ? "on" : ""}`}>{text}</p>
        ))}
      </div>
    </article>
  )
}

export function Questions() {
  const { user } = useAuth()
  const [data, setData] = useState(null)
  const [error, setError] = useState("")
  const [open, setOpen] = useState(null)
  useEffect(() => {
    if (user?.plan !== "premium") return
    api.questions().then(setData).catch((err) => setError(err.message))
  }, [user])
  if (user?.plan !== "premium") {
    return (
      <Stage nav>
        <h1>Important questions</h1>
        <div className="lock">
          <strong>Premium</strong>
          <p className="lead">Get the questions most likely to come up, chapter by chapter, each with a model answer.</p>
          <Link className="btn" to="/plan">See Premium</Link>
          <Link to="/draw">Or enter this term's free Premium draw</Link>
        </div>
      </Stage>
    )
  }
  return (
    <Stage nav>
      <h1>Important questions</h1>
      <p className="lead">{data?.chapter ? `${data.chapter.subject} · ${data.chapter.title}` : "Picked from past papers and the chapters you cover this term."}</p>
      <button className="btn-ghost" type="button" onClick={async () => {
        try { setData(await api.refreshQuestions(data?.chapter?.id)) } catch (err) { setError(err.message) }
      }}>Refresh with OpenAI</button>
      <ErrorNote>{error}</ErrorNote>
      {(data?.questions || []).map((q) => (
        <article key={q.id} className="card" style={{ display: "block" }}>
          <p className="kicker">{q.likelihood} · {q.marks} marks</p>
          <strong>{q.prompt}</strong>
          <button className="btn-ghost" type="button" onClick={() => setOpen(open === q.id ? null : q.id)}>{open === q.id ? "Hide answer" : "Answer"}</button>
          {open === q.id ? <p className="lead">{q.answer}</p> : null}
        </article>
      ))}
      <p className="faint">Likelihood is an estimate from past papers and the syllabus, not a promise of what will be asked.</p>
    </Stage>
  )
}

export function Draw() {
  const [science, setScience] = useState([])
  const [dates, setDates] = useState({ English: "", Mathematics: "", Science: "", "Social Science": "" })
  const [picked, setPicked] = useState({})
  const [status, setStatus] = useState("")
  const [error, setError] = useState("")
  useEffect(() => {
    api.subject("science-10").then((data) => setScience(data.chapters || [])).catch(() => {})
    api.draw().then((data) => {
      setStatus(data.status)
      if (data.coverage) setPicked(data.coverage)
    }).catch(() => {})
  }, [])
  async function save() {
    const timetable = Object.entries(dates).filter(([, value]) => value).map(([subject, date]) => ({ subject, date }))
    try {
      const data = await api.saveDraw({ timetable, coverage: picked })
      setStatus(data.status)
    } catch (err) {
      setError(err.message)
    }
  }
  return (
    <Stage nav>
      <h1>Free Premium draw</h1>
      <p className="lead">{status === "entered" ? "You are entered for this term." : "Two steps, then you are in the draw."}</p>
      <h2>1 · Exam timetable</h2>
      {Object.keys(dates).map((subject) => (
        <label key={subject} className="field">{subject}
          <input type="date" value={dates[subject]} onChange={(e) => setDates({ ...dates, [subject]: e.target.value })} />
        </label>
      ))}
      <h2>2 · What your school covers this term</h2>
      {science.map((chapter) => (
        <label key={chapter.id} className="check">
          <input type="checkbox" checked={Boolean(picked[chapter.id])} onChange={(e) => setPicked({ ...picked, [chapter.id]: e.target.checked })} />
          <span>{chapter.title}</span>
        </label>
      ))}
      <ErrorNote>{error}</ErrorNote>
      <button className="btn btn-block" type="button" onClick={save}>{status === "entered" ? "Update my entry" : "Enter the draw"}</button>
      <p className="faint">Free to enter. One entry per student per term, once both steps are done. Winners are upgraded to Premium for the rest of that term. {status ? `Status: ${status}.` : ""}</p>
    </Stage>
  )
}

