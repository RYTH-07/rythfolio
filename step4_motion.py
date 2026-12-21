"""Loader, smooth cursor, border beam, theme toggler, dock. Run from repo root after steps 1-3."""
import re, subprocess, sys
from pathlib import Path

C = Path("src/app/components")
def read(p): return Path(p).read_text(encoding="utf-8", errors="surrogateescape")
def write(p, t): Path(p).write_text(t, encoding="utf-8", errors="surrogateescape"); print("wrote", p)
def stop(m): sys.exit("Stop: " + m)

if subprocess.run(["git","branch","--show-current"],capture_output=True,text=True).stdout.strip() != "restyle/badge":
    stop("switch to restyle/badge")
imp = {}
for name in ["border-beam", "dock", "smooth-cursor", "animated-theme-toggler"]:
    found = list(Path("src").rglob(name + ".tsx"))
    if not found: stop(name + " is not installed (run the shadcn command)")
    imp[name] = "@/" + found[0].relative_to("src").with_suffix("").as_posix()
if "SpotlightCard" not in read(C/"Projects.tsx") or "CountUp" not in read(C/"CodeMatrix.tsx"):
    stop("run steps 2 and 3 first")

# loader back, from your original commit
loader = subprocess.run(["git","show","ea16744:src/app/components/PageLoader.tsx"],capture_output=True,check=True).stdout
(C/"PageLoader.tsx").write_bytes(loader.replace(b"Poppins, sans-serif", b"var(--font-display)"))

write(C/"DockNav.tsx", '''import { Home, Code2, FolderOpen, Trophy, Mail } from "lucide-react";
import { Dock, DockIcon } from "%s";

const items = [["hero","Home",Home],["code-matrix","Stats",Code2],["projects","Projects",FolderOpen],["achievements","Achievements",Trophy],["contact","Contact",Mail]] as const;

export default function DockNav() {
  return (
    <nav aria-label="Sections" className="hidden lg:block fixed bottom-3 inset-x-0 z-40">
      <Dock className="mt-0 bg-background/80 border-foreground/15">
        {items.map(([id, label, Icon]) => (
          <DockIcon key={id}>
            <button aria-label={label} title={label} className="size-full grid place-items-center"
              onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })}>
              <Icon className="size-5" />
            </button>
          </DockIcon>
        ))}
      </Dock>
    </nav>
  );
}
''' % imp["dock"])

p = C.parent/"App.tsx"; t = read(p)
if "DockNav" not in t:
    t = (f'import {{ SmoothCursor }} from "{imp["smooth-cursor"]}";\nimport PageLoader from "./components/PageLoader";\n'
         'import DockNav from "./components/DockNav";\n' + t)
    t = t.replace('import SideNav from "./components/SideNav";', "").replace("<SideNav />", "<DockNav />")
    t = t.replace("<ProgressBar />", '<PageLoader />\n      {fancyCursor && <SmoothCursor />}\n      <ProgressBar />')
    t = t.replace("export default function App() {", '''export default function App() {
  const fancyCursor = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches;''')
    write(p, t)

p = C/"Navigation.tsx"; t = read(p)
if "AnimatedThemeToggler" not in t:
    t, n = re.subn(r"<button\b(?:(?!</button>).)*?<Sun (?:(?!</button>).)*?</button>",
                   '<AnimatedThemeToggler className="p-2 text-muted-foreground hover:text-foreground [&_svg]:size-4" />', t, flags=re.S)
    if not n: stop("theme button not found in Navigation.tsx")
    write(p, f'import {{ AnimatedThemeToggler }} from "{imp["animated-theme-toggler"]}";\n' + t)

beam = '<BorderBeam size={90} duration={7} colorFrom="#3F63AD" colorTo="#7FA2E8" />'
p = C/"CodeMatrix.tsx"; t = read(p)
if "BorderBeam" not in t:
    t = t.replace('<div className={card}>', '<div className={card + " relative overflow-hidden"}>\n            ' + beam, 1)
    write(p, f'import {{ BorderBeam }} from "{imp["border-beam"]}";\n' + t)
p = C/"Projects.tsx"; t = read(p)
if "BorderBeam" not in t:
    t = t.replace('<h3 className="font-semibold mb-2">', '{project.title.startsWith("MAY") && ' + beam + '}\n              <h3 className="font-semibold mb-2">')
    write(p, f'import {{ BorderBeam }} from "{imp["border-beam"]}";\n' + t)

p = C/"Hero.tsx"
write(p, read(p).replace("intro={false}", "intro").replace("breeze={0}", "breeze={0.35}"))

p = "src/styles/theme.css"; t = read(p)
if "motion extras" not in t:
    write(p, t + """
/* motion extras */
::view-transition-old(root), ::view-transition-new(root) { animation: none; mix-blend-mode: normal; }
@media (pointer: fine) and (prefers-reduced-motion: no-preference) { a, button { cursor: none; } }
""")
print("Done. npm run dev")
