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

/* ── Types ── */
interface PollOption {
  label: string;
  votes: number;
}
interface Poll {
  question: string;
  options: PollOption[];
}
interface InjuryEntry {
  team: string;
  stretches: number;
  ankles: number;
  voltaren: string;
}
interface RefComplaint {
  team: string;
  complaints: number;
}
interface ServiceEntry {
  team: string;
  aces: number;
  intoNet: number;
}
interface HeroEntry {
  id: number;
  name: string;
  team: string;
  reason: string;
}

/* ── Initial data (empty — users add teams) ── */
const TEAMS = [
  "Kull 1", "Kull 2", "Kull 3", "Kull 4",
  "Kull 5", "Kull 6", "Kull 7", "Kull 8",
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

/* ── Add Team Input ── */
const AddTeamInput = ({
  existingTeams,
  onAdd,
  placeholder,
}: {
  existingTeams: string[];
  onAdd: (team: string) => void;
  placeholder?: string;
}) => {
  const [value, setValue] = useState("");
  const normalized = value.trim().toLowerCase();
  const alreadyExists = existingTeams.some((t) => t.toLowerCase() === normalized);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim().slice(0, 60);
    if (!trimmed || alreadyExists) return;
    onAdd(trimmed);
    setValue("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        value={value}
        onChange={(e) => setValue(e.target.value.slice(0, 60))}
        placeholder={placeholder || "Legg til lag..."}
        className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
      />
      <button
        type="submit"
        disabled={!value.trim() || alreadyExists}
        className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-primary-foreground transition-all hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <Plus className="h-4 w-4" />
        Legg til
      </button>
      {alreadyExists && value.trim() && (
        <span className="self-center text-xs text-accent">Finnes allerede</span>
      )}
    </form>
  );
};

/* ── COMPONENT ── */
const Stats = () => {
  const [polls, setPolls] = useState(initialPolls);
  const [voted, setVoted] = useState<Record<number, number>>({});
  const [injuries, setInjuries] = useState<InjuryEntry[]>([]);
  const [complaints, setComplaints] = useState<RefComplaint[]>([]);
  const [service, setService] = useState<ServiceEntry[]>([]);
  const [heroes, setHeroes] = useState<HeroEntry[]>([]);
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

  /* Poll: add team as option */
  const addPollTeam = (pollIdx: number, team: string) => {
    setPolls((prev) =>
      prev.map((p, i) =>
        i === pollIdx ? { ...p, options: [...p.options, { label: team, votes: 0 }] } : p
      )
    );
  };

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

  /* Injury: add team */
  const addInjuryTeam = (team: string) => {
    setInjuries((prev) => [...prev, { team, stretches: 0, ankles: 0, voltaren: "0" }]);
  };

  /* Complaints: add team */
  const addComplaintTeam = (team: string) => {
    setComplaints((prev) => [...prev, { team, complaints: 0 }]);
  };

  const incrementComplaint = (team: string) => {
    setComplaints((prev) =>
      prev.map((c) => (c.team === team ? { ...c, complaints: c.complaints + 1 } : c))
    );
  };

  /* Service: add team */
  const addServiceTeam = (team: string) => {
    setService((prev) => [...prev, { team, aces: 0, intoNet: 0 }]);
  };

  const incrementService = (team: string, field: "aces" | "intoNet") => {
    setService((prev) =>
      prev.map((s) => (s.team === team ? { ...s, [field]: s[field] + 1 } : s))
    );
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

  const maxComplaints = complaints.length > 0 ? Math.max(...complaints.map((c) => c.complaints), 1) : 1;

  return (
    <div className="container py-8 pb-24">
      <h1 className="mb-1 font-display text-3xl font-bold text-foreground">
        Fun Stats <span className="text-accent">🔥</span>
      </h1>
      <p className="mb-6 text-sm text-muted-foreground">
        Legg til lag og stem — alt det viktige som IKKE står i kampstatistikken
      </p>

      <div className="space-y-4">
        {/* ── AVSTEMNINGER ── */}
        <div>
          <SectionHeader
            icon={Vote}
            title="Avstemninger"
            subtitle="Legg til lag og stem på dine favoritter!"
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

                    {/* Add team */}
                    <div className="mb-3">
                      <AddTeamInput
                        existingTeams={poll.options.map((o) => o.label)}
                        onAdd={(team) => addPollTeam(pi, team)}
                        placeholder="Legg til lag for denne avstemningen..."
                      />
                    </div>

                    {poll.options.length === 0 && (
                      <p className="text-xs text-muted-foreground py-2">Ingen lag lagt til ennå — legg til et lag ovenfor!</p>
                    )}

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

        {/* ── SKADE-INDEKSEN ── */}
        <div>
          <SectionHeader
            icon={Bandage}
            title="Skade-indeksen 🩹"
            subtitle="Voltaren-forbruk og overtråkk per lag"
            open={openSections.injury}
            toggle={() => toggleSection("injury")}
          />
          {openSections.injury && (
            <div className="mt-3 space-y-3">
              <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
                <AddTeamInput
                  existingTeams={injuries.map((i) => i.team)}
                  onAdd={addInjuryTeam}
                />
              </div>
              {injuries.length > 0 && (
                <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-sm">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border bg-muted/30">
                        <th className="px-4 py-3 text-left font-display font-bold text-foreground">Lag</th>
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
              {injuries.length === 0 && (
                <p className="text-xs text-muted-foreground text-center py-4">Legg til lag for å starte skade-indeksen</p>
              )}
            </div>
          )}
        </div>

        {/* ── DOMMER-KLAGING ── */}
        <div>
          <SectionHeader
            icon={Megaphone}
            title="Dommer-klaging 🗣️"
            subtitle="Trykk for å registrere en klage!"
            open={openSections.ref}
            toggle={() => toggleSection("ref")}
          />
          {openSections.ref && (
            <div className="mt-3 space-y-3">
              <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
                <AddTeamInput
                  existingTeams={complaints.map((c) => c.team)}
                  onAdd={addComplaintTeam}
                />
              </div>
              {complaints.length > 0 ? (
                <div className="space-y-2">
                  {[...complaints]
                    .sort((a, b) => b.complaints - a.complaints)
                    .map((c) => (
                      <button
                        key={c.team}
                        onClick={() => incrementComplaint(c.team)}
                        className="flex w-full items-center gap-4 rounded-xl border border-border bg-card px-5 py-4 shadow-sm transition-all hover:border-accent/50 active:scale-[0.98]"
                      >
                        <span className="w-32 shrink-0 font-medium text-foreground text-sm text-left">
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
                        <span className="font-display text-lg font-bold text-accent">
                          {c.complaints}
                        </span>
                      </button>
                    ))}
                  <p className="text-xs text-muted-foreground text-center">Trykk på et lag for å registrere en klage</p>
                </div>
              ) : (
                <p className="text-xs text-muted-foreground text-center py-4">Legg til lag for å starte klage-tellingen</p>
              )}
            </div>
          )}
        </div>

        {/* ── SERVICE-ESS vs SERVICE-PRESS ── */}
        <div>
          <SectionHeader
            icon={Target}
            title="Service-ess vs. Service-press 🎯"
            subtitle="Trykk for å telle ess og nett-servar"
            open={openSections.service}
            toggle={() => toggleSection("service")}
          />
          {openSections.service && (
            <div className="mt-3 space-y-3">
              <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
                <AddTeamInput
                  existingTeams={service.map((s) => s.team)}
                  onAdd={addServiceTeam}
                />
              </div>
              {service.length > 0 ? (
                <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-sm">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border bg-muted/30">
                        <th className="px-4 py-3 text-left font-display font-bold text-foreground">Lag</th>
                        <th className="px-4 py-3 text-center font-display font-bold text-foreground">Ess 🔥</th>
                        <th className="px-4 py-3 text-center font-display font-bold text-foreground">I nettet 😬</th>
                        <th className="px-4 py-3 text-center font-display font-bold text-foreground">Ratio</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[...service]
                        .sort((a, b) => b.aces / (b.intoNet || 1) - a.aces / (a.intoNet || 1))
                        .map((s) => {
                          const ratio = s.intoNet > 0 ? (s.aces / s.intoNet).toFixed(1) : s.aces > 0 ? "∞" : "–";
                          return (
                            <tr key={s.team} className="border-b border-border last:border-0">
                              <td className="px-4 py-3 font-medium text-foreground">{s.team}</td>
                              <td className="px-4 py-3 text-center">
                                <button
                                  onClick={() => incrementService(s.team, "aces")}
                                  className="rounded bg-primary/10 px-3 py-1 font-bold text-primary hover:bg-primary/20 transition-colors"
                                >
                                  {s.aces}
                                </button>
                              </td>
                              <td className="px-4 py-3 text-center">
                                <button
                                  onClick={() => incrementService(s.team, "intoNet")}
                                  className="rounded bg-accent/10 px-3 py-1 font-bold text-accent hover:bg-accent/20 transition-colors"
                                >
                                  {s.intoNet}
                                </button>
                              </td>
                              <td className="px-4 py-3 text-center font-display font-bold text-foreground">
                                {ratio}
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                  <p className="px-4 py-2 text-xs text-muted-foreground">Trykk på tallene for å telle opp</p>
                </div>
              ) : (
                <p className="text-xs text-muted-foreground text-center py-4">Legg til lag for å starte telling</p>
              )}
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
