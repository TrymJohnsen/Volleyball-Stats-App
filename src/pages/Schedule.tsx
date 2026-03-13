const matches = [
  {
    day: "Lørdag 14. mars",
    games: [
      { time: "10:00", team1: "Sagavoll", team2: "Ringerike FHS", court: "Bane 1", live: true },
      { time: "10:00", team1: "Elverum FHS", team2: "Nordfjordeid FHS", court: "Bane 2", live: false },
      { time: "11:30", team1: "Voss FHS", team2: "Sagavoll", court: "Bane 1", live: false },
      { time: "11:30", team1: "Ringerike FHS", team2: "Toneheim FHS", court: "Bane 2", live: false },
      { time: "13:00", team1: "Nordfjordeid FHS", team2: "Voss FHS", court: "Bane 1", live: false },
      { time: "13:00", team1: "Toneheim FHS", team2: "Elverum FHS", court: "Bane 2", live: false },
    ],
  },
  {
    day: "Søndag 15. mars",
    games: [
      { time: "09:00", team1: "Semifinale 1", team2: "TBD", court: "Bane 1", live: false },
      { time: "09:00", team1: "Semifinale 2", team2: "TBD", court: "Bane 2", live: false },
      { time: "11:00", team1: "Bronsefinale", team2: "TBD", court: "Bane 2", live: false },
      { time: "12:00", team1: "🏆 Finale", team2: "TBD", court: "Bane 1", live: false },
    ],
  },
];

const Schedule = () => (
  <div className="container py-8">
    <h1 className="mb-6 font-display text-3xl font-black text-foreground">Kampoppsett</h1>
    <div className="space-y-8">
      {matches.map(({ day, games }) => (
        <div key={day}>
          <h2 className="mb-3 font-display text-lg font-bold text-primary">{day}</h2>
          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary">
                  <th className="px-4 py-3 text-left font-display font-semibold text-foreground">Tid</th>
                  <th className="px-4 py-3 text-left font-display font-semibold text-foreground">Kamp</th>
                  <th className="hidden px-4 py-3 text-left font-display font-semibold text-foreground sm:table-cell">Bane</th>
                </tr>
              </thead>
              <tbody>
                {games.map((game, i) => (
                  <tr key={i} className={`border-b border-border last:border-0 ${i % 2 === 1 ? "bg-secondary/50" : ""}`}>
                    <td className="whitespace-nowrap px-4 py-3 font-medium text-foreground">
                      <div className="flex items-center gap-2">
                        {game.live && (
                          <span className="h-2.5 w-2.5 rounded-full bg-accent animate-pulse" title="Live nå" />
                        )}
                        {game.time}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-foreground">
                      <span className="font-semibold">{game.team1}</span>
                      <span className="mx-2 text-muted-foreground">vs</span>
                      <span className="font-semibold">{game.team2}</span>
                    </td>
                    <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell">{game.court}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default Schedule;
