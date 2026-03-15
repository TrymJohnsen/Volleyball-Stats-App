import { Link, useLocation } from "react-router-dom";

const navItems = [
  { to: "/", label: "Hjem" },
  { to: "/overheard", label: "Overhørt" },
  { to: "/stats", label: "Stats" },
];

const TopNav = () => {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 hidden border-b border-border bg-card/95 backdrop-blur md:block">
      <div className="container flex h-14 items-center justify-between">
        <Link to="/" className="font-display text-lg font-bold text-foreground">
          Holy <span className="text-accent">Gossip</span>
        </Link>
        <nav className="flex gap-1">
          {navItems.map(({ to, label }) => {
            const active = location.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className={`rounded-lg px-4 py-2 font-display text-sm font-semibold transition-all ${
                  active
                    ? "bg-accent text-accent-foreground"
                    : "text-foreground hover:bg-secondary"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default TopNav;
