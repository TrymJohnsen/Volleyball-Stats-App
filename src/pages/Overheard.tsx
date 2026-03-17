import { useState, useEffect, useCallback } from "react";
import { MessageCircle, Send, Quote } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface QuoteEntry {
  id: string;
  text: string;
  author: string;
  created_at: string;
}

const Overheard = () => {
  const [quotes, setQuotes] = useState<QuoteEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [newQuote, setNewQuote] = useState("");
  const [newAuthor, setNewAuthor] = useState("");

  const fetchQuotes = useCallback(async () => {
    const { data } = await supabase
      .from("quotes")
      .select("*")
      .order("created_at", { ascending: false });
    setQuotes((data as QuoteEntry[]) || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchQuotes();
  }, [fetchQuotes]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedQuote = newQuote.trim().slice(0, 280);
    const trimmedAuthor = newAuthor.trim().slice(0, 50) || "Anonym";
    if (!trimmedQuote) return;

    await supabase.from("quotes").insert({ text: trimmedQuote, author: trimmedAuthor });
    setNewQuote("");
    setNewAuthor("");
    fetchQuotes();
  };

  return (
    <div className="container py-8 pb-24">
      <div className="mb-2 flex items-center gap-3">
        <MessageCircle className="h-8 w-8 text-primary" />
        <h1 className="font-display text-3xl font-bold text-foreground">Saga Overhørt</h1>
      </div>
      <p className="mb-6 text-sm text-muted-foreground">
        Hørte du noe morsomt? Del det med resten! 🤫
      </p>

      {/* Submit form */}
      <form onSubmit={handleSubmit} className="mb-8 rounded-xl border border-border bg-card p-5 shadow-sm">
        <textarea
          placeholder="Skriv inn sitatet..."
          value={newQuote}
          onChange={(e) => setNewQuote(e.target.value.slice(0, 280))}
          maxLength={280}
          rows={3}
          className="mb-3 w-full resize-none rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Hvem sa det? (valgfritt)"
            value={newAuthor}
            onChange={(e) => setNewAuthor(e.target.value.slice(0, 50))}
            maxLength={50}
            className="flex-1 rounded-lg border border-input bg-background px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <button
            type="submit"
            disabled={!newQuote.trim()}
            className="flex items-center gap-2 rounded-lg bg-accent px-5 py-2 text-sm font-bold text-accent-foreground transition-all hover:bg-accent/90 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Send className="h-4 w-4" />
            Del
          </button>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">{newQuote.length}/280 tegn</p>
      </form>

      {/* Quotes list */}
      {loading ? (
        <p className="text-center text-sm text-muted-foreground">Laster sitater...</p>
      ) : (
        <div className="space-y-4">
          {quotes.map((q) => (
            <div
              key={q.id}
              className="group relative rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:border-primary/30 hover:shadow-md"
            >
              <Quote className="absolute right-4 top-4 h-6 w-6 text-primary/15" />
              <p className="mb-3 font-display text-lg font-semibold text-foreground leading-relaxed">
                &ldquo;{q.text}&rdquo;
              </p>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>— {q.author}</span>
                <span>
                  {new Date(q.created_at).toLocaleDateString("nb-NO", { day: "numeric", month: "short" })}{" "}
                  {new Date(q.created_at).toLocaleTimeString("nb-NO", { hour: "2-digit", minute: "2-digit" })}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && quotes.length === 0 && (
        <div className="py-12 text-center text-muted-foreground">
          <MessageCircle className="mx-auto mb-3 h-12 w-12 opacity-30" />
          <p className="font-display text-lg font-semibold">Ingen sitater ennå</p>
          <p className="text-sm">Vær den første til å dele!</p>
        </div>
      )}
    </div>
  );
};

export default Overheard;
