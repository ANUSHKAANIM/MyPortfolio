"use client"

import { useState, useRef, useEffect } from "react"
import axios from "axios"
import { motion } from "framer-motion"
import ReactMarkdown from "react-markdown"

type Message = {
  role: "user" | "assistant"
  content: string
}

export default function AIChat() {

  const [input,setInput]=useState("")
  const [messages,setMessages]=useState<Message[]>([])
  const [loading,setLoading]=useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
    }, [messages])

async function sendMessage(){

  if(!input.trim()) return

  const userMessage:Message={
    role:"user",
    content:input
  }

  setMessages(prev=>[...prev,userMessage])
  setInput("")
  setLoading(true)

  try{

    console.log("Sending:", input)

    const res=await axios.post("/api/agent",{
      message:input
    })

    console.log("API response:", res.data)

    const botMessage:Message={
      role:"assistant",
      content:res.data.reply
    }

    setMessages(prev=>[...prev,botMessage])

  }catch(err){

    console.error("Chat error:", err)

    setMessages(prev=>[
      ...prev,
      {role:"assistant",content:"AI service unavailable"}
    ])

  }

  setLoading(false)
}

  function handleKey(e:React.KeyboardEvent<HTMLTextAreaElement>){

    if(e.key==="Enter" && !e.shiftKey){
      e.preventDefault()
      sendMessage()
    }

  }

  return(

<section className="mt-40 px-6">

<h2 className="text-3xl font-semibold mb-10 gradient-text text-center">
AI Portfolio Assistant
</h2>

<div className="glass max-w-3xl mx-auto p-6 flex flex-col h-[500px]">

<div className="flex-1 overflow-y-auto space-y-5 pr-2">

{messages.map((m,i)=>(

<motion.div
key={i}
initial={{opacity:0,y:10}}
animate={{opacity:1,y:0}}
className={`flex ${
m.role==="user" ? "justify-end":"justify-start"
}`}
>

<div
className={`max-w-[75%] px-4 py-3 rounded-xl text-sm leading-relaxed ${
m.role==="user"
? "bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-lg"
: "bg-white/5 text-gray-200 border border-white/10 prose prose-invert max-w-none prose prose-invert max-w-none"
}`}
>
<ReactMarkdown>{m.content}</ReactMarkdown>
</div>

</motion.div>

))}

{loading && (
<div className="text-sm text-gray-400 animate-pulse">
AI is thinking...
</div>
)}

<div ref={bottomRef}></div>

</div>

<div className="flex items-center gap-3 mt-4">

<textarea
value={input}
onChange={(e)=>setInput(e.target.value)}
onKeyDown={handleKey}
placeholder="Ask about Anushka's projects..."
rows={1}
className="flex-1 resize-none bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
/>

<button
onClick={sendMessage}
className="px-5 py-3 rounded-xl text-sm font-medium bg-gradient-to-r from-sky-500 to-indigo-500 hover:scale-105 transition-transform shadow-lg"
>

Send

</button>

</div>

</div>

</section>

)

}