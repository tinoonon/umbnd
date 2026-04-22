const offerings = [
  { 
    orixa: "Oxalá", 
    offering: "Água, arroz com leite, flores brancas",
    meaning: "Pureza e paz",
    emoji: "🤍",
    color: "bg-white/80 text-slate-700 border-slate-200"
  },
  { 
    orixa: "Iemanjá", 
    offering: "Rosas brancas, perfumes, espelhos",
    meaning: "Amor e gratidão à mãe das águas",
    emoji: "🌊",
    color: "bg-blue-100/80 text-blue-800 border-blue-200"
  },
  { 
    orixa: "Oxum", 
    offering: "Mel, flores amarelas, espelho dourado",
    meaning: "Doçura e beleza",
    emoji: "💛",
    color: "bg-yellow-100/80 text-yellow-800 border-yellow-200"
  },
];

export function Offerings() {
  return (
    <section id="oferendas" className="py-20 md:py-28 bg-gradient-earth">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-3">
            📖 Prévia do Material
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            <span className="text-gradient-warm">Oferendas</span> e seus significados
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Suas crianças vão entender o que são oferendas e por que fazemos com respeito e amor.
            Veja alguns exemplos:
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3 max-w-4xl mx-auto mb-8">
          {offerings.map((item) => (
            <div
              key={item.orixa}
              className={`rounded-2xl border-2 p-6 shadow-card hover:-translate-y-1 transition-all ${item.color}`}
            >
              <div className="text-4xl mb-3 text-center">{item.emoji}</div>
              <h4 className="font-display text-xl font-bold mb-3 text-center">{item.orixa}</h4>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="font-semibold">Oferenda: </span>
                  <span>{item.offering}</span>
                </div>
                <div className="pt-2 border-t border-current/20">
                  <span className="italic">💚 {item.meaning}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto rounded-2xl bg-gradient-warm text-primary-foreground p-6 text-center shadow-card">
          <p className="font-display text-xl font-bold mb-2">+ Oxóssi, Pretos-Velhos, Erês e muito mais!</p>
          <p className="text-sm opacity-90">Todas as oferendas explicadas com dinamicas práticas e desenhos no material completo</p>
        </div>
      </div>
    </section>
  );
}
