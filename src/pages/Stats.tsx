import { useState } from "react";
import {
  Vote, Megaphone, Target, Trophy, ThumbsUp, Plus, Minus,
  ChevronDown, ChevronUp, Flame, Heart, Lock, Unlock,
} from "lucide-react";
import { TEAMS, POLL_QUESTIONS } from "@/lib/teams";
import { useStats } from "@/hooks/use-stats";

const SectionHeader = ({
  icon: Icon, title, subtitle, open, toggle,
}: {
  icon: React.ElementType; title: string; subtitle: string; open: boolean; toggle: () => void;
}) => (
  <button
    onClick={toggle}
    className="flex w-full items-center justify-between rounded-xl border border-border bg-card p-4 shadow-sm transition-all hover:shadow-md hover:border-primary/30"
  >
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
        <Icon className="h-5 w-5" />
      </div>
      <div className="text-left">
        <h2 className="font-display text-lg font-bold text-foreground">{title}</h2>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      </div>
    </div>
    {open ? <ChevronUp className="h-5 w-5 text-muted-foreground" /> : <ChevronDown className="h-5 w-5 text-muted-foreground" />}
  </button>
);

const ADMIN_CODE = "david";

const Stats = () => {
  const { data, loading, votedPolls, cryVoted, votePoll, voteCrybaby, adjustCounter, addHero } = useStats();
  const [heroForm, setHeroForm] = useState({ name: "", team: "", reason: "" });
  const [unlocked, setUnlocked] = useState(false);
  const [codeInput, setCodeInput] = useState("");
  const [codeError, setCodeError] = useState(false);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    polls: true, fairplay: false, crybaby: false, intoNet: false, setterDump: false, heroes: false,
  });

  const handleUnlock = () => {
    if (codeInput.trim().toLowerCase() === ADMIN_CODE) {
      setUnlocked(true);
      setCodeError(false);
    } else {
      setCodeError(true);
    }
  };

  const toggleSection = (key: string) =>
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

  const handleAddHero = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroForm.name.trim() || !heroForm.reason.trim()) return;
    await addHero(heroForm.name.trim().slice(0, 50), heroForm.team.trim().slice(0, 50), heroForm.reason.trim().slice(0, 200));
    setHeroForm({ name: "", team: "", reason: "" });
  };

  if (loading || !data) {
    return (
      <div className="container py-8 pb-24 text-center text-muted-foreground">
        Laster stats...
      </div>
    );
  }

  const totalCryVotes = Object.values(data.cryVotes).reduce((a, b) => a + b, 0);
  const maxCry = Math.max(...Object.values(data.cryVotes), 1);

  return (
    <div className="container py-8 pb-24">
      <h1 className="mb-1 font-display text-3xl font-bold text-foreground">
        Stats
      </h1>
      <p className="mb-4 text-sm text-muted-foreground">
        Legg inn stats
      </p>

      {/* Admin unlock for counters */}
      {!unlocked ? (
        <div className="mb-6 flex items-center gap-2">
          <Lock className="h-4 w-4 text-muted-foreground" />
          <input
            type="password"
            placeholder="Kode for redigering..."
            value={codeInput}
            onChange={(e) => { setCodeInput(e.target.value.slice(0, 20)); setCodeError(false); }}
            onKeyDown={(e) => e.key === "Enter" && handleUnlock()}
            className="rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground w-56"
            maxLength={20}
          />
          <button onClick={handleUnlock} className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
            Lås opp
          </button>
          {codeError && <span className="text-sm text-destructive">Feil kode</span>}
        </div>
      ) : (
        <div className="mb-6 flex items-center gap-2 text-sm text-accent font-medium">
          <Unlock className="h-4 w-4" />
          Admin-modus – du kan redigere tellere
        </div>
      )}

      <div className="space-y-4">
        {/* BESTE DRAKTER */}
        {(() => {
          const question = "Beste drakter";
          const votes = data.pollVotes[question] || {};
          const totalVotes = Object.values(votes).reduce((s, v) => s + v, 0);
          const hasVoted = !!votedPolls[question];
          return (
            <div>
              <SectionHeader icon={Vote} title="Beste drakter" subtitle="Stem på laget med best drakter" open={openSections.polls} toggle={() => toggleSection("polls")} />
              {openSections.polls && (
                <div className="mt-3">
                  <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                    <div className="space-y-2">
                      {TEAMS.map((team) => {
                        const v = votes[team] || 0;
                        const pct = totalVotes > 0 ? Math.round((v / totalVotes) * 100) : 0;
                        const isSelected = votedPolls[question] === team;
                        return (
                          <button key={team} onClick={() => votePoll(question, team)} disabled={hasVoted}
                            className={`relative w-full overflow-hidden rounded-lg border px-4 py-3 text-left text-sm font-medium transition-all ${
                              isSelected ? "border-accent bg-accent/10 text-accent"
                                : hasVoted ? "border-border bg-muted/30 text-foreground"
                                : "border-border bg-background text-foreground hover:border-primary/50"
                            }`}>
                            {hasVoted && <div className="absolute inset-y-0 left-0 bg-accent/10 transition-all" style={{ width: `${pct}%` }} />}
                            <span className="relative z-10 flex items-center justify-between">
                              <span>{team}{isSelected && " ✓"}</span>
                              {hasVoted && <span className="text-xs text-muted-foreground">{pct}%</span>}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {hasVoted && totalVotes > 0 && <p className="mt-2 text-xs text-muted-foreground">{totalVotes} stemmer totalt</p>}
                  </div>
                </div>
              )}
            </div>
          );
        })()}

        {/* FAIRPLAY */}
        {(() => {
          const question = "Fairplay";
          const votes = data.pollVotes[question] || {};
          const totalVotes = Object.values(votes).reduce((s, v) => s + v, 0);
          const hasVoted = !!votedPolls[question];
          return (
            <div>
              <SectionHeader icon={Heart} title="Fairplay" subtitle="Stem på laget med best fairplay" open={openSections.fairplay} toggle={() => toggleSection("fairplay")} />
              {openSections.fairplay && (
                <div className="mt-3">
                  <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                    <div className="space-y-2">
                      {TEAMS.map((team) => {
                        const v = votes[team] || 0;
                        const pct = totalVotes > 0 ? Math.round((v / totalVotes) * 100) : 0;
                        const isSelected = votedPolls[question] === team;
                        return (
                          <button key={team} onClick={() => votePoll(question, team)} disabled={hasVoted}
                            className={`relative w-full overflow-hidden rounded-lg border px-4 py-3 text-left text-sm font-medium transition-all ${
                              isSelected ? "border-accent bg-accent/10 text-accent"
                                : hasVoted ? "border-border bg-muted/30 text-foreground"
                                : "border-border bg-background text-foreground hover:border-primary/50"
                            }`}>
                            {hasVoted && <div className="absolute inset-y-0 left-0 bg-accent/10 transition-all" style={{ width: `${pct}%` }} />}
                            <span className="relative z-10 flex items-center justify-between">
                              <span>{team}{isSelected && " ✓"}</span>
                              {hasVoted && <span className="text-xs text-muted-foreground">{pct}%</span>}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {hasVoted && totalVotes > 0 && <p className="mt-2 text-xs text-muted-foreground">{totalVotes} stemmer totalt</p>}
                  </div>
                </div>
              )}
            </div>
          );
        })()}

        {/* SUTREKOPPEN */}
        <div>
          <SectionHeader icon={Megaphone} title="Sutrekoppen" subtitle="Stem på laget som klager mest" open={openSections.crybaby} toggle={() => toggleSection("crybaby")} />
          {openSections.crybaby && (
            <div className="mt-3">
              <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
                {[...TEAMS].sort((a, b) => (data.cryVotes[b] || 0) - (data.cryVotes[a] || 0)).map((team) => {
                  const votes = data.cryVotes[team] || 0;
                  const pct = totalCryVotes > 0 ? Math.round((votes / totalCryVotes) * 100) : 0;
                  return (
                    <button key={team} onClick={() => voteCrybaby(team)} disabled={cryVoted}
                      className={`flex w-full items-center gap-4 rounded-lg px-4 py-3 text-left transition-all ${cryVoted ? "cursor-default" : "hover:bg-muted/50 active:scale-[0.98]"}`}>
                      <span className="w-20 shrink-0 text-sm font-medium text-foreground">{team}</span>
                      <div className="flex-1">
                        <div className="h-3 overflow-hidden rounded-full bg-muted/50">
                          <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${(votes / maxCry) * 100}%` }} />
                        </div>
                      </div>
                      <span className="w-12 text-right font-display text-sm font-bold text-accent">{cryVoted ? `${pct}%` : ""}</span>
                    </button>
                  );
                })}
                <p className="mt-2 text-xs text-muted-foreground text-center">
                  {cryVoted ? `Du har stemt! ${totalCryVotes} stemmer totalt` : "Trykk på et lag for å stemme"}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* RETT-I-NETTET */}
        <div>
          <SectionHeader icon={Target} title="Rett-i-nettet" subtitle="Tell antall servar rett i nettet per lag" open={openSections.intoNet} toggle={() => toggleSection("intoNet")} />
          {openSections.intoNet && (
            <div className="mt-3">
              <div className="rounded-xl border border-border bg-card shadow-sm divide-y divide-border">
                {TEAMS.map((team) => (
                  <div key={team} className="flex items-center justify-between px-5 py-3">
                    <span className="text-sm font-medium text-foreground">{team}</span>
                    <div className="flex items-center gap-3">
                      {unlocked && (
                        <button onClick={() => adjustCounter(team, "into_net", -1)} disabled={(data.intoNet[team] || 0) === 0}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-all hover:bg-muted disabled:opacity-30">
                          <Minus className="h-4 w-4" />
                        </button>
                      )}
                      <span className="w-8 text-center font-display text-lg font-bold text-foreground">{data.intoNet[team] || 0}</span>
                      {unlocked && (
                        <button onClick={() => adjustCounter(team, "into_net", 1)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-accent transition-all hover:bg-accent/10">
                          <Plus className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* SETTER-DUMP */}
        <div>
          <SectionHeader icon={Flame} title="Setter-dump" subtitle="Antall setter-dumps per lag i turneringen" open={openSections.setterDump} toggle={() => toggleSection("setterDump")} />
          {openSections.setterDump && (
            <div className="mt-3">
              <div className="rounded-xl border border-border bg-card shadow-sm divide-y divide-border">
                {TEAMS.map((team) => (
                  <div key={team} className="flex items-center justify-between px-5 py-3">
                    <span className="text-sm font-medium text-foreground">{team}</span>
                    <div className="flex items-center gap-3">
                      {unlocked && (
                        <button onClick={() => adjustCounter(team, "setter_dump", -1)} disabled={(data.setterDumps[team] || 0) === 0}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-all hover:bg-muted disabled:opacity-30">
                          <Minus className="h-4 w-4" />
                        </button>
                      )}
                      <span className="w-8 text-center font-display text-lg font-bold text-foreground">{data.setterDumps[team] || 0}</span>
                      {unlocked && (
                        <button onClick={() => adjustCounter(team, "setter_dump", 1)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-primary transition-all hover:bg-primary/10">
                          <Plus className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* GLEMTE HELTER */}
        <div>
          <SectionHeader icon={Trophy} title="Glemte helter" subtitle="Hall of Fame for de som vant utenfor banen" open={openSections.heroes} toggle={() => toggleSection("heroes")} />
          {openSections.heroes && (
            <div className="mt-3 space-y-3">
              <form onSubmit={handleAddHero} className="rounded-xl border border-border bg-card p-5 shadow-sm">
                <p className="mb-3 text-sm font-bold text-foreground">Nominer en glemt helt</p>
                <div className="space-y-2">
                  <input placeholder="Navn" value={heroForm.name} onChange={(e) => setHeroForm({ ...heroForm, name: e.target.value.slice(0, 50) })} maxLength={50}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
                  <input placeholder="Lag (valgfritt)" value={heroForm.team} onChange={(e) => setHeroForm({ ...heroForm, team: e.target.value.slice(0, 50) })} maxLength={50}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
                  <input placeholder="Hvorfor er de en helt?" value={heroForm.reason} onChange={(e) => setHeroForm({ ...heroForm, reason: e.target.value.slice(0, 200) })} maxLength={200}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
                  <button type="submit" disabled={!heroForm.name.trim() || !heroForm.reason.trim()}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent py-2 text-sm font-bold text-accent-foreground transition-all hover:bg-accent/90 disabled:opacity-40 disabled:cursor-not-allowed">
                    <Plus className="h-4 w-4" /> Nominer
                  </button>
                </div>
              </form>

              {data.heroes.map((h) => (
                <div key={h.id} className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 shadow-sm">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                    <ThumbsUp className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-foreground">
                      {h.name} <span className="text-xs font-normal text-muted-foreground">({h.team})</span>
                    </p>
                    <p className="text-sm text-muted-foreground">{h.reason}</p>
                  </div>
                </div>
              ))}

              {data.heroes.length === 0 && (
                <p className="text-xs text-muted-foreground text-center py-4">Ingen helter nominert ennå</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Stats;
