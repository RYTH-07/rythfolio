"""Step 0: setup, colours, fonts, remove cursor/spotlight/loader.
Run from the repo root on branch restyle/badge:  python step0_setup.py
"""
import subprocess, sys
from pathlib import Path

branch = subprocess.run(["git", "branch", "--show-current"], capture_output=True, text=True).stdout.strip()
if branch != "restyle/badge" or not Path("src/app/App.tsx").exists():
    sys.exit("Stop: run this from the repo root, on branch restyle/badge.")

def read(p):
    with open(p, encoding="utf-8", errors="surrogateescape", newline="") as f:
        return f.read()

def write(p, text):
    with open(p, "w", encoding="utf-8", errors="surrogateescape", newline="") as f:
        f.write(text)
    print("wrote", p)

# 1. Config that shadcn needs
write("tsconfig.json", """{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noEmit": true,
    "skipLibCheck": true,
    "baseUrl": ".",
    "paths": { "@/*": ["./src/*"] }
  },
  "include": ["src"]
}
""")
write("components.json", """{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": false,
  "tsx": true,
  "tailwind": { "config": "", "css": "src/styles/theme.css", "baseColor": "neutral", "cssVariables": true },
  "aliases": {
    "components": "@/app/components",
    "ui": "@/app/components/ui",
    "utils": "@/app/components/ui/utils",
    "hooks": "@/app/hooks",
    "lib": "@/app/lib"
  },
  "registries": { "@react-bits": "https://reactbits.dev/r/{name}.json" }
}
""")

# 2. Fonts
write("src/styles/fonts.css", "@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Source+Sans+3:wght@300..700&display=swap');\n")
p = "src/styles/index.css"
write(p, "".join(l for l in read(p).splitlines(True) if "fonts.googleapis.com" not in l))

# 3. Colour and type tokens (appended, so they override the old values)
p = "src/styles/theme.css"
css = read(p)
if "campus-id tokens" not in css:
    write(p, css + """
/* campus-id tokens */
:root {
  --background: #F7F8FA;
  --foreground: #14213D;
  --primary: #A4123F;
  --primary-foreground: #FFFFFF;
  --muted-foreground: #5B667A;
  --ring: #A4123F;
  --live: #0F8A6C;
  font-family: 'Source Sans 3', system-ui, sans-serif;
}
.dark {
  --background: #101828;
  --foreground: #F7F8FA;
  --primary: #C8275A;
  --primary-foreground: #FFFFFF;
  --muted-foreground: #A3ADC2;
  --ring: #E0487A;
  --live: #34C7A0;
}
@theme inline {
  --font-display: 'Bricolage Grotesque', system-ui, sans-serif;
  --color-strap: var(--primary);
  --color-live: var(--live);
}
@layer base {
  h1, h2, h3 { font-family: var(--font-display); }
}
""")

# 4. Old inline Poppins references
for f in Path("src/app/components").glob("*.tsx"):
    t = read(f)
    new = t.replace('"Poppins, sans-serif"', '"var(--font-display)"')
    new = new.replace("px Poppins, sans-serif", "px 'Bricolage Grotesque', sans-serif")  # canvas cannot read CSS variables
    if new != t:
        write(f, new)

# 5. Remove the three global effects
gone = ["CursorSpotlight", "CustomCursor", "PageLoader"]
p = "src/app/App.tsx"
t = "".join(l for l in read(p).splitlines(True)
            if not any(f"import {n} " in l or f"<{n} />" in l for n in gone))
t = t.replace("bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100", "bg-background text-foreground")
write(p, t)
for n in gone:
    Path(f"src/app/components/{n}.tsx").unlink(missing_ok=True)
    print("removed", n)
# 6. Leftover from Figma Make: makes shadcn call pnpm, but this repo uses npm (package-lock.json)
Path("pnpm-workspace.yaml").unlink(missing_ok=True)
print("Done. Now run: npm run dev")
