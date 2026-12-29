"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { SiReact, SiNextdotjs, SiPython, SiPytorch, SiMongodb, SiTypescript, SiNodedotjs } from "react-icons/si";
import { JSX } from "react";

type Project = {
  title: string;
  desc: string;
  tech: JSX.Element[];
  gradient: string;
};

export default function Projects() {
  const projects: Project[] = [
    {
      title: "Dynamic Cyclone Evacuation Route Optimizer",
      desc: "Undergraduate research project at IIT Kanpur on rolling-horizon planning under uncertain rewards. A hybrid solver (MILP, pointer network, greedy) by zone size; re-planning collects 78-89% more reward and evacuates about 2x as many.",
      gradient: "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500",
      tech: [<SiPython key="python" />, <SiPytorch key="pytorch" />, <SiTypescript key="ts" />],
    },
    {
      title: "SevaSetu: Domestic Workforce Platform",
      desc: "Self-initiated platform with three portals (household, helper, admin), a configurable salary engine with frozen contract snapshots, and rule-based job matching. Payments and identity checks are mocked in this MVP.",
      gradient: "bg-gradient-to-r from-green-400 via-teal-500 to-cyan-500",
      tech: [<SiNextdotjs key="next" />, <SiReact key="react" />, <SiTypescript key="ts2" />],
    },
    {
      title: "American Express Default Prediction",
      desc: "Team course project on a 5.5M-row credit-card dataset. Six models compared; tuned XGBoost reached 87.88% accuracy and 0.938 AUC, and my neural network reached 87.06% and 0.936 AUC.",
      gradient: "bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500",
      tech: [<SiPython key="python3" />],
    },
    {
      title: "NEXA: Ticketing & Event Management",
      desc: "Full-stack event ticketing with Razorpay test-mode payments, OTP sign-in, QR ticket check-in, and waitlist and capacity management to prevent overbooking.",
      gradient: "bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-600",
      tech: [<SiNextdotjs key="next2" />, <SiNodedotjs key="node" />, <SiMongodb key="mongo" />],
    },
  ];

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);
  const rippleCount = useRef(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 15;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 15;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => setMousePos({ x: 0, y: 0 });

  const handleClick = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
    rippleCount.current += 1;
    setRipples((prev) => [
      ...prev,
      { x: e.clientX - rect.left, y: e.clientY - rect.top, id: rippleCount.current },
    ]);
  };

  const ParticleCanvas = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [particles, setParticles] = useState<
      { x: number; y: number; radius: number; vx: number; vy: number; alpha: number }[]
    >([]);

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // init particles
      const arr = Array.from({ length: 30 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 4 + 2,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        alpha: Math.random() * 0.5 + 0.3,
      }));
      setParticles(arr);

      const animate = () => {
        if (!ctx || !canvas) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        arr.forEach((p) => {
          // move away from center cursor
          const dx = p.x - canvas.width / 2;
          const dy = p.y - canvas.height / 2;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const force = Math.min(20 / dist, 1);

          p.x += p.vx + force * (dx / dist);
          p.y += p.vy + force * (dy / dist);

          if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
          if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${p.alpha})`;
          ctx.fill();
        });

        requestAnimationFrame(animate);
      };
      animate();
    }, []);

    return <canvas ref={canvasRef} width={300} height={200} className="absolute inset-0 pointer-events-none rounded-3xl" />;
  };

  return (
    <section id="projects" className="mt-40 px-6">
      <h2 className="text-4xl mb-12 gradient-text text-center font-bold">Projects</h2>

      <div className="grid md:grid-cols-3 gap-10">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            className={`relative rounded-3xl shadow-2xl cursor-pointer overflow-hidden p-6 ${p.gradient}`}
            style={{ transform: `rotateY(${mousePos.x}deg) rotateX(${-mousePos.y}deg)` }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={handleClick}
            whileHover={{ scale: 1.08 }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2, type: "spring", stiffness: 120 }}
          >
            {/* Particle Canvas */}
            <ParticleCanvas />

            {/* Ripple Effects */}
            {ripples.map((r) => (
              <span
                key={r.id}
                style={{ left: r.x, top: r.y }}
                className="absolute w-6 h-6 bg-white/30 rounded-full animate-ripple pointer-events-none"
              />
            ))}

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/25 rounded-3xl pointer-events-none"></div>

            {/* Content */}
            <div className="relative z-10 text-white">
              <h3 className="text-xl font-bold mb-2">{p.title}</h3>
              <p className="text-gray-200 mb-4">{p.desc}</p>
              <div className="flex space-x-2 text-xl">{p.tech.map((icon) => icon)}</div>
            </div>

            {/* Flip card effect on hover */}
            <motion.div
              className="absolute inset-0 bg-black/40 rounded-3xl backface-hidden"
              initial={{ rotateY: 180 }}
              whileHover={{ rotateY: 0 }}
              transition={{ duration: 0.6 }}
            />
          </motion.div>
        ))}
      </div>

      <style jsx>{`
        @keyframes ripple {
          0% {
            transform: scale(0);
            opacity: 0.7;
          }
          100% {
            transform: scale(4);
            opacity: 0;
          }
        }
        .animate-ripple {
          animation: ripple 0.6s ease-out forwards;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
      `}</style>
    </section>
  );
}