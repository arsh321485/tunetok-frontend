import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { api } from "../api"

const EXAMS = ["SAT", "ACT", "GMAT", "GRE", "IELTS", "TOEFL", "JEE", "NEET", "CUET", "UPSC", "CAT", "GATE", "Gaokao", "CSAT", "ENEM"]

export default function Landing() {
  const [open, setOpen] = useState(false)
  const [samples, setSamples] = useState([])
  useEffect(() => {
    api.samples().then(setSamples).catch(() => setSamples([]))
  }, [])
  const sample = samples[0]
  return (
    <div className="landing">
      <header>
        <div className="logo">Tune<span>Tok</span></div>
        <button className="menu-btn" type="button" onClick={() => setOpen((v) => !v)}>Menu</button>
        <nav className={`nav-links${open ? " open" : ""}`} onClick={() => setOpen(false)}>
          <a href="#how">How it works</a>
          <a href="#exams">Exams</a>
          <a href="#videos">Videos</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
          <Link to="/signin">Sign in</Link>
          <Link className="btn" to="/signup">Listen free</Link>
        </nav>
      </header>
      <main>
        <section className="hero">
          <div className="stack">
            <div className="pill">No app to install · Works in Safari and Chrome</div>
            <h1>Every study song and video. Any voice. Any style.</h1>
            <p className="lead">Straight from your phone's browser. A library of songs, lyric videos and lesson videos for your class and your exams, from school subjects to SAT, GMAT, GRE, IELTS, JEE, NEET and more. Star what you love, then flip the same track into lo-fi, acoustic, hip-hop or a different singer in one tap. Stream only, never download, one small payment a year.</p>
            <div className="row">
              <a className="btn" href="#samples">Play free samples</a>
              <a className="btn-ghost" href="#pricing">See the yearly plan</a>
            </div>
            <div className="checks">
              <span>Free samples, no sign-up</span>
              <span>Cancel any time</span>
              <span>Lyrics on screen, karaoke style</span>
            </div>
          </div>
          <div className="mock" id="samples">
            <div className="kicker">Now playing</div>
            <div className="cover">{sample?.title || "Photosynthesis (the song)"}<br />{sample ? `${sample.subject} · Original` : "Science · Original voice"}</div>
            <div className="controls">
              <Link className="play" to={sample ? `/play/${sample.id}` : "/signup"} aria-label="Play"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="#0B0B10" /></svg></Link>
              <div className="bar"><i style={{ width: "38%" }} /></div>
              <span className="faint">1:12</span>
            </div>
            <p className="faint">Three tracks are free in full every week. Everything else plays a 30-second sample.</p>
          </div>
        </section>

        <section className="section" id="how">
          <h2>Built for studying, not just listening</h2>
          <div className="cards">
            <article className="price"><h3>Star it, keep it</h3><p className="lead">One tap saves a track, in the exact version you liked. Synced on every phone you sign in on.</p></article>
            <article className="price"><h3>Change the voice</h3><p className="lead">Licensed AI voices from ElevenLabs. Words and timing stay the same; only who is singing changes.</p></article>
            <article className="price"><h3>Change the music</h3><p className="lead">Acoustic, lo-fi, piano, hip-hop, bossa, classical, or instrumental. New versions are ready in about a minute.</p></article>
          </div>
        </section>

        <section className="section" id="exams">
          <h2>Your class and your exams, in one library</h2>
          <p className="lead">Pick your grade, the exams you are preparing for, or both. Each exam is organised section by section, with a countdown to your exam date.</p>
          <div className="exam-cloud">{EXAMS.map((name) => <span key={name}>{name}</span>)}<span>+ more by region</span></div>
        </section>

        <section className="section" id="videos">
          <h2>A memory palace in every video</h2>
          <p className="lead">Each video walks you through a place you know and leaves every mnemonic word at its own spot as the song plays. Watch it, or switch to audio only and picture the rooms yourself.</p>
          <div className="cards">
            <article className="price"><div className="kicker">Your home</div><h3>Path of blood, room by room</h3><p className="lead">Rats at the gate, lions on the sofa: walk four rooms and the heart is learned.</p></article>
            <article className="price"><div className="kicker">Railway station</div><h3>The digestive tract, platform to platform</h3><p className="lead">Each organ waits at a stop on the journey. Loop the stretch you keep forgetting.</p></article>
            <article className="price"><div className="kicker">Space station</div><h3>Photosynthesis in the lab module</h3><p className="lead">Same mnemonics, new building. Premium unlocks every palace, or request your own.</p></article>
          </div>
        </section>

        <section className="section" id="pricing">
          <h2>Two plans, paid once a year</h2>
          <p className="lead">Prices shown before tax and adjusted by country. Renews yearly, cancel any time from your account, 7-day refund.</p>
          <div className="prices">
            <article className="price">
              <h3>Basic</h3><b>$29</b><span className="faint">/ year</span>
              <p>Every song and video for your class or exam</p>
              <p>Original voice plus one male and one female voice</p>
              <p>Change the music and the genre</p>
              <p>One memory palace (your home)</p>
              <Link className="btn" to="/signup">Start with free samples</Link>
            </article>
            <article className="price best">
              <div className="kicker">Best for exam year</div>
              <h3>Premium</h3><b>$59</b><span className="faint">/ year</span>
              <p>Everything in Basic, plus 10+ voices</p>
              <p>Focus beats: an optional 40 Hz beat</p>
              <p>Every memory palace, or request your own</p>
              <p>Important questions, chapter by chapter</p>
              <p>Songify: turn notes into a song or a rap</p>
              <Link className="btn" to="/signup">Try Premium samples</Link>
            </article>
          </div>
        </section>

        <section className="section" id="faq">
          <h2>Questions</h2>
          <div className="faq">
            <details open><summary>How does the free Premium draw work?</summary><p>Add your exam timetable and this term's chapter coverage. After the term starts, students are picked at random and switched to Premium for the rest of that term. One entry per student per term.</p></details>
            <details><summary>Do I need to install an app?</summary><p>No. Open the site in Safari or Chrome. Add it to your home screen if you want an icon.</p></details>
            <details><summary>Can I download songs?</summary><p>No. Everything streams. Starred tracks stay one tap away while you are subscribed.</p></details>
            <details><summary>Where does the music come from?</summary><p>Lyrics are written with OpenAI from the study notes. Voices are synthetic licensed voices from ElevenLabs. Word timing comes from Whisper. Nothing here imitates a real artist.</p></details>
            <details><summary>What are focus beats?</summary><p>A Premium option that plays a soft 40 Hz beat under a song or video. It is off by default and it is not a medical treatment. If you have epilepsy or another seizure condition, check with a doctor first.</p></details>
            <details><summary>What if I'm under 13?</summary><p>You need to be 13 or older (16 in some countries). In India, a parent confirms the account before it opens. We never show ads and never sell your data.</p></details>
          </div>
        </section>
      </main>
      <footer>
        <span>© {new Date().getFullYear()} TuneTok. Music produced with AI tools and human-reviewed notes.</span>
        <span><Link to="/legal/terms">Terms</Link> · <Link to="/legal/privacy">Privacy</Link> · <Link to="/legal/refunds">Refunds</Link> · <Link to="/legal/contact">Contact</Link></span>
      </footer>
    </div>
  )
}
