import { useState } from "react";
import {
  Vote,
  Bandage,
  Megaphone,
  Target,
  Trophy,
  ThumbsUp,
  Plus,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

/* ────────────────────────────────────────────
   1. AVSTEMNINGER (Polls)
   ──────────────────────────────────────────── */
interface PollOption {
  label: string;
  votes: number;
}
interface Poll {
  question: string;
  options: PollOption[];
}

const initialPolls: Poll[] = [
  {
    question: "Beste drakter? 👕",
    options: [
      { label: "Sagavoll", votes: 5 },
      { label: "Ringerike FHS", votes: 3 },
      { label: "Voss FHS", votes: 7 },
      { label: "Toneheim FHS", votes: 2 },
    ],
  },
  {
    question: "Helgens mest kreative oppvarming? 🤸",
    options: [
      { label: "Sagavoll", votes: 4 },
      { label: "Elverum FHS", votes: 6 },
      { label: "Ringerike FHS", votes: 1 },
      { label: "Voss FHS", votes: 3 },
    ],
  },
  {
    question: "Årets comeback? 🔥",
    options: [
      { label: "Sagavoll", votes: 2 },
      { label: "Toneheim FHS", votes: 8 },
      { label: "Elverum FHS", votes: 3 },
      { label: "Ringerike FHS", votes: 1 },
    ],
  },
];

/* ────────────────────────────────────────────
   2. SKADE-INDEKSEN
   ──────────────────────────────────────────── */
interface InjuryEntry {
  team: string;
  stretches: number;
  ankles: number;
  voltaren: string;
}

const initialInjuries: InjuryEntry[] = [
  { team: "Sagavoll", stretches: 4, ankles: 2, voltaren: "1 tube" },
  { team: "Ringerike FHS", stretches: 2, ankles: 0, voltaren: "Litt" },
  { team: "Voss FHS", stretches: 6, ankles: 3, voltaren: "2 tuber" },
  { team: "Toneheim FHS", stretches: 1, ankles: 1, voltaren: "Ingenting" },
  { team: "Elverum FHS", stretches: 3, ankles: 1, voltaren: "Halv tube" },
];

/* ────────────────────────────────────────────
   3. DOMMER-KLAGING
   ──────────────────────────────────────────── */
interface RefComplaint {
  team: string;
  complaints: number;
}

const initialComplaints: RefComplaint[] = [
  { team: "Sagavoll", complaints: 12 },
  { team: "Ringerike FHS", complaints: 8 },
  { team: "Voss FHS", complaints: 18 },
  { team: "Toneheim FHS", complaints: 5 },
  { team: "Elverum FHS", complaints: 14 },
];

/* ────────────────────────────────────────────
   4. SERVICE-ESS vs SERVICE-PRESS
   ──────────────────────────────────────────── */
interface ServiceEntry {
  team: string;
  aces: number;
  intoNet: number;
}

const initialService: ServiceEntry[] = [
  { team: "Sagavoll", aces: 8, intoNet: 5 },
  { team: "Ringerike FHS", aces: 3, intoNet: 11 },
  { team: "Voss FHS", aces: 6, intoNet: 7 },
  { team: "Toneheim FHS", aces: 10, intoNet: 3 },
  { team: "Elverum FHS", aces: 4, intoNet: 9 },
];

/* ────────────────────────────────────────────
   5. GLEMTE HELTER – Hall of Fame
   ──────────────────────────────────────────── */
interface HeroEntry {
  id: number;
  name: string;
  team: string;
  reason: string;
}

const initialHeroes: HeroEntry[] = [
  { id: 1, name: "Ola Nordmann", team: "Sagavoll", reason: "Vant dansegulvet etter kamp 3 🕺" },
  { id: 2, name: "Kari Hansen", team: "Voss FHS", reason: "Stod og heiet i 6 timer uten pause 📣" },
];

/* ────────────────────────────────────────────
   COMPONENT
   ──────────────────────────────────────────── */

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
    className="flex w-full items-center justify-between rounded-xl border border-border bg-card p-4 shadow-sm transition-all hover:shadow-md"
  >
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
        <Icon className="h-5 w-5" />
      </div>
      <div className="text-left">
        <h2 className="font-display text-lg font-black text-foreground">{title}</h2>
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

const Stats = () => {
  const [polls, setPolls] = useState(initialPolls);
  const [voted, setVoted] = useState<Record<number, number>>({});
  const [injuries] = useState(initialInjuries);
  const [complaints] = useState(initialComplaints);
  const [service] = useState(initialService);
  const [heroes, setHeroes] = useState(initialHeroes);
  const [heroForm, setHeroForm] = useState({ name: "", team: "", reason: "" });

  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    polls: true,
    injury: false,
    ref: false,
    service: false,
    heroes: false,
  });

  const toggleSection = (key: string) =>
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));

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

  const addHero = (e: React.FormEvent) => {
    e.preventDefault();
    if (!heroForm.name.trim() || !heroForm.reason.trim()) return;
    setHeroes((prev) => [
      { id: Date.now(), name: heroForm.name.trim(), team: heroForm.team.trim() || "Ukjent", reason: heroForm.reason.trim() },
      ...prev,
    ]);
    setHeroForm({ name: "", team: "", reason: "" });
  };

  const maxComplaints = Math.max(...complaints.map((c) => c.complaints));

  return (
    <div className="container py-8 pb-24">
      <h1 className="mb-1 font-display text-3xl font-black text-foreground">
        Fun Stats 🏐
      </h1>
      <p className="mb-6 text-sm text-muted-foreground">
        Alt det viktige som IKKE står i kampstatistikken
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
                                : "border-border bg-background text-foreground hover:border-accent/50"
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
                    {hasVoted && (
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

        {/* ── SKADE-INDEKSEN ── */}
        <div>
          <SectionHeader
            icon={Bandage}
            title="Skade-indeksen 🩹"
            subtitle="Voltaren-forbruk og overtråkk"
            open={openSections.injury}
            toggle={() => toggleSection("injury")}
          />
          {openSections.injury && (
            <div className="mt-3 overflow-x-auto rounded-xl border border-border bg-card shadow-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="px-4 py-3 text-left font-display font-bold text-foreground">Kull</th>
                    <th className="px-4 py-3 text-center font-display font-bold text-foreground">Strekker</th>
                    <th className="px-4 py-3 text-center font-display font-bold text-foreground">Overtråkk</th>
                    <th className="px-4 py-3 text-center font-display font-bold text-foreground">Voltaren</th>
                  </tr>
                </thead>
                <tbody>
                  {injuries.map((inj) => (
                    <tr key={inj.team} className="border-b border-border last:border-0">
                      <td className="px-4 py-3 font-medium text-foreground">{inj.team}</td>
                      <td className="px-4 py-3 text-center text-foreground">{inj.stretches}</td>
                      <td className="px-4 py-3 text-center text-foreground">{inj.ankles}</td>
                      <td className="px-4 py-3 text-center text-accent font-bold">{inj.voltaren}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* ── DOMMER-KLAGING ── */}
        <div>
          <SectionHeader
            icon={Megaphone}
            title="Dommer-klaging 🗣️"
            subtitle="Hvem er mest uenig med dommeren?"
            open={openSections.ref}
            toggle={() => toggleSection("ref")}
          />
          {openSections.ref && (
            <div className="mt-3 space-y-2">
              {[...complaints]
                .sort((a, b) => b.complaints - a.complaints)
                .map((c) => (
                  <div
                    key={c.team}
                    className="flex items-center gap-4 rounded-xl border border-border bg-card px-5 py-4 shadow-sm"
                  >
                    <span className="w-32 shrink-0 font-medium text-foreground text-sm">
                      {c.team}
                    </span>
                    <div className="flex-1">
                      <div className="h-4 overflow-hidden rounded-full bg-muted/50">
                        <div
                          className="h-full rounded-full bg-accent transition-all"
                          style={{
                            width: `${(c.complaints / maxComplaints) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                    <span className="font-display text-lg font-black text-accent">
                      {c.complaints}
                    </span>
                  </div>
                ))}
            </div>
          )}
        </div>

        {/* ── SERVICE-ESS vs SERVICE-PRESS ── */}
        <div>
          <SectionHeader
            icon={Target}
            title="Service-ess vs. Service-press 🎯"
            subtitle="Ess i nettet når det gjelder som mest"
            open={openSections.service}
            toggle={() => toggleSection("service")}
          />
          {openSections.service && (
            <div className="mt-3 overflow-x-auto rounded-xl border border-border bg-card shadow-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="px-4 py-3 text-left font-display font-bold text-foreground">Kull</th>
                    <th className="px-4 py-3 text-center font-display font-bold text-foreground">
                      Ess 🔥
                    </th>
                    <th className="px-4 py-3 text-center font-display font-bold text-foreground">
                      I nettet 😬
                    </th>
                    <th className="px-4 py-3 text-center font-display font-bold text-foreground">Ratio</th>
                  </tr>
                </thead>
                <tbody>
                  {[...service]
                    .sort((a, b) => b.aces / (b.intoNet || 1) - a.aces / (a.intoNet || 1))
                    .map((s) => {
                      const ratio = s.intoNet > 0 ? (s.aces / s.intoNet).toFixed(1) : "∞";
                      return (
                        <tr key={s.team} className="border-b border-border last:border-0">
                          <td className="px-4 py-3 font-medium text-foreground">{s.team}</td>
                          <td className="px-4 py-3 text-center font-bold text-accent">{s.aces}</td>
                          <td className="px-4 py-3 text-center text-foreground">{s.intoNet}</td>
                          <td className="px-4 py-3 text-center font-display font-bold text-foreground">
                            {ratio}
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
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
              {/* Add hero form */}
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
                    onChange={(e) => setHeroForm({ ...heroForm, name: e.target.value })}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  <input
                    placeholder="Kull / lag (valgfritt)"
                    value={heroForm.team}
                    onChange={(e) => setHeroForm({ ...heroForm, team: e.target.value })}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  <input
                    placeholder="Hvorfor er de en helt? 🎉"
                    value={heroForm.reason}
                    onChange={(e) => setHeroForm({ ...heroForm, reason: e.target.value })}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  <button
                    type="submit"
                    disabled={!heroForm.name.trim() || !heroForm.reason.trim()}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent py-2 text-sm font-bold text-accent-foreground transition-all hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Plus className="h-4 w-4" />
                    Nominer
                  </button>
                </div>
              </form>

              {/* Heroes list */}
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
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Stats;
