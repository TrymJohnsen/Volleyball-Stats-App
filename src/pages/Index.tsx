import { Link } from "react-router-dom";
import { MessageCircle, BarChart3, Flame } from "lucide-react";

const Index = () => {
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

      {/* Navigation cards */}
      <div className="grid gap-4 md:grid-cols-2 max-w-xl mx-auto">
        <Link
          to="/overheard"
          className="group flex items-start gap-4 rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
            <MessageCircle className="h-6 w-6" />
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-foreground">Saga Overhørt</h2>
            <p className="text-xs text-muted-foreground">Hørte du noe morsomt? Del det med resten 🤫</p>
          </div>
        </Link>

        <Link
          to="/stats"
          className="group flex items-start gap-4 rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent/20">
            <BarChart3 className="h-6 w-6" />
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-foreground">Fun Stats</h2>
            <p className="text-xs text-muted-foreground">Stem, legg til lag, og se hvem som vinner 🏆</p>
          </div>
        </Link>
      </div>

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
