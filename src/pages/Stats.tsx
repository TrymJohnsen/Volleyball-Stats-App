import { useState } from "react";
import {
  Vote,
  Megaphone,
  Target,
  Trophy,
  ThumbsUp,
  Plus,
  Minus,
  ChevronDown,
  ChevronUp,
  Flame,
} from "lucide-react";

/* ── Types ── */
interface PollOption {
  label: string;
  votes: number;
}
interface Poll {
  question: string;
  options: PollOption[];
}
interface HeroEntry {
  id: number;
  name: string;
  team: string;
  reason: string;
}

/* ── Initial data ── */
const TEAMS = [
  "Holy Fairplay", "Sprettende poteter", "Å-laget", "Kjuus siste",
  "Koselaget", "Buas Stolthet", "Knutsens menn", "15/16-17/18",
  "JCs einaste", "Hjalmars siste", "Liggeunderlaget", "Saga-Elite",
  "Forlands første", "Kreds siste", "Bendiks siste", "Sjarmløse kara",
  "Ragnvalds Stolthet", "Sindres siste", "Kjerstis Engler", "95/96",
  "Smashing Ladies", "Kunne-vært-stipp-på-VF-jentene", "Slagavoll",
  "Killer Bees", "Alt for PØA", "Asbjørns første", "Hello Titties",
  "Serve the Lord", "Sagasukse", "Plan B", "Lars Helges første",
  "Oles tøysete hestejenter", "19/21", "Hjalmars døtre",
  "Mission unblockable", "Karsmashians",
];

const initialPolls: Poll[] = [
  {
    question: "Beste drakter? 👕",
    options: TEAMS.map((t) => ({ label: t, votes: 0 })),
  },
  {
    question: "Helgens mest kreative oppvarming? 🤸",
    options: TEAMS.map((t) => ({ label: t, votes: 0 })),
  },
  {
    question: "Årets comeback? 🔥",
    options: TEAMS.map((t) => ({ label: t, votes: 0 })),
  },
];

