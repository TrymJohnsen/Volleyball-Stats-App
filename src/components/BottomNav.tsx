import { Link, useLocation } from "react-router-dom";
import { Home, Calendar, Trophy, Image, MessageCircle } from "lucide-react";

const navItems = [
  { to: "/", icon: Home, label: "Hjem" },
  { to: "/schedule", icon: Calendar, label: "Kamper" },
  { to: "/stats", icon: Trophy, label: "Stats" },
  { to: "/gallery", icon: Image, label: "Bilder" },
  { to: "/overheard", icon: MessageCircle, label: "Overhørt" },
];

const BottomNav = () => {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card shadow-lg md:hidden">
      <div className="flex items-center justify-around py-2">
        {navItems.map(({ to, icon: Icon, label }) => {
          const active = location.pathname === to;
          return (
            <Link
              key={to}
              to={to}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 text-xs font-medium transition-colors ${
                active ? "text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className={`h-5 w-5 ${active ? "text-accent" : ""}`} />
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
