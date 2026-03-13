import heroImage from "@/assets/hero-volleyball.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Calendar, MapPin, Users } from "lucide-react";

const Index = () => {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[400px] overflow-hidden">
        <img
          src={heroImage}
          alt="Volleyballspillere i aksjon"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />
        <div className="relative z-10 flex h-full flex-col items-center justify-end pb-12 text-center">
          <h1 className="font-display text-4xl font-black tracking-tight text-primary-foreground md:text-6xl">
            Volleyballtreffet 2026
          </h1>
          <p className="mt-2 font-display text-lg font-medium text-primary-foreground/80 md:text-xl">
            Sagavoll Folkehøyskole
          </p>
          <div className="mt-6 flex gap-3">
            <Button asChild size="lg" className="bg-accent text-accent-foreground font-display font-bold hover:bg-accent/90 transition-transform hover:scale-105 active:scale-95">
              <Link to="/schedule">Se kampoppsett</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 bg-primary-foreground/10 text-primary-foreground backdrop-blur hover:bg-primary-foreground/20 font-display">
              <Link to="/gallery">Bilder</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Info cards */}
      <section className="container py-12">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { icon: Calendar, title: "Når?", text: "14.–16. mars 2026" },
            { icon: MapPin, title: "Hvor?", text: "Sagavoll Folkehøyskole, Gvarv" },
            { icon: Users, title: "For hvem?", text: "Alle folkehøyskolelag er velkomne!" },
          ].map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="flex items-start gap-4 rounded-xl bg-card p-6 shadow-sm border border-border animate-bounce-in"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-bold text-foreground">{title}</h3>
                <p className="text-sm text-muted-foreground">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery preview */}
      <section className="container pb-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-foreground">Fra tidligere treff</h2>
          <Link to="/gallery" className="text-sm font-semibold text-accent hover:underline">
            Se alle →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {[gallery1, gallery2, gallery3].map((src, i) => (
            <div key={i} className="overflow-hidden rounded-xl">
              <img
                src={src}
                alt={`Bilde fra volleyballtreffet ${i + 1}`}
                className="aspect-square w-full object-cover transition-transform hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Index;
