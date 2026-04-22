const herbs = [
  { 
    name: "Arruda", 
    use: "Proteção e limpeza espiritual",
    orixa: "Exu",
    emoji: "🌿",
    color: "bg-green-600/15 text-green-700 dark:text-green-400"
  },
  { 
    name: "Alecrim", 
    use: "Purificação e energia positiva",
    orixa: "Oxalá",
    emoji: "🌱",
    color: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
  },
  { 
    name: "Guiné", 
    use: "Afasta energias negativas",
    orixa: "Ogum",
    emoji: "🍃",
    color: "bg-lime-600/15 text-lime-700 dark:text-lime-400"
  },
];

const bathTypes = [
  { type: "Banho de Descarrego", desc: "Para limpar energias pesadas", emoji: "💧" },
  { type: "Banho de Energização", desc: "Para dar força e ânimo", emoji: "✨" },
  { type: "Banho de Atração", desc: "Para atrair coisas boas", emoji: "🌟" },
];

export function Herbs() {
  return (
    <section id="ervas" className="py-20 md:py-28 bg-gradient-earth">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-3">
            📖 Prévia do Material
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            <span className="text-gradient-warm">Ervas Sagradas</span> da Umbanda
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Suas crianças vão aprender sobre as plantas medicinais e seus poderes de cura.
            Veja alguns exemplos:
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3 max-w-4xl mx-auto mb-10">
          {herbs.map((herb) => (
            <div
              key={herb.name}
              className={`rounded-2xl border border-border p-6 shadow-card hover:-translate-y-1 transition-all text-center ${herb.color}`}
            >
              <div className="text-5xl mb-3">{herb.emoji}</div>
              <h4 className="font-display text-xl font-bold mb-2">{herb.name}</h4>
              <p className="text-sm mb-2">{herb.use}</p>
              <p className="text-xs font-semibold opacity-70">Orixá: {herb.orixa}</p>
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto mb-10">
          <h3 className="font-display text-2xl font-bold text-center text-foreground mb-6">
            🛁 Tipos de Banhos com Ervas
          </h3>
          <div className="grid gap-4 md:grid-cols-3">
            {bathTypes.map((bath) => (
              <div
                key={bath.type}
                className="rounded-2xl bg-card border border-border p-5 shadow-card text-center hover:-translate-y-1 transition-all"
              >
                <div className="text-4xl mb-2">{bath.emoji}</div>
                <h4 className="font-display font-bold text-foreground mb-1">{bath.type}</h4>
                <p className="text-xs text-muted-foreground">{bath.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-3xl mx-auto rounded-2xl bg-gradient-warm text-primary-foreground p-6 text-center shadow-card">
          <p className="font-display text-xl font-bold mb-2">+ Mais de 30 ervas sagradas!</p>
          <p className="text-sm opacity-90">Guia completo com fotos, usos, receitas de banhos e dinamicas práticas no material completo</p>
        </div>
      </div>
    </section>
  );
}
