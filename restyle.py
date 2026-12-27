"""Restyle the remaining sections by swapping old colour classes for the new tokens.
Usage (repo root, branch restyle/badge):  python restyle.py 5   then 6, then 7. Commit between steps."""
import re, subprocess, sys
from pathlib import Path

STEPS = {
    "5": ["SkillsGlobe", "Achievements", "Certifications", "LearningJourney", "CurrentlyLearning"],
    "6": ["Contact", "Guestbook", "Footer"],
    "7": ["Navigation", "MobileBottomNav", "ScrollToTop", "ProgressBar"],
}
if len(sys.argv) != 2 or sys.argv[1] not in STEPS:
    sys.exit("Usage: python restyle.py 5|6|7")
if subprocess.run(["git","branch","--show-current"],capture_output=True,text=True).stdout.strip() != "restyle/badge":
    sys.exit("Stop: switch to restyle/badge")
step = sys.argv[1]
ACC = "text-strap dark:text-[#7FA2E8]"
PAIRS = [
    ("bg-white/95 dark:bg-gray-950/95", "bg-background/95"),
    ("bg-white dark:bg-gray-950", "bg-background"), ("bg-white dark:bg-gray-900", "bg-background"),
    ("bg-gray-50 dark:bg-gray-900", "bg-foreground/[0.03]"), ("bg-gray-100 dark:bg-gray-800", "bg-foreground/5"),
    ("text-gray-900 dark:text-white", "text-foreground"), ("text-gray-700 dark:text-gray-300", "text-foreground/80"),
    ("text-blue-600 dark:text-blue-400", ACC), ("text-blue-700 dark:text-blue-300", ACC),
    ("hover:text-blue-600 dark:hover:text-blue-400", "hover:text-strap dark:hover:text-[#7FA2E8]"),
    ("hover:text-gray-900 dark:hover:text-white", "hover:text-foreground"),
    ("hover:text-gray-700 dark:hover:text-gray-200", "hover:text-foreground"),
    ("hover:bg-gray-100 dark:hover:bg-gray-800", "hover:bg-foreground/10"),
    ("bg-blue-50 dark:bg-blue-950", "bg-strap/10"), ("bg-green-50 dark:bg-green-950", "bg-live/10"),
]
REGEX = [
    (r"bg-gradient-to-\w+ from-\S+ (?:via-\S+ )?to-\S+", "bg-strap"),
    (r"from-[a-z]+-\d+(?:/\d+)? (?:via-\S+ )?to-[a-z]+-\d+(?:/\d+)?", "from-strap to-[#7FA2E8]"),
    (r"(?<![\w:-])text-gray-(?:400|500|600)\b", "text-muted-foreground"),
    (r"(?<![\w:-])text-gray-(?:700|800)\b", "text-foreground/80"),
    (r"(?<![\w:-])text-gray-900\b", "text-foreground"),
    (r"(?<![\w:/-])bg-white\b(?!/)", "bg-background"),
    (r"(?<![\w:-])bg-gray-50\b", "bg-foreground/[0.03]"),
    (r"(?<![\w:-])bg-gray-(?:100|200|300)\b", "bg-foreground/10"),
    (r"(?<![\w:-])border-gray-\d+\b", "border-foreground/15"),
    (r"(?<![\w:-])text-blue-(?:100|200|300)\b", "text-white/80"),
    (r"Available from 2026", "Open to internships"),
    (r"(?<![\w:-])text-blue-\d+\b", ACC),
    (r"(?<![\w:-])bg-blue-(?:500|600)\b", "bg-strap"), (r"hover:bg-blue-\d+\b", "hover:opacity-90"),
    (r"(?<![\w:-])bg-blue-50\b", "bg-strap/10"), (r"(?<![\w:-])bg-blue-\d+/\d+", "bg-strap/20"),
    (r"focus:(ring|border)-blue-\d+", r"focus:\1-strap"), (r"hover:(text|border)-blue-\d+", r"hover:\1-strap"),
    (r"shadow-blue-\d+/\d+", ""), (r"text-(?:purple|cyan|orange)-\d+\b", "text-muted-foreground"),
    (r"(?<![\w:-])text-gray-300\b", "text-muted-foreground"), (r"hover:text-gray-\d+", "hover:text-foreground"),
    (r"(?<![\w:-])bg-(?:purple|green|orange|pink|cyan|red|yellow)-(?:50|100|950)\b", "bg-foreground/5"),
    (r"(?<![\w:-])text-(?:purple|pink|red|yellow)-\d+\b", "text-muted-foreground"),
    (r"\"bg-purple-500\", \"bg-green-500\", \"bg-orange-500\", \"bg-pink-500\", \"bg-cyan-500\", \"bg-red-500\", \"bg-yellow-500\"", "\"bg-foreground\", \"bg-live\", \"bg-muted-foreground\""),
    (r" dark:[\w:-]*-(?:gray|slate|zinc|blue)-\d+(?:/\d+)?", ""),
]
def restyle(t):
    for a, b in PAIRS: t = t.replace(a, b)
    for a, b in REGEX: t = re.sub(a, b, t)
    return t

C = Path("src/app/components")
for name in STEPS[step]:
    p = C / f"{name}.tsx"
    old = p.read_text(encoding="utf-8", errors="surrogateescape")
    p.write_text(restyle(old), encoding="utf-8", errors="surrogateescape")
    print("restyled", name)

app = Path("src/app/App.tsx"); t = app.read_text(encoding="utf-8", errors="surrogateescape")
if step == "5" and "<Projects />\n        <SkillsGlobe />" not in t:
    t = t.replace("        <SkillsGlobe />\n", "").replace("<Projects />\n", "<Projects />\n        <SkillsGlobe />\n")
    app.write_text(t, encoding="utf-8", errors="surrogateescape"); print("moved SkillsGlobe below Projects")
if step == "7" and "MotionConfig" not in t:
    t = 'import { MotionConfig } from "motion/react";\n' + t
    t = t.replace('<div className="min-h-screen', '<MotionConfig reducedMotion="user">\n    <div className="min-h-screen', 1)
    t = t.replace("    </div>\n  );\n}", "    </div>\n    </MotionConfig>\n  );\n}")
    app.write_text(t, encoding="utf-8", errors="surrogateescape"); print("all fade-ins now respect reduced motion")
print("Done. npm run dev")
