import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Projects from "./components/Projects"
import AIChat from "./components/AIChat"
import ScrollTopButton from "./components/ScrollTopButton"

export default function Home() {
  return (
    <main>

      <Navbar />

      <Hero />

      <About />

      <Projects />

      <AIChat />

      <ScrollTopButton />

    </main>
  )
}