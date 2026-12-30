import { useEffect, useRef, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { api, mediaUrl } from "../api"
import { ErrorNote, Stage, formatTime } from "../ui"
import { MnemonicNotes, MnemonicStage, WalkNav, indexAt } from "./MnemonicStage"

const VOICES = [
  ["original", "Original"],
  ["leo", "Leo"],
  ["aria", "Aria"],
  ["nova", "Nova"],
  ["kai", "Kai"],
]
const STYLES = ["pop", "lofi", "acoustic", "hiphop", "piano", "bossa"]
const STYLE_FILTER = {
  pop: { type: "allpass", frequency: 1000, q: 0.7 },
  lofi: { type: "lowpass", frequency: 1400, q: 0.8 },
  acoustic: { type: "highpass", frequency: 140, q: 0.7 },
  hiphop: { type: "lowshelf", frequency: 110, gain: 7 },
  piano: { type: "lowpass", frequency: 4200, q: 0.7 },
  bossa: { type: "lowpass", frequency: 3200, q: 0.6 },
}
const VOICE_FILTER = {
  original: { type: "peaking", frequency: 1000, gain: 0 },
  leo: { type: "lowshelf", frequency: 180, gain: 5 },
  aria: { type: "highshelf", frequency: 2800, gain: 5 },
  nova: { type: "peaking", frequency: 2500, gain: 5, q: 0.8 },
  kai: { type: "lowshelf", frequency: 90, gain: 7 },
}

export function Player() {
  const { id } = useParams()
  const navigate = useNavigate()
  const audioRef = useRef(null)
  const graph = useRef(null)
  const stopBeats = useRef(null)
  const [item, setItem] = useState(null)
  const [error, setError] = useState("")
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [mediaDuration, setMediaDuration] = useState(0)
  const [audioOnly, setAudioOnly] = useState(false)
  const [voice, setVoice] = useState("original")
  const [style, setStyle] = useState("pop")
  const [picked, setPicked] = useState(0)
  const [keepWalking, setKeepWalking] = useState(false)
  const [panel, setPanel] = useState("")
  const [note, setNote] = useState("")
  const [audioUrl, setAudioUrl] = useState("")
  const [isVideo, setIsVideo] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [loop, setLoop] = useState(false)
  const [beatsOn, setBeatsOn] = useState(false)

  useEffect(() => {
    let current = true
    if (audioRef.current) audioRef.current.pause()
    api.item(id).then((data) => {
      if (!current) return
      setItem(data)
      setPicked(0)
      setNote("")
      setMediaDuration(0)
      setIsVideo(Boolean(data.video_url))
      setAudioUrl(mediaUrl(data.video_url || data.audio_url || ""))
      setTime(0)
      setPlaying(false)
    }).catch((err) => { if (current) setError(err.message) })
    return () => { current = false }
  }, [id])

  // timeupdate fires about four times a second, too slow to follow single words.
  useEffect(() => {
    if (!playing) return undefined
    let frame = requestAnimationFrame(function follow() {
      const now = audioRef.current?.currentTime
      // About 20 updates a second is enough for the words and leaves the phone free for the sound.
      if (now !== undefined) setTime((last) => (Math.abs(now - last) >= 0.05 ? now : last))
      frame = requestAnimationFrame(follow)
    })
    return () => cancelAnimationFrame(frame)
  }, [playing])

  useEffect(() => () => {
    if (stopBeats.current) stopBeats.current()
    if (graph.current) graph.current.ctx.close()
  }, [])

  const limit = item?.audio_url ? item.sample_seconds : null
  useEffect(() => {
    if (limit && time >= limit && audioRef.current) {
      audioRef.current.pause()
      setPlaying(false)
    }
  }, [time, limit])

  if (!item && !error) return <Stage><p>Loading the song…</p></Stage>
  if (!item) return <Stage><ErrorNote>{error}</ErrorNote></Stage>

  const duration = mediaDuration || item.duration_seconds || 1
  const blocked = Boolean(audioUrl) && limit && time >= limit
  const lyricLines = (item.lyrics || "").split("\n").map((line) => line.trim()).filter(Boolean)
  const mnemonic = item.mnemonic
  const stored = Array.isArray(item.words) ? item.words.filter((mark) => mark && mark.line) : []
  const marks = stored.length ? stored : lyricLines.map((line) => ({ line }))
  const timed = Boolean(audioUrl) && marks.length > 0 && marks.every((mark) => Number.isFinite(mark.t))
  const estimated = Math.min(marks.length - 1, Math.floor((time / duration) * marks.length))
  const lineIndex = Math.max(0, timed ? indexAt(marks, time) : audioUrl ? estimated : picked)

  function goToLine(index) {
    if (!audioUrl) setPicked(index)
    else seekTo(timed ? marks[index].t : (index / marks.length) * duration)
  }

  function onEnded() {
    setPlaying(false)
    if (keepWalking && mnemonic?.next) navigate(`/play/${mnemonic.next.item_id}`, { replace: true })
  }

  function ensureGraph() {
    const audio = audioRef.current
    if (!audio) return null
    if (graph.current?.audio === audio) return graph.current
    if (graph.current) graph.current.ctx.close()
    const ctx = new AudioContext({ latencyHint: "playback" })
    const source = ctx.createMediaElementSource(audio)
    const styleFilter = ctx.createBiquadFilter()
    const voiceFilter = ctx.createBiquadFilter()
    const gain = ctx.createGain()
    source.connect(styleFilter)
    styleFilter.connect(voiceFilter)
    voiceFilter.connect(gain)
    gain.connect(ctx.destination)
    graph.current = { audio, ctx, styleFilter, voiceFilter, gain }
    return graph.current
  }

  function shapeSound(nextStyle = style, nextVoice = voice) {
    // The plain sound needs no filters, and phones play it more smoothly without them.
    if (graph.current?.audio !== audioRef.current && nextStyle === "pop" && nextVoice === "original") return
    const node = ensureGraph()
    if (!node) return
    if (node.ctx.state === "suspended") node.ctx.resume()
    const mix = STYLE_FILTER[nextStyle] || STYLE_FILTER.pop
    const tone = VOICE_FILTER[nextVoice] || VOICE_FILTER.original
    node.styleFilter.type = mix.type
    node.styleFilter.frequency.value = mix.frequency
    node.styleFilter.Q.value = mix.q || 0.7
    node.styleFilter.gain.value = mix.gain || 0
    node.voiceFilter.type = tone.type
    node.voiceFilter.frequency.value = tone.frequency
    node.voiceFilter.Q.value = tone.q || 0.7
    node.voiceFilter.gain.value = tone.gain || 0
  }

  async function toggleStar() {
    try {
      const data = await api.star(item.id, { voice, style })
      setItem({ ...item, starred: data.starred })
    } catch (err) {
      setNote(err.message)
    }
  }
  function applyVersion() {
    shapeSound(style, voice)
    const singer = VOICES.find(([key]) => key === voice)?.[1] || "Original"
    setNote(`${singer} colour, ${style} mix. The words stay the same.`)
    setPanel("")
  }
  function seekTo(next) {
    const clamped = Math.max(0, Math.min(duration, next))
    if (audioRef.current) audioRef.current.currentTime = clamped
    setTime(clamped)
  }
  function onTime(event) {
    const next = event.target.currentTime
    setTime(next)
    if (limit && next >= limit) {
      event.target.pause()
      setPlaying(false)
    }
  }
  async function toggle() {
    if (blocked) return
    const audio = audioRef.current
    if (!audioUrl || !audio) return
    shapeSound()
    if (playing) {
      audio.pause()
      setPlaying(false)
      return
    }
    try {
      await audio.play()
      setPlaying(true)
      api.progress(item.id, audio.currentTime).catch(() => {})
    } catch (err) {
      setNote(err.message || "The browser blocked playback.")
    }
  }

  const mediaEvents = {
    onTimeUpdate: onTime,
    onPlay: () => setPlaying(true),
    onPause: () => setPlaying(false),
    onLoadedMetadata: (event) => { event.target.playbackRate = speed; setMediaDuration(event.target.duration || 0) },
    onEnded,
    onError: () => setNote("This recording could not be loaded. Check your connection and try again."),
  }

  return (
    <Stage>
      <div className="row">
        <button className="back" type="button" onClick={() => navigate(-1)} aria-label="Back">←</button>
        <div className="grow"><p className="kicker">{audioUrl ? (item.genre_label ? `${item.genre_label}${item.genre_bpm ? ` · ${item.genre_bpm} BPM` : ""}` : isVideo ? "Song and scene" : "Memory song") : "Mnemonic notes"}</p><strong>{item.title}</strong></div>
        <button className="btn-ghost" type="button" onClick={toggleStar}>{item.starred ? "★" : "☆"}</button>
      </div>
      {isVideo ? (
        <div className={`scene${audioOnly ? " hidden" : ""}`}>
          <video key={audioUrl} ref={audioRef} crossOrigin="anonymous" src={audioUrl} loop={loop} playsInline preload="auto" onClick={toggle} {...mediaEvents} />
          {!playing && !blocked ? <button className="scene-play" type="button" onClick={toggle} aria-label="Play the video">▶</button> : null}
        </div>
      ) : null}
      {isVideo && !audioOnly ? null : mnemonic ? (
        <MnemonicStage mnemonic={mnemonic} marks={marks} lineIndex={lineIndex} time={time} hideText={audioOnly} />
      ) : (
        <div className="palace-stage"><p className="now-word">{marks[lineIndex]?.line || "Listen"}</p><p className="faint">{item.chapter}</p></div>
      )}
      {mnemonic ? <WalkNav mnemonic={mnemonic} /> : null}
      {audioUrl ? <button className="btn-ghost" type="button" onClick={() => setAudioOnly((value) => !value)}>{audioOnly ? (isVideo ? "Show the video" : "Show the words") : "Audio only · picture the place"}</button> : null}
      {audioUrl ? (
        <div className="controls">
          <button className="play" type="button" onClick={toggle}>{playing ? "Pause" : "Play"}</button>
          <div
            className="bar"
            role="slider"
            aria-valuenow={Math.round(time)}
            aria-valuemin={0}
            aria-valuemax={Math.round(duration)}
            tabIndex={0}
            onClick={(event) => {
              const rect = event.currentTarget.getBoundingClientRect()
              const ratio = (event.clientX - rect.left) / rect.width
              seekTo(ratio * duration)
            }}
          >
            <i style={{ width: `${Math.min(100, (time / duration) * 100)}%` }} />
          </div>
          <span className="faint">{formatTime(time)} / {formatTime(duration)}</span>
        </div>
      ) : <p className="faint">This one has no audio yet. Tap a line below to see what each word stands for.</p>}
      {audioUrl && !isVideo ? <audio key={audioUrl} ref={audioRef} preload="auto" crossOrigin="anonymous" src={audioUrl} loop={loop} {...mediaEvents} /> : null}
      {blocked ? <div className="lock"><strong>30-second sample</strong><p className="faint">The rest of this track unlocks with Basic or Premium.</p><Link className="btn" to="/plan">See plans</Link></div> : null}
      <div className="seg">
        {[0.75, 1, 1.25, 1.5].map((value) => <button key={value} className={speed === value ? "on" : ""} type="button" onClick={() => { setSpeed(value); if (audioRef.current) audioRef.current.playbackRate = value }}>{value}x</button>)}
        <button type="button" className={loop ? "on" : ""} onClick={() => setLoop((value) => !value)}>{loop ? "Loop on" : "Loop"}</button>
        {mnemonic?.next ? <button type="button" className={keepWalking ? "on" : ""} onClick={() => setKeepWalking((value) => !value)}>Keep walking</button> : null}
      </div>
      <div className="seg">
        <button type="button" className={panel === "version" ? "on" : ""} onClick={() => setPanel("version")}>Sound · {style}</button>
        <button type="button" className={panel === "palace" ? "on" : ""} onClick={() => setPanel("palace")}>Palace</button>
        <button type="button" className={beatsOn ? "on" : ""} onClick={() => setPanel("beats")}>{beatsOn ? "Beats on" : "Focus beats"}</button>
      </div>
      <h2>Lyrics</h2>
      <div className="verse">
        {marks.map((mark, index) => (
          <button key={`${index}-${mark.line}`} type="button" className={`${index === lineIndex ? "on" : ""} ${mark.section || ""}`} onClick={() => goToLine(index)}>
            {mark.line}
          </button>
        ))}
        {!marks.length ? <p className="faint">No lyric line on this mnemonic yet.</p> : null}
      </div>
      {mnemonic ? <MnemonicNotes mnemonic={mnemonic} /> : (
        <><h2>Study notes</h2><p className="notes">{item.study_notes || "No notes stored for this mnemonic."}</p></>
      )}
      <Link className="btn" to="/songify" state={{ notes: item.study_notes }}>Songify these notes</Link>
      <ErrorNote>{error}</ErrorNote>
      {note ? <p className="faint">{note}</p> : null}
      {panel ? <button className="scrim" aria-label="Close" type="button" onClick={() => setPanel("")} /> : null}
      {panel === "version" ? (
        <div className="sheet">
          <h2>Sound</h2>
          <p className="lead">{item.genre_label ? `Recorded as ${item.genre_label}${item.genre_bpm ? ` at ${item.genre_bpm} BPM` : ""}. ` : ""}Colour the voice and the mix of this recording. The words do not change.</p>
          <p className="kicker">Voice colour</p>
          <div className="chips">{VOICES.map(([key, label]) => <button key={key} className={`chip ${voice === key ? "on" : ""}`} type="button" onClick={() => setVoice(key)}><b>{label}</b></button>)}</div>
          <p className="kicker">Music mix</p>
          <div className="chips">{STYLES.map((key) => <button key={key} className={`chip ${style === key ? "on" : ""}`} type="button" onClick={() => setStyle(key)}><b>{key}</b></button>)}</div>
          <button className="btn btn-block" type="button" onClick={applyVersion}>Apply</button>
        </div>
      ) : null}
      {panel === "palace" ? (
        <div className="sheet">
          <h2>Palace</h2>
          <p className="lead">{mnemonic ? `This hook lives in the ${mnemonic.palace}, at: ${mnemonic.spot}.` : "This track has no palace."}</p>
          {mnemonic ? <Link className="btn btn-block" to={`/palaces/${mnemonic.palace_slug}`}>See the whole {mnemonic.palace} route</Link> : null}
          <PalaceRequest />
        </div>
      ) : null}
      {panel === "beats" ? (
        <Beats
          stopBeats={stopBeats}
          active={beatsOn}
          setActive={setBeatsOn}
          onClose={() => setPanel("")}
        />
      ) : null}
    </Stage>
  )
}

function PalaceRequest() {
  const [note, setNote] = useState("")
  const [msg, setMsg] = useState("")
  return (
    <form className="stack" onSubmit={async (event) => {
      event.preventDefault()
      try { setMsg((await api.requestPalace(note)).detail) } catch (err) { setMsg(err.message) }
    }}>
      <label className="field">Request a palace<input value={note} onChange={(e) => setNote(e.target.value)} placeholder="My school library" /></label>
      <button className="btn">Send request</button>
      {msg ? <p className="faint">{msg}</p> : null}
    </form>
  )
}

function Beats({ stopBeats, active, setActive, onClose }) {
  const [mode, setMode] = useState("headphones")
  const [strength, setStrength] = useState("soft")
  function start(nextMode = mode, nextStrength = strength) {
    if (stopBeats.current) stopBeats.current()
    const ctx = new AudioContext()
    ctx.resume()
    const base = nextStrength === "medium" ? 220 : 180
    const left = ctx.createOscillator()
    const right = ctx.createOscillator()
    left.frequency.value = base
    right.frequency.value = nextMode === "headphones" ? base + 40 : base
    const gain = ctx.createGain()
    gain.gain.value = 0
    const merger = ctx.createChannelMerger(2)
    left.connect(merger, 0, 0)
    right.connect(merger, 0, 1)
    merger.connect(gain)
    let lfo
    if (nextMode === "speaker") {
      lfo = ctx.createOscillator()
      const depth = ctx.createGain()
      lfo.frequency.value = 40
      depth.gain.value = nextStrength === "medium" ? 0.12 : 0.07
      lfo.connect(depth)
      depth.connect(gain.gain)
      lfo.start()
    }
    gain.connect(ctx.destination)
    left.start()
    right.start()
    const level = nextStrength === "medium" ? 0.08 : 0.045
    gain.gain.linearRampToValueAtTime(level, ctx.currentTime + 0.4)
    stopBeats.current = () => {
      gain.gain.cancelScheduledValues(ctx.currentTime)
      gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.2)
      setTimeout(() => ctx.close(), 300)
      stopBeats.current = null
      setActive(false)
    }
    setActive(true)
  }
  return (
    <div className="sheet">
      <h2>Focus beats · 40 Hz</h2>
      <p className="lead">A soft pulse under the song. Headphones use a 40 Hz difference between the ears. Speaker mode pulses the volume. It is not a medical treatment. If you have epilepsy or another seizure condition, check with a doctor first. Don't use it when you need to hear the road.</p>
      <div className="seg">
        <button type="button" className={mode === "headphones" ? "on" : ""} onClick={() => { setMode("headphones"); if (active) start("headphones", strength) }}>Headphones</button>
        <button type="button" className={mode === "speaker" ? "on" : ""} onClick={() => { setMode("speaker"); if (active) start("speaker", strength) }}>Speaker</button>
      </div>
      <div className="seg">
        <button type="button" className={strength === "soft" ? "on" : ""} onClick={() => { setStrength("soft"); if (active) start(mode, "soft") }}>Soft</button>
        <button type="button" className={strength === "medium" ? "on" : ""} onClick={() => { setStrength("medium"); if (active) start(mode, "medium") }}>Medium</button>
      </div>
      <button className="btn btn-block" type="button" onClick={() => (active && stopBeats.current ? stopBeats.current() : start())}>{active ? "Turn off" : "Start"}</button>
      <button className="btn-ghost btn-block" type="button" onClick={onClose}>Close</button>
    </div>
  )
}
