export default function Navbar() {
  return (

<nav className="flex justify-between items-center px-10 py-6">

<h1 className="text-xl font-bold gradient-text">
Anushka Nim
</h1>

<div className="space-x-8 text-gray-300">

<a href="#about" className="hover:text-white">
About
</a>

<a href="#projects" className="hover:text-white">
Projects
</a>

<a
href="https://github.com/ANUSHKAANIM"
target="_blank"
className="hover:text-white"
>
Github
</a>

</div>

</nav>

  )
}