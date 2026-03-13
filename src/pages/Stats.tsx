import { useState } from "react";
import { Hand, Zap, Shield, Star, Target, Award } from "lucide-react";

interface StatEntry {
  category: string;
  icon: React.ElementType;
  player: string;
  team: string;
  value: string;
}

const initialStats: StatEntry[] = [
  { category: "Beste blokk", icon: Hand, player: "Ola Nordmann", team: "Sagavoll", value: "12 blocker" },
  { category: "Hardeste smash", icon: Zap, player: "Kari Hansen", team: "Ringerike FHS", value: "95 km/t" },
  { category: "Beste server", icon: Target, player: "Erik Johansen", team: "Voss FHS", value: "8 ess" },
  { category: "Beste forsvar", icon: Shield, player: "Lise Berg", team: "Elverum FHS", value: "24 redninger" },
  { category: "MVP", icon: Star, player: "Jonas Lie", team: "Sagavoll", value: "⭐" },
  { category: "Flest poeng", icon: Award, player: "Maria Olsen", team: "Toneheim FHS", value: "42 poeng" },
];

const Stats = () => {
  const [stats, setStats] = useState(initialStats);
  const [editing, setEditing] = useState<number | null>(null);
  const [form, setForm] = useState({ player: "", team: "", value: "" });

  const startEdit = (i: number) => {
    setEditing(i);
    setForm({ player: stats[i].player, team: stats[i].team, value: stats[i].value });
  };

  const saveEdit = () => {
    if (editing === null) return;
    setStats((prev) =>
      prev.map((s, i) => (i === editing ? { ...s, ...form } : s))
    );
    setEditing(null);
  };

  return (
    <div className="container py-8">
      <h1 className="mb-2 font-display text-3xl font-black text-foreground">Fun Stats 🏐</h1>
      <p className="mb-6 text-sm text-muted-foreground">Trykk på et kort for å oppdatere stats</p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          const isEditing = editing === i;

          return (
            <div
              key={stat.category}
              onClick={() => !isEditing && startEdit(i)}
              className={`group cursor-pointer rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5 ${
                isEditing ? "ring-2 ring-accent" : ""
              }`}
            >
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-sm font-bold text-muted-foreground uppercase tracking-wide">
                  {stat.category}
                </h3>
              </div>

              {isEditing ? (
                <div className="space-y-2" onClick={(e) => e.stopPropagation()}>
                  <input
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground"
                    placeholder="Spiller"
                    value={form.player}
                    onChange={(e) => setForm({ ...form, player: e.target.value })}
                  />
                  <input
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground"
                    placeholder="Lag"
                    value={form.team}
                    onChange={(e) => setForm({ ...form, team: e.target.value })}
                  />
                  <input
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground"
                    placeholder="Verdi"
                    value={form.value}
                    onChange={(e) => setForm({ ...form, value: e.target.value })}
                  />
                  <button
                    onClick={saveEdit}
                    className="w-full rounded-lg bg-accent py-2 text-sm font-bold text-accent-foreground transition-transform hover:scale-[1.02] active:scale-95"
                  >
                    Lagre
                  </button>
                </div>
              ) : (
                <>
                  <p className="font-display text-2xl font-black text-foreground">{stat.player}</p>
                  <p className="text-sm text-muted-foreground">{stat.team}</p>
                  <p className="mt-2 font-display text-lg font-bold text-accent">{stat.value}</p>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Stats;
