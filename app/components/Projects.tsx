type Project = {
title:string
desc:string
}

export default function Projects(){

const projects:Project[]=[

{
title:"PulseSort",
desc:"Sorting algorithm visualizer with benchmarking"
},

{
title:"AI Data Analyzer",
desc:"Machine learning pipeline for financial data"
},

{
title:"AI Study Assistant",
desc:"LLM powered knowledge assistant"
}

]

return(

<section id="projects" className="mt-40 px-10">

<h2 className="text-3xl mb-10 gradient-text">
Projects
</h2>

<div className="grid md:grid-cols-3 gap-8">

{projects.map((p,i)=>(

<div
key={i}
className="glass p-6 hover:scale-105 transition">

<h3 className="text-xl font-semibold">
{p.title}
</h3>

<p className="text-gray-400 mt-3">
{p.desc}
</p>

</div>

))}

</div>

</section>

)

}