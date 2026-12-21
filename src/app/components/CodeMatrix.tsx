import { BorderBeam } from "@/app/components/ui/border-beam";
import { useEffect, useState } from "react";
import CountUp from "@/app/components/CountUp";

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
          <div className={card + " relative overflow-hidden"}>
            <BorderBeam size={90} duration={7} colorFrom="#3F63AD" colorTo="#7FA2E8" />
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
