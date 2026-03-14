import { useState } from "react";
import { Lock, Unlock, ChevronDown, ChevronUp } from "lucide-react";

interface Game {
  team1: string;
  team2: string;
  time: string;
  court: string;
  score1: number | null;
  score2: number | null;
}

interface Group {
  name: string;
  teams: string[];
  games: Game[];
}

const initialGroups: Group[] = [
  {
    name: "Gruppe A",
    teams: ["Sagavoll", "Ringerike FHS", "Voss FHS"],
    games: [
      { team1: "Sagavoll", team2: "Ringerike FHS", time: "10:00", court: "Bane 1", score1: null, score2: null },
      { team1: "Ringerike FHS", team2: "Voss FHS", time: "11:30", court: "Bane 1", score1: null, score2: null },
      { team1: "Voss FHS", team2: "Sagavoll", time: "13:00", court: "Bane 1", score1: null, score2: null },
    ],
  },
  {
    name: "Gruppe B",
    teams: ["Elverum FHS", "Nordfjordeid FHS", "Toneheim FHS"],
    games: [
      { team1: "Elverum FHS", team2: "Nordfjordeid FHS", time: "10:00", court: "Bane 2", score1: null, score2: null },
      { team1: "Nordfjordeid FHS", team2: "Toneheim FHS", time: "11:30", court: "Bane 2", score1: null, score2: null },
      { team1: "Toneheim FHS", team2: "Elverum FHS", time: "13:00", court: "Bane 2", score1: null, score2: null },
    ],
  },
  {
    name: "Gruppe C",
    teams: ["Sund FHS", "Rødde FHS", "Solborg FHS"],
    games: [
      { team1: "Sund FHS", team2: "Rødde FHS", time: "10:00", court: "Bane 3", score1: null, score2: null },
      { team1: "Rødde FHS", team2: "Solborg FHS", time: "11:30", court: "Bane 3", score1: null, score2: null },
      { team1: "Solborg FHS", team2: "Sund FHS", time: "13:00", court: "Bane 3", score1: null, score2: null },
    ],
  },
  {
    name: "Gruppe D",
    teams: ["Bø FHS", "Evje FHS", "Lundheim FHS"],
    games: [
      { team1: "Bø FHS", team2: "Evje FHS", time: "10:00", court: "Bane 4", score1: null, score2: null },
      { team1: "Evje FHS", team2: "Lundheim FHS", time: "11:30", court: "Bane 4", score1: null, score2: null },
      { team1: "Lundheim FHS", team2: "Bø FHS", time: "13:00", court: "Bane 4", score1: null, score2: null },
    ],
  },
];

const ADMIN_CODE = "david";

function calcStandings(group: Group) {
  const map: Record<string, { w: number; l: number; setsFor: number; setsAgainst: number; points: number }> = {};
  group.teams.forEach((t) => (map[t] = { w: 0, l: 0, setsFor: 0, setsAgainst: 0, points: 0 }));

  group.games.forEach((g) => {
    if (g.score1 !== null && g.score2 !== null) {
      map[g.team1].setsFor += g.score1;
      map[g.team1].setsAgainst += g.score2;
      map[g.team2].setsFor += g.score2;
      map[g.team2].setsAgainst += g.score1;
      if (g.score1 > g.score2) {
        map[g.team1].w++;
        map[g.team1].points += 3;
        map[g.team2].l++;
      } else if (g.score2 > g.score1) {
        map[g.team2].w++;
        map[g.team2].points += 3;
        map[g.team1].l++;
      } else {
        map[g.team1].points += 1;
        map[g.team2].points += 1;
      }
    }
  });

  return Object.entries(map)
    .map(([team, s]) => ({ team, ...s }))
    .sort((a, b) => b.points - a.points || (b.setsFor - b.setsAgainst) - (a.setsFor - a.setsAgainst));
}

