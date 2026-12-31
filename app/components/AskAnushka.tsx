"use client"

import { useState, type FormEvent } from "react"
import ReactMarkdown from "react-markdown"

const topics: Record<string, string> = {
  Research: "My research explores dynamic cyclone evacuation routing and rolling-horizon planning under uncertain rewards.",
  Skills: "Python, PyTorch, machine learning, optimization and full-stack web development.",
  Leadership: "I manage Outreach Cell and enjoy connecting students and alumni, hosting events and speaking with students.",
}

export default function AskAnushka() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState("")
  const [answer, setAnswer] = useState("Select a topic or ask a question.")
  const [loading, setLoading] = useState(false)

  async function ask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const message = input.trim()
    if (!message || loading) return
    setInput("")
    setLoading(true)
    try {
      const result = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      })
      if (!result.ok) throw new Error("Request failed")
      const data = await result.json()
      setAnswer(typeof data.reply === "string" ? data.reply : "No reply received.")
    } catch {
      setAnswer("The AI service is currently unavailable. You can still explore the topics above or contact me directly.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <button className="ask" id="ask" aria-expanded={open} aria-controls="chat" onClick={() => setOpen(!open)}>Ask Anushka</button>
      <aside className="chat" id="chat" hidden={!open} aria-label="Portfolio assistant">
        <h3>Curious about my work?</h3>
        <p>Explore a topic or ask about my portfolio.</p>
        {Object.entries(topics).map(([topic, reply]) => <button type="button" key={topic} disabled={loading} onClick={() => setAnswer(reply)}>{topic}</button>)}
        <div className="chat-answer" aria-live="polite"><ReactMarkdown>{loading ? "Thinking…" : answer}</ReactMarkdown></div>
        <form className="chat-form" onSubmit={ask}>
          <input aria-label="Ask a question" placeholder="Ask a question…" value={input} onChange={event => setInput(event.target.value)} maxLength={500} required />
          <button className="chat-send" type="submit" disabled={loading || !input.trim()}>Send</button>
        </form>
      </aside>
    </>
  )
}
