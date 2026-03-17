import { Link } from "react-router-dom";
import { MessageCircle, BarChart3, Flame, Target, Megaphone } from "lucide-react";
import { useStats } from "@/hooks/use-stats";
import { POLL_QUESTIONS } from "@/lib/teams";

const BarChart = ({ title, emoji, entries }: { title: string; emoji: string; entries: { label: string; value: number }[] }) => {
  const sorted = [...entries].filter((e) => e.value > 0).sort((a, b) => b.value - a.value).slice(0, 5);
  const max = sorted[0]?.value || 1;
  if (sorted.length === 0) return null;

  return (
    <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
      <h3 className="mb-3 font-display text-sm font-bold text-foreground">
        {emoji} {title}
      </h3>
      <div className="space-y-2">
        {sorted.map((entry) => (
          <div key={entry.label} className="flex items-center gap-3">
            <span className="w-28 shrink-0 truncate text-xs text-muted-foreground">{entry.label}</span>
            <div className="flex-1">
              <div className="h-5 overflow-hidden rounded bg-muted/40">
                <div
                  className="h-full rounded bg-accent transition-all"
                  style={{ width: `${(entry.value / max) * 100}%` }}
                />
              </div>
            </div>
            <span className="w-8 text-right font-display text-xs font-bold text-foreground">{entry.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const Index = () => {
  const { data, loading } = useStats();

  const charts: { title: string; emoji: string; entries: { label: string; value: number }[] }[] = [];

  if (data) {
    // Poll charts
    for (const q of POLL_QUESTIONS) {
      const votes = data.pollVotes[q] || {};
      const entries = Object.entries(votes).map(([label, value]) => ({ label, value }));
      charts.push({ title: q.replace(/\s*[^\w\s]*$/u, "").replace(/\?$/, ""), emoji: q.slice(-2), entries });
    }

    // Sutrekoppen
    charts.push({
      title: "Sutrekoppen",
      emoji: "😭",
      entries: Object.entries(data.cryVotes).map(([label, value]) => ({ label, value })),
    });

    // Rett-i-nettet
    charts.push({
      title: "Rett-i-nettet",
      emoji: "🎯",
      entries: Object.entries(data.intoNet).map(([label, value]) => ({ label, value })),
    });

    // Setter-dump
    charts.push({
      title: "Setter-dump",
      emoji: "🏐",
      entries: Object.entries(data.setterDumps).map(([label, value]) => ({ label, value })),
    });
  }

  return (
    <div className="container py-10 pb-24">
      {/* Hero */}
      <div className="mb-10 text-center animate-fade-in">
        <h1 className="font-display text-5xl font-bold tracking-tight text-foreground md:text-7xl">
          Holy <span className="text-accent">Gossip</span>
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Sagavoll Volleyballtreff · Alt som skjer utenfor banen 🔥
        </p>
      </div>

      {/* Bar Charts */}
      {!loading && (
        <div className="max-w-xl mx-auto">
          <h2 className="mb-4 font-display text-lg font-bold text-foreground flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-accent" /> Leaderboards
          </h2>
          <div className="space-y-4">
            {charts.map((chart) => (
              <BarChart key={chart.title} {...chart} />
            ))}
          </div>
        </div>
      )}

      {/* Tagline */}
      <div className="mt-12 flex items-center justify-center gap-2 text-muted-foreground">
        <Flame className="h-4 w-4 text-accent" />
        <p className="text-xs">Hva skjer egentlig på Sagavoll?</p>
        <Flame className="h-4 w-4 text-accent" />
      </div>
    </div>
  );
};

export default Index;