const Schedule = () => {
  const [groups, setGroups] = useState<Group[]>(initialGroups);
  const [unlocked, setUnlocked] = useState(false);
  const [codeInput, setCodeInput] = useState("");
  const [codeError, setCodeError] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState<number | null>(0);

  const handleUnlock = () => {
    if (codeInput.trim().toLowerCase() === ADMIN_CODE) {
      setUnlocked(true);
      setCodeError(false);
    } else {
      setCodeError(true);
    }
  };

  const updateScore = (gi: number, mi: number, field: "score1" | "score2", val: string) => {
    const num = val === "" ? null : Math.max(0, Math.min(99, parseInt(val) || 0));
    setGroups((prev) =>
      prev.map((g, i) =>
        i === gi
          ? { ...g, games: g.games.map((m, j) => (j === mi ? { ...m, [field]: num } : m)) }
          : g
      )
    );
  };

  return (
    <div className="container py-8 pb-24">
      <h1 className="mb-2 font-display text-3xl font-black text-foreground">Kampoppsett</h1>
      <p className="mb-6 text-sm text-muted-foreground">Lørdag 14. mars – Gruppespill</p>

      {/* Admin unlock */}
      {!unlocked ? (
        <div className="mb-6 flex items-center gap-2">
          <Lock className="h-4 w-4 text-muted-foreground" />
          <input
            type="password"
            placeholder="Skriv kode for å legge inn resultat..."
            value={codeInput}
            onChange={(e) => {
              setCodeInput(e.target.value.slice(0, 20));
              setCodeError(false);
            }}
            onKeyDown={(e) => e.key === "Enter" && handleUnlock()}
            className="rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground w-64"
            maxLength={20}
          />
          <button
            onClick={handleUnlock}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Lås opp
          </button>
          {codeError && <span className="text-sm text-destructive">Feil kode</span>}
        </div>
      ) : (
        <div className="mb-6 flex items-center gap-2 text-sm text-accent font-medium">
          <Unlock className="h-4 w-4" />
          Admin-modus aktiv – du kan legge inn resultater
        </div>
      )}

      {/* Groups */}
      <div className="space-y-4">
        {groups.map((group, gi) => {
          const standings = calcStandings(group);
          const isExpanded = expandedGroup === gi;

          return (
            <div key={group.name} className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
              <button
                onClick={() => setExpandedGroup(isExpanded ? null : gi)}
                className="flex w-full items-center justify-between px-5 py-4 text-left transition-colors hover:bg-secondary/50"
              >
                <h2 className="font-display text-lg font-bold text-primary">{group.name}</h2>
                {isExpanded ? (
                  <ChevronUp className="h-5 w-5 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-muted-foreground" />
                )}
              </button>

              {isExpanded && (
                <div className="border-t border-border">
                  {/* Matches */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-border bg-secondary">
                          <th className="px-4 py-3 text-left font-display font-semibold text-foreground">Tid</th>
                          <th className="px-4 py-3 text-left font-display font-semibold text-foreground">Kamp</th>
                          <th className="hidden px-4 py-3 text-left font-display font-semibold text-foreground sm:table-cell">Bane</th>
                          <th className="px-4 py-3 text-center font-display font-semibold text-foreground">Resultat</th>
                        </tr>
                      </thead>
                      <tbody>
                        {group.games.map((game, mi) => (
                          <tr key={mi} className={`border-b border-border last:border-0 ${mi % 2 === 1 ? "bg-secondary/50" : ""}`}>
                            <td className="whitespace-nowrap px-4 py-3 font-medium text-foreground">{game.time}</td>
                            <td className="px-4 py-3 text-foreground">
                              <span className="font-semibold">{game.team1}</span>
                              <span className="mx-2 text-muted-foreground">vs</span>
                              <span className="font-semibold">{game.team2}</span>
                            </td>
                            <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell">{game.court}</td>
                            <td className="px-4 py-3">
                              {unlocked ? (
                                <div className="flex items-center justify-center gap-1">
                                  <input
                                    type="number"
                                    min={0}
                                    max={99}
                                    value={game.score1 ?? ""}
                                    onChange={(e) => updateScore(gi, mi, "score1", e.target.value)}
                                    className="w-12 rounded border border-input bg-background px-2 py-1 text-center text-sm text-foreground"
                                  />
                                  <span className="text-muted-foreground">–</span>
                                  <input
                                    type="number"
                                    min={0}
                                    max={99}
                                    value={game.score2 ?? ""}
                                    onChange={(e) => updateScore(gi, mi, "score2", e.target.value)}
                                    className="w-12 rounded border border-input bg-background px-2 py-1 text-center text-sm text-foreground"
                                  />
                                </div>
                              ) : (
                                <div className="text-center font-semibold text-foreground">
                                  {game.score1 !== null && game.score2 !== null
                                    ? `${game.score1} – ${game.score2}`
                                    : "–"}
                                </div>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Standings */}
                  <div className="border-t border-border bg-secondary/30 p-4">
                    <h3 className="mb-2 font-display text-sm font-bold uppercase tracking-wide text-muted-foreground">
                      Tabell
                    </h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="px-3 py-2 text-left font-display font-semibold text-foreground">#</th>
                            <th className="px-3 py-2 text-left font-display font-semibold text-foreground">Lag</th>
                            <th className="px-3 py-2 text-center font-display font-semibold text-foreground">S</th>
                            <th className="px-3 py-2 text-center font-display font-semibold text-foreground">T</th>
                            <th className="px-3 py-2 text-center font-display font-semibold text-foreground">Sett</th>
                            <th className="px-3 py-2 text-center font-display font-semibold text-foreground">P</th>
                          </tr>
                        </thead>
                        <tbody>
                          {standings.map((s, i) => (
                            <tr key={s.team} className={`border-b border-border last:border-0 ${i === 0 ? "bg-accent/10" : ""}`}>
                              <td className="px-3 py-2 font-bold text-foreground">{i + 1}</td>
                              <td className="px-3 py-2 font-semibold text-foreground">{s.team}</td>
                              <td className="px-3 py-2 text-center text-foreground">{s.w}</td>
                              <td className="px-3 py-2 text-center text-foreground">{s.l}</td>
                              <td className="px-3 py-2 text-center text-muted-foreground">{s.setsFor}–{s.setsAgainst}</td>
                              <td className="px-3 py-2 text-center font-bold text-primary">{s.points}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Schedule;
