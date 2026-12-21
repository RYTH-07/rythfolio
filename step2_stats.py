"""Step 2: Code Matrix and GitHub heatmap. Run from the repo root on branch restyle/badge."""
import subprocess, sys
from pathlib import Path

branch = subprocess.run(["git", "branch", "--show-current"], capture_output=True, text=True).stdout.strip()
found = list(Path("src").rglob("CountUp.tsx"))
if branch != "restyle/badge" or not found:
    sys.exit("Stop: need branch restyle/badge and CountUp.tsx installed (run the shadcn command first).")
target = "@/" + found[0].relative_to("src").with_suffix("").as_posix()
FILES = {}

FILES['CodeMatrix.tsx'] = r'''import { useEffect, useState } from "react";
import CountUp from "__COUNTUP__";

const GFG = 8;
const HACKERRANK = 13;
const KNOWN_TOTAL = 106; // shown only if the live LeetCode APIs fail
const card = "rounded-xl border border-foreground/15 p-6";
const link = card + " flex items-center justify-between hover:border-strap";

const platforms = [
  { name: "GeeksforGeeks", handle: "@C RYTHAN", href: "https://www.geeksforgeeks.org/profile/rythcomra12?tab=activity" },
  { name: "HackerRank", handle: "@rythcomputes", href: "https://www.hackerrank.com/profile/rythcomputes" },
  { name: "Codolio", handle: "@C RYTHAN", href: "https://codolio.com/profile/C%20RYTHAN" },
];

const apis = [
  { url: "https://leetcode-stats-api.herokuapp.com/RYTH-07", field: "totalSolved" },
  { url: "https://alfa-leetcode-api.onrender.com/RYTH-07/solved", field: "solvedProblem" },
];

export default function CodeMatrix() {
  // undefined = still loading, null = both APIs failed
  const [leet, setLeet] = useState<number | null | undefined>(undefined);

  useEffect(() => {
    (async () => {
      for (const api of apis) {
        try {
          const res = await fetch(api.url, { signal: AbortSignal.timeout(5000) });
          const count = (await res.json())[api.field];
          if (count > 0) return setLeet(count);
        } catch {
          // try the next API
        }
      }
      setLeet(null);
    })();
  }, []);

  const total = leet ? leet + GFG + HACKERRANK : leet === null ? KNOWN_TOTAL : undefined;
  const rows = [
    ["LeetCode", leet ?? (leet === null ? "see profile" : "loading")],
    ["GeeksforGeeks", GFG],
    ["HackerRank", HACKERRANK],
  ];

  return (
    <section id="code-matrix" className="py-20 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl font-bold mb-10">Code Matrix</h2>
        <div className="grid sm:grid-cols-2 gap-5">
          <div className={card}>
            <h3 className="text-muted-foreground text-sm">Problems solved</h3>
            <p className="text-7xl font-bold text-strap dark:text-foreground my-4">
              {total === undefined ? "…" : <CountUp to={total} duration={1.5} />}
            </p>
            <dl className="space-y-2 text-sm">
              {rows.map(([name, value]) => (
                <div key={name} className="flex justify-between">
                  <dt>{name}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <a href="https://leetcode.com/u/RYTH-07" target="_blank" rel="noopener noreferrer" className={card + " block hover:border-strap"}>
            <img src="https://leetcard.jacoblin.cool/RYTH-07?theme=dark&ext=contest" alt="LeetCode statistics for RYTH-07" className="w-full rounded-lg" />
          </a>
        </div>
        <div className="grid sm:grid-cols-3 gap-5 mt-5">
          {platforms.map((p) => (
            <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" className={link}>
              <span>
                <span className="block font-semibold">{p.name}</span>
                <span className="block text-xs text-muted-foreground">{p.handle}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
'''

FILES['GitHubHeatmap.tsx'] = r'''import { useEffect, useState } from "react";

const USERNAME = "RYTH-07";
type Day = { date: string; count: number };

const shades = ["bg-foreground/10", "bg-strap/30", "bg-strap/55", "bg-strap/80", "bg-strap"];
const shade = (n: number) => shades[n === 0 ? 0 : n < 3 ? 1 : n < 6 ? 2 : n < 10 ? 3 : 4];
const monthOf = (d: Day) => new Date(d.date).toLocaleString("en", { month: "short", timeZone: "UTC" });

export default function GitHubHeatmap() {
  const [days, setDays] = useState<Day[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    // y=last is the past 12 months, so there is no year to update every January
    fetch(`https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`)
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => setDays(data.contributions))
      .catch(() => setFailed(true));
  }, []);

  // Pad the first week so every row is the same weekday
  const cells: (Day | null)[] = days?.length ? [...Array(new Date(days[0].date).getUTCDay()).fill(null), ...days] : [];
  const weeks = Array.from({ length: Math.ceil(cells.length / 7) }, (_, i) => cells.slice(i * 7, i * 7 + 7));
  const total = days?.reduce((sum, d) => sum + d.count, 0);

  return (
    <section id="github-heatmap" className="py-20 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl font-bold mb-3">GitHub contributions</h2>
        <p className="text-muted-foreground mb-8">
          {failed ? "GitHub data didn’t load. Reload the page or open the profile." : days ? `${total} in the last 12 months` : "Loading…"}
        </p>
        <div className="rounded-xl border border-foreground/15 p-6 overflow-x-auto">
          <div className="flex gap-1 w-max mx-auto pt-5">
            {weeks.map((week, w) => {
              const first = week.find((d) => d !== null);
              const previous = weeks[w - 1]?.find((d) => d !== null);
              return (
                <div key={w} className="relative flex flex-col gap-1">
                  {first && previous && monthOf(first) !== monthOf(previous) && (
                    <span className="absolute -top-5 text-xs text-muted-foreground">{monthOf(first)}</span>
                  )}
                  {week.map((d, i) => (
                    <div key={i} title={d ? `${d.count} on ${d.date}` : undefined} className={`w-3 h-3 rounded-sm ${d ? shade(d.count) : ""}`} />
                  ))}
                </div>
              );
            })}
          </div>
        </div>
        <a href={`https://github.com/${USERNAME}`} target="_blank" rel="noopener noreferrer" className="inline-block mt-4 text-sm underline underline-offset-4">
          View on GitHub
        </a>
      </div>
    </section>
  );
}
'''

for name, text in FILES.items():
    Path("src/app/components", name).write_text(text.replace("__COUNTUP__", target), encoding="utf-8")
    print("wrote", name)
