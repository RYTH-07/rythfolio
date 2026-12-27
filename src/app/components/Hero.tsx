import { motion } from "motion/react";
import { ArrowRight, Github, Linkedin, ExternalLink } from "lucide-react";
import { lazy, Suspense, useEffect, useState, useRef } from "react";
import VerifiedSeal from "./VerifiedSeal";

function CountUp({ value, label, suffix, decimal, delay, special }: { value: number; label: string; suffix: string; decimal?: boolean; delay: number; special?: boolean }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const duration = 1800;
        const steps = 60;
        const increment = value / steps;
        let current = 0;
        const timer = setInterval(() => {
          current += increment;
          if (current >= value) {
            setCount(value);
            setDone(true);
            clearInterval(timer);
          } else {
            setCount(decimal ? Math.round(current * 100) / 100 : Math.floor(current));
          }
        }, duration / steps);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, decimal]);

  if (special) {
    return (
      <div ref={ref} className="relative">
        <div className={`relative inline-block transition-all duration-500 ${done ? "scale-110" : "scale-100"}`}>
          <p className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-blue-500 bg-clip-text text-transparent"
            style={{
              filter: done ? "drop-shadow(0 0 8px rgba(139,92,246,0.6))" : "none",
              transition: "filter 0.5s ease",
            }}>
            {decimal ? count.toFixed(2) : count}{suffix}
          </p>
          {done && (
            <span className="absolute -top-1 -right-3 text-yellow-400 text-xs animate-bounce">✦</span>
          )}
        </div>
        <p className="text-xs text-blue-400 dark:text-blue-400 mt-0.5 font-medium">{label}</p>
      </div>
    );
  }

  return (
    <div ref={ref}>
      <p className="text-2xl font-semibold text-gray-900 dark:text-white">
        {decimal ? count.toFixed(2) : count}{suffix}
      </p>
      <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{label}</p>
    </div>
  );
}
import ErrorBoundary from "./ErrorBoundary";

const roles = ["Sophomore CSE Student", "ML Enthusiast", "NLP Explorer", "Problem Solver", "Open Source Builder"];
const badges = ["Python", "Java", "React", "DSA", "LLMs", "Git", "NLP", "Flask"];

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
    for (let i = 0; i < 55; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 2 + 1,
      });
    }

    let mouse = { x: -999, y: -999 };
    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    canvas.addEventListener("mousemove", onMouseMove);

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(96,165,250,0.6)";
        ctx.fill();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = "rgba(96,165,250," + (1 - dist / 120) * 0.5 + ")";
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
        const dx = particles[i].x - mouse.x;
        const dy = particles[i].y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = "rgba(139,92,246," + (1 - dist / 150) * 0.6 + ")";
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{ opacity: 0.35 }} />;
}


const Lanyard = lazy(() => import("@/app/components/Lanyard"));
const MEDIA = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
function useShow3D() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(MEDIA);
    const webgl = !!document.createElement("canvas").getContext("webgl2");
    const update = () => setShow(media.matches && webgl);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return show;
}

export default function Hero() {
  const show3D = useShow3D();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 40);
    } else {
      setDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex]);

  const photoCard = (<div className="relative">

            <div className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-2xl overflow-hidden border-4 border-white dark:border-gray-800 shadow-2xl">
              <img src="/Profile.jpeg" alt="C Rythan" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-3 -right-3 bg-white dark:bg-gray-900 rounded-xl px-3 py-2 shadow-lg border border-gray-100 dark:border-gray-800">
              <p className="text-xs font-semibold text-gray-900 dark:text-white">Open to Internships</p>
              <div className="flex items-center gap-1 mt-0.5">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                <p className="text-xs text-gray-400">Available 2026</p>
              </div>
            </div>
          </div>);

  return (
    <section id="hero" className="relative min-h-screen flex items-center bg-white dark:bg-gray-950 overflow-hidden">
      <ErrorBoundary fallback={null}>
        <ParticleCanvas />
      </ErrorBoundary>
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-transparent to-purple-50/30 dark:from-blue-950/20 dark:via-transparent dark:to-purple-950/20 pointer-events-none" />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-32 w-full">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="flex-1 max-w-2xl">
            <span className="inline-flex items-center gap-1 text-xs font-semibold tracking-widest uppercase text-blue-600 dark:text-blue-400 mb-6 h-5">
              {displayed}<span className="animate-pulse ml-0.5">|</span>
            </span>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }} className="text-4xl sm:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight" style={{ fontFamily: "Poppins, sans-serif" }}>
              <span className="block text-2xl sm:text-3xl font-medium text-gray-500 dark:text-gray-400 mb-2">Hi, I am</span>
              <span className="inline-flex items-center gap-3">
                C Rythan
                <VerifiedSeal />
              </span>
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="text-lg text-gray-500 dark:text-gray-400 mb-8 leading-relaxed max-w-lg">
              Sophomore @ Amrita School of Computing, Chennai. Passionate about LLMs, NLP, and building things that matter.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="flex flex-col sm:flex-row gap-3 mb-8">
              <button onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })} className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors text-sm font-medium shadow-lg shadow-blue-500/25">
                View Projects <ArrowRight className="w-4 h-4" />
              </button>
              <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })} className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors text-sm font-medium">
                Get In Touch
              </button>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }} className="flex flex-wrap items-center gap-4 mb-10">
              <a href="https://github.com/RYTH-07" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                <Github className="w-4 h-4" /> GitHub
              </a>
              <a href="https://codolio.com/profile/C%20RYTHAN" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                <ExternalLink className="w-4 h-4" /> Codolio
              </a>
              <a href="https://www.linkedin.com/in/ryth07" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }} className="flex flex-wrap gap-2">
              {badges.map((badge, i) => (
                <motion.span key={badge} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.7 + i * 0.05 }} className="text-xs px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-default">
                  {badge}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.2 }} className="flex-shrink-0 relative">
            {show3D ? (
              <div className="relative w-[28rem] h-[34rem] -my-16 -ml-10">
                <ErrorBoundary fallback={photoCard}><Suspense fallback={photoCard}>
                  <Lanyard frontImage="/badge-front.jpg" strapColor="#1E40AF" size={0.6} strapLength={0.45} breeze={0.35} />
                </Suspense></ErrorBoundary>
              </div>
            ) : photoCard}
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="mt-16 pt-8 border-t border-gray-100 dark:border-gray-800 flex flex-wrap gap-8">
          {[
            { value: 3, label: "Projects", suffix: "" },
            { value: 106, label: "Problems Solved", suffix: "+" },
            { value: 8.38, label: "CGPA", suffix: "", decimal: true, special: true },
            { value: 1, label: "Certification", suffix: "" },
          ].map((stat, i) => (
            <CountUp key={stat.label} {...stat} delay={0.9 + i * 0.1} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}