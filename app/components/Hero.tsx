"use client"

import { motion } from "framer-motion"

export default function Hero() {

return(

<section className="text-center mt-32 px-6">

<motion.h1
initial={{opacity:0,y:40}}
animate={{opacity:1,y:0}}
transition={{duration:0.7}}
className="text-6xl font-bold">

Hi, I'm  
<span className="gradient-text"> Anushka Nim</span>

</motion.h1>

<p className="mt-6 text-xl text-gray-400">

Second Year Undergraduate  
BS Chemistry — IIT Kanpur

</p>

<p className="mt-8 max-w-2xl mx-auto text-gray-300">

I build intelligent systems combining  
software engineering, machine learning  
and data science.

Currently exploring scalable AI systems  
and impactful applications.

Open to **SDE, AI and ML opportunities**.

</p>

<motion.div
initial={{opacity:0}}
animate={{opacity:1}}
transition={{delay:1}}
className="mt-10">

<a
href="https://github.com/ANUSHKAANIM"
className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg">

View My Work

</a>

</motion.div>

</section>

)

}