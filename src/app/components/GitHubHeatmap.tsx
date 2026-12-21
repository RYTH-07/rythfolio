import { useEffect, useState } from "react";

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
