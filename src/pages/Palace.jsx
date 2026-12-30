import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { api } from "../api"
import { ErrorNote, Stage } from "../ui"

export function Palaces() {
  const [data, setData] = useState(null)
  const [error, setError] = useState("")
  useEffect(() => { api.palaces().then(setData).catch((err) => setError(err.message)) }, [])
  return (
    <Stage nav>
      <h1>Memory palaces</h1>
      <p className="lead">Each place holds a set of chapters. Walk it in order and every stop gives you one memory hook.</p>
      <ErrorNote>{error}</ErrorNote>
      {(data?.palaces || []).map((palace) => (
        <Link key={palace.slug} className="card" to={`/palaces/${palace.slug}`}>
          <span className="mark">{palace.stops}</span>
          <span className="grow">
            <strong>{palace.name}</strong>
            <small>{palace.subjects}</small>
            <small>{palace.stops} stops · {palace.recorded} with a song</small>
          </span>
        </Link>
      ))}
      {data?.rules?.length ? (
        <details className="fold">
          <summary>How these memory hooks are made</summary>
          <ul>{data.rules.map((rule) => <li key={rule}>{rule}</li>)}</ul>
        </details>
      ) : null}
    </Stage>
  )
}

export function PalaceWalk() {
  const { slug } = useParams()
  const [data, setData] = useState(null)
  const [error, setError] = useState("")
  useEffect(() => { api.palace(slug).then(setData).catch((err) => setError(err.message)) }, [slug])
  const wings = [...new Set((data?.stops || []).map((stop) => stop.wing))]
  return (
    <Stage nav>
      <Link to="/palaces">Memory palaces</Link>
      <h1>{data?.name || "Palace"}</h1>
      <ErrorNote>{error}</ErrorNote>
      {data ? (
        <>
          <p className="lead">{data.walk}</p>
          <div className="note-box"><strong>{data.spine}</strong><p>{data.subjects}</p><p>Look for: {data.landmarks}</p></div>
        </>
      ) : null}
      {wings.map((wing) => (
        <section key={wing} className="stack">
          {wing ? <h2>{wing}</h2> : null}
          <ol className="route">
            {data.stops.filter((stop) => stop.wing === wing).map((stop) => (
              <li key={stop.code}>
                <Link to={`/play/${stop.item_id}`}>
                  <span className="room">{stop.spot}</span>
                  <strong>{stop.title}</strong>
                  <small>{stop.hook}</small>
                  <small className={stop.has_audio ? "lime" : ""}>{stop.has_video ? "Song and video" : stop.has_audio ? "Audio ready" : "Notes only"}</small>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </Stage>
  )
}
