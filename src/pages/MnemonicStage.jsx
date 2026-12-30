import { Link } from "react-router-dom"

const SECTION = { place: "You are here", hook: "Memory hook", verse: "What it means", scene: "Picture the scene", explain: "In simple words" }

/** Index of the last entry that has started. -1 before the first one. */
export function indexAt(entries, time) {
  let found = -1
  entries.forEach((entry, index) => { if (Number(entry.t) <= time) found = index })
  return found
}

/** Which decode pairs belong to the word being spoken right now. */
function activePairs(mark, word, pairs) {
  if (mark?.section === "hook" && !mark.parts?.length) return pairs.flatMap((pair, index) => (pair.hook.includes(word) ? [index] : []))
  if (mark?.section !== "verse" && mark?.section !== "hook") return []
  return [...(mark.parts || [])].reverse().find((part) => part.from <= Math.max(0, word))?.pairs || []
}

export function MnemonicStage({ mnemonic, marks, lineIndex, time, hideText }) {
  const mark = marks[lineIndex]
  const timed = Boolean(mark?.words)
  const word = timed ? indexAt(mark.words, time) : -1
  const lit = activePairs(mark, word, mnemonic.pairs)
  const hookLine = marks.find((entry) => entry.section === "hook")?.line || mnemonic.hook
  const litHook = new Set(lit.flatMap((index) => mnemonic.pairs[index].hook))
  const cue = new Set(mnemonic.pairs.flatMap((pair) => pair.hook))
  const inHook = mark?.section === "hook" && mark.line === hookLine
  return (
    <div className="palace-stage">
      <p className="room">{mnemonic.palace} · {mnemonic.spot}</p>
      {hideText ? <p className="faint">Close your eyes and picture this spot.</p> : (
        <>
          <p className="hook-line">
            {hookLine.split(" ").map((token, index) => {
              const on = litHook.has(index) || (inHook && timed && index === word)
              return <span key={index} className={`${cue.has(index) ? "cue" : ""}${on ? " on" : ""}`}>{token} </span>
            })}
          </p>
          <div className="decoded" aria-live="off">
            {lit.map((index) => (
              <p key={index}><b>{mnemonic.pairs[index].cue}</b><span>{mnemonic.pairs[index].item}</span></p>
            ))}
          </div>
          <p className="now-line">
            <small>{SECTION[mark?.section] || SECTION.hook}</small>
            {timed
              ? mark.words.map((entry, index) => <span key={index} className={index === word ? "on" : index < word ? "said" : ""}>{entry.word} </span>)
              : mark?.line}
          </p>
        </>
      )}
    </div>
  )
}

export function WalkNav({ mnemonic }) {
  return (
    <div className="walk-nav">
      {mnemonic.previous ? <Link to={`/play/${mnemonic.previous.item_id}`} replace>← {mnemonic.previous.title}</Link> : <span />}
      <Link to={`/palaces/${mnemonic.palace_slug}`}>Stop {mnemonic.stop} of {mnemonic.stops}</Link>
      {mnemonic.next ? <Link to={`/play/${mnemonic.next.item_id}`} replace>{mnemonic.next.title} →</Link> : <span />}
    </div>
  )
}

export function MnemonicNotes({ mnemonic }) {
  const notes = [
    ["What to remember", mnemonic.remember],
    ["The scene", mnemonic.scene],
    ["Palace walk", mnemonic.walk],
    ["Understand it", mnemonic.understand],
    ["In simple words", mnemonic.explain],
    ["Find your gaps", mnemonic.gaps],
    ["Check this first", mnemonic.builds_on],
    ["Real-world example", mnemonic.example],
  ]
  return (
    <>
      <div className="chips">
        <span className="pill">{mnemonic.priority}</span>
        <span className="pill">{mnemonic.hook_type}</span>
      </div>
      <h2>Decode key</h2>
      <dl className="decode">
        {mnemonic.pairs.map((pair) => <div key={`${pair.cue}-${pair.item}`}><dt>{pair.cue}</dt><dd>{pair.item}</dd></div>)}
      </dl>
      {notes.filter(([, text]) => text).map(([title, text]) => (
        <section key={title} className="stack"><h2>{title}</h2><p className="notes">{text}</p></section>
      ))}
      <p className="faint">{mnemonic.priority_basis} {mnemonic.reference}</p>
    </>
  )
}
