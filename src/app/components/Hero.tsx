import { lazy, Suspense, useEffect, useState } from "react";
import ErrorBoundary from "./ErrorBoundary";

// Lazy: the 3D code (three.js) is downloaded only if the badge is rendered
const Lanyard = lazy(() => import("@/app/components/Lanyard"));

const BADGE = "/badge-front.jpg";
const QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

function useShow3D() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(QUERY);
    const hasWebGL = !!document.createElement("canvas").getContext("webgl2");
    const update = () => setShow(media.matches && hasWebGL);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return show;
}

const skills = ["Python", "Java", "React", "DSA", "LLMs", "NLP", "Flask", "Git"];
const stats = [
  ["8.38", "CGPA"],
  ["106", "Problems solved"],
  ["3", "Projects"],
  ["1", "Certification"],
];
const links = [
  ["GitHub", "https://github.com/RYTH-07"],
  ["LinkedIn", "https://www.linkedin.com/in/ryth07"],
  ["Codolio", "https://codolio.com/profile/C%20RYTHAN"],
];

const goTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export default function Hero() {
  const show3D = useShow3D();
  const still = (
    <img src={BADGE} alt="ID badge with a photo of C Rythan" width={1024} height={1440}
      className="w-64 h-auto mx-auto rounded-2xl shadow-xl" />
  );

  return (
    <section id="hero" className="relative min-h-screen flex items-center bg-background overflow-hidden">
      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 pt-24 pb-16 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-5xl sm:text-6xl font-bold leading-none mb-6">Hi, I’m C Rythan</h1>
          <p className="text-lg text-muted-foreground max-w-lg mb-8 leading-relaxed">
            Sophomore CSE student at Amrita School of Computing, Chennai. I work on LLMs, NLP and software that’s useful.
          </p>
          <div className="flex flex-wrap gap-3 mb-6">
            <button onClick={() => goTo("projects")} className="px-6 py-3 rounded-md bg-strap text-primary-foreground text-sm hover:opacity-90">View projects</button>
            <button onClick={() => goTo("contact")} className="px-6 py-3 rounded-md border border-foreground/25 text-sm hover:bg-foreground/5">Get in touch</button>
          </div>
          <p className="flex items-center gap-2 text-sm mb-6">
            <span className="size-2 rounded-full bg-live" /> Open to internships
          </p>
          <div className="flex gap-5 text-sm mb-8">
            {links.map(([name, href]) => (
              <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-strap">{name}</a>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mb-8">{skills.join(", ")}</p>
          <dl className="flex flex-wrap gap-8 border-t border-foreground/10 pt-6">
            {stats.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className="text-2xl font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:h-[44rem] lg:self-start lg:-mt-8 flex items-center justify-center">
          {show3D ? (
            <ErrorBoundary fallback={still}>
              <Suspense fallback={still}>
                <Lanyard frontImage={BADGE} strapColor="#1E3A6E" size={0.6} strapLength={0.45} breeze={0} intro={false} />
              </Suspense>
            </ErrorBoundary>
          ) : still}
        </div>
      </div>
    </section>
  );
}