const SectionHeader = ({
  icon: Icon,
  title,
  subtitle,
  open,
  toggle,
}: {
  icon: React.ElementType;
  title: string;
  subtitle: string;
  open: boolean;
  toggle: () => void;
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
    {open ? (
      <ChevronUp className="h-5 w-5 text-muted-foreground" />
    ) : (
      <ChevronDown className="h-5 w-5 text-muted-foreground" />
    )}
  </button>
);

/* ── COMPONENT ── */
const Stats = () => {
  const [polls, setPolls] = useState(initialPolls);
  const [voted, setVoted] = useState<Record<number, number>>({});
  const [cryVotes, setCryVotes] = useState<Record<string, number>>(
    Object.fromEntries(TEAMS.map((t) => [t, 0]))
  );
  const [cryVoted, setCryVoted] = useState(false);
  const [intoNet, setIntoNet] = useState<Record<string, number>>(
    Object.fromEntries(TEAMS.map((t) => [t, 0]))
  );
  const [setterDumps, setSetterDumps] = useState<Record<string, number>>(
    Object.fromEntries(TEAMS.map((t) => [t, 0]))
  );
  const [heroes, setHeroes] = useState<HeroEntry[]>([]);
  const [heroForm, setHeroForm] = useState({ name: "", team: "", reason: "" });

  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    polls: true,
    crybaby: false,
    intoNet: false,
    setterDump: false,
    heroes: false,
  });

  const toggleSection = (key: string) =>
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

  /* Poll voting */
  const handleVote = (pollIdx: number, optIdx: number) => {
    if (voted[pollIdx] !== undefined) return;
    setPolls((prev) =>
      prev.map((p, pi) =>
        pi === pollIdx
          ? {
              ...p,
              options: p.options.map((o, oi) =>
                oi === optIdx ? { ...o, votes: o.votes + 1 } : o
              ),
            }
          : p
      )
    );
    setVoted((prev) => ({ ...prev, [pollIdx]: optIdx }));
  };

  /* Sutrekoppen voting */
  const handleCryVote = (team: string) => {
    if (cryVoted) return;
    setCryVotes((prev) => ({ ...prev, [team]: prev[team] + 1 }));
    setCryVoted(true);
  };

  /* Rett-i-nettet */
  const adjustIntoNet = (team: string, delta: number) => {
    setIntoNet((prev) => ({ ...prev, [team]: Math.max(0, prev[team] + delta) }));
  };

  /* Setter-dump */
  const adjustSetterDump = (team: string, delta: number) => {
    setSetterDumps((prev) => ({ ...prev, [team]: Math.max(0, prev[team] + delta) }));
  };

  /* Heroes */
  const addHero = (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroForm.name.trim() || !heroForm.reason.trim()) return;
    setHeroes((prev) => [
      {
        id: Date.now(),
        name: heroForm.name.trim().slice(0, 50),
        team: heroForm.team.trim().slice(0, 50) || "Ukjent",
        reason: heroForm.reason.trim().slice(0, 200),
      },
      ...prev,
    ]);
    setHeroForm({ name: "", team: "", reason: "" });
  };

  const maxCry = Math.max(...Object.values(cryVotes), 1);
  const totalCryVotes = Object.values(cryVotes).reduce((a, b) => a + b, 0);

  return (
    <div className="container py-8 pb-24">
      <h1 className="mb-1 font-display text-3xl font-bold text-foreground">
        Fun Stats <span className="text-accent">🔥</span>
      </h1>
      <p className="mb-6 text-sm text-muted-foreground">
        Stem og tell — alt det viktige som IKKE står i kampstatistikken
      </p>

      <div className="space-y-4">
        {/* ── AVSTEMNINGER ── */}
        <div>
          <SectionHeader
            icon={Vote}
            title="Avstemninger"
            subtitle="Stem på dine favoritter!"
            open={openSections.polls}
            toggle={() => toggleSection("polls")}
          />
          {openSections.polls && (
            <div className="mt-3 space-y-4">
              {polls.map((poll, pi) => {
                const totalVotes = poll.options.reduce((s, o) => s + o.votes, 0);
                const hasVoted = voted[pi] !== undefined;
                return (
                  <div key={pi} className="rounded-xl border border-border bg-card p-5 shadow-sm">
                    <h3 className="mb-3 font-display text-base font-bold text-foreground">
                      {poll.question}
                    </h3>
                    <div className="space-y-2">
                      {poll.options.map((opt, oi) => {
                        const pct = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
                        const isSelected = voted[pi] === oi;
                        return (
                          <button
                            key={oi}
                            onClick={() => handleVote(pi, oi)}
                            disabled={hasVoted}
                            className={`relative w-full overflow-hidden rounded-lg border px-4 py-3 text-left text-sm font-medium transition-all ${
                              isSelected
                                ? "border-accent bg-accent/10 text-accent"
                                : hasVoted
                                ? "border-border bg-muted/30 text-foreground"
                                : "border-border bg-background text-foreground hover:border-primary/50"
                            }`}
                          >
                            {hasVoted && (
                              <div
                                className="absolute inset-y-0 left-0 bg-accent/10 transition-all"
                                style={{ width: `${pct}%` }}
                              />
                            )}
                            <span className="relative z-10 flex items-center justify-between">
                              <span>
                                {opt.label}
                                {isSelected && " ✓"}
                              </span>
                              {hasVoted && (
                                <span className="text-xs text-muted-foreground">{pct}%</span>
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {hasVoted && totalVotes > 0 && (
                      <p className="mt-2 text-xs text-muted-foreground">
                        {totalVotes} stemmer totalt
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* ── SUTREKOPPEN ── */}
        <div>
          <SectionHeader
            icon={Megaphone}
            title="Sutrekoppen 😭"
            subtitle="Stem på laget som klager mest!"
            open={openSections.crybaby}
            toggle={() => toggleSection("crybaby")}
          />
          {openSections.crybaby && (
            <div className="mt-3 space-y-2">
              <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
                {[...TEAMS]
                  .sort((a, b) => cryVotes[b] - cryVotes[a])
                  .map((team) => {
                    const votes = cryVotes[team];
                    const pct = totalCryVotes > 0 ? Math.round((votes / totalCryVotes) * 100) : 0;
                    return (
                      <button
                        key={team}
                        onClick={() => handleCryVote(team)}
                        disabled={cryVoted}
                        className={`flex w-full items-center gap-4 rounded-lg px-4 py-3 text-left transition-all ${
                          cryVoted
                            ? "cursor-default"
                            : "hover:bg-muted/50 active:scale-[0.98]"
                        }`}
                      >
                        <span className="w-20 shrink-0 text-sm font-medium text-foreground">
                          {team}
                        </span>
                        <div className="flex-1">
                          <div className="h-3 overflow-hidden rounded-full bg-muted/50">
                            <div
                              className="h-full rounded-full bg-accent transition-all"
                              style={{ width: `${(votes / maxCry) * 100}%` }}
                            />
                          </div>
                        </div>
                        <span className="w-12 text-right font-display text-sm font-bold text-accent">
                          {cryVoted ? `${pct}%` : ""}
                        </span>
                      </button>
                    );
                  })}
                {cryVoted && (
                  <p className="mt-2 text-xs text-muted-foreground text-center">
                    Du har stemt! {totalCryVotes} stemmer totalt
                  </p>
                )}
                {!cryVoted && (
                  <p className="mt-2 text-xs text-muted-foreground text-center">
                    Trykk på et lag for å stemme
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* ── RETT-I-NETTET ── */}
        <div>
          <SectionHeader
            icon={Target}
            title="Rett-i-nettet 🎯"
            subtitle="Tell antall servar rett i nettet per lag"
            open={openSections.intoNet}
            toggle={() => toggleSection("intoNet")}
          />
          {openSections.intoNet && (
            <div className="mt-3">
              <div className="rounded-xl border border-border bg-card shadow-sm divide-y divide-border">
                {[...TEAMS]
                  .sort((a, b) => intoNet[b] - intoNet[a])
                  .map((team) => (
                    <div
                      key={team}
                      className="flex items-center justify-between px-5 py-3"
                    >
                      <span className="text-sm font-medium text-foreground">{team}</span>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => adjustIntoNet(team, -1)}
                          disabled={intoNet[team] === 0}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-all hover:bg-muted disabled:opacity-30"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center font-display text-lg font-bold text-foreground">
                          {intoNet[team]}
                        </span>
                        <button
                          onClick={() => adjustIntoNet(team, 1)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-accent transition-all hover:bg-accent/10"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>

        {/* ── SETTER-DUMP ── */}
        <div>
          <SectionHeader
            icon={Flame}
            title="Setter-dump 🏐"
            subtitle="Antall setter-dumps per lag i turneringen"
            open={openSections.setterDump}
            toggle={() => toggleSection("setterDump")}
          />
          {openSections.setterDump && (
            <div className="mt-3">
              <div className="rounded-xl border border-border bg-card shadow-sm divide-y divide-border">
                {[...TEAMS]
                  .sort((a, b) => setterDumps[b] - setterDumps[a])
                  .map((team) => (
                    <div
                      key={team}
                      className="flex items-center justify-between px-5 py-3"
                    >
                      <span className="text-sm font-medium text-foreground">{team}</span>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => adjustSetterDump(team, -1)}
                          disabled={setterDumps[team] === 0}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-all hover:bg-muted disabled:opacity-30"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center font-display text-lg font-bold text-foreground">
                          {setterDumps[team]}
                        </span>
                        <button
                          onClick={() => adjustSetterDump(team, 1)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-primary transition-all hover:bg-primary/10"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>

        {/* ── GLEMTE HELTER ── */}
        <div>
          <SectionHeader
            icon={Trophy}
            title="Glemte helter 🏆"
            subtitle="Hall of Fame for de som vant utenfor banen"
            open={openSections.heroes}
            toggle={() => toggleSection("heroes")}
          />
          {openSections.heroes && (
            <div className="mt-3 space-y-3">
              <form
                onSubmit={addHero}
                className="rounded-xl border border-border bg-card p-5 shadow-sm"
              >
                <p className="mb-3 text-sm font-bold text-foreground">
                  Nominer en glemt helt 🌟
                </p>
                <div className="space-y-2">
                  <input
                    placeholder="Navn"
                    value={heroForm.name}
                    onChange={(e) => setHeroForm({ ...heroForm, name: e.target.value.slice(0, 50) })}
                    maxLength={50}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  <input
                    placeholder="Lag (valgfritt)"
                    value={heroForm.team}
                    onChange={(e) => setHeroForm({ ...heroForm, team: e.target.value.slice(0, 50) })}
                    maxLength={50}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  <input
                    placeholder="Hvorfor er de en helt? 🎉"
                    value={heroForm.reason}
                    onChange={(e) => setHeroForm({ ...heroForm, reason: e.target.value.slice(0, 200) })}
                    maxLength={200}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  <button
                    type="submit"
                    disabled={!heroForm.name.trim() || !heroForm.reason.trim()}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent py-2 text-sm font-bold text-accent-foreground transition-all hover:bg-accent/90 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <Plus className="h-4 w-4" />
                    Nominer
                  </button>
                </div>
              </form>

              {heroes.map((h) => (
                <div
                  key={h.id}
                  className="flex items-start gap-4 rounded-xl border border-border bg-card p-5 shadow-sm"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                    <ThumbsUp className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-foreground">
                      {h.name}{" "}
                      <span className="text-xs font-normal text-muted-foreground">
                        ({h.team})
                      </span>
                    </p>
                    <p className="text-sm text-muted-foreground">{h.reason}</p>
                  </div>
                </div>
              ))}

              {heroes.length === 0 && (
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
