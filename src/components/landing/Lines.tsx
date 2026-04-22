const lines = [
  { num: 1, name: "Oxalá", orixa: "Orixalá", color: "oklch(0.99 0.005 145)", text: "oklch(0.28 0.08 150)", desc: "Fé, paz, luz divina e criação", greeting: "Êpa Babá!" },
  { num: 2, name: "Iemanjá", orixa: "Iemanjá", color: "oklch(0.92 0.06 230)", text: "oklch(0.25 0.08 240)", desc: "Águas, amor materno e família", greeting: "Odoyá!" },
  { num: 3, name: "Ogum", orixa: "Ogum", color: "oklch(0.55 0.18 25)", text: "white", desc: "Força, proteção e abertura de caminhos", greeting: "Ogum Iê!" },
  { num: 4, name: "Oxóssi", orixa: "Oxóssi", color: "oklch(0.55 0.14 145)", text: "white", desc: "Matas, caboclos, cura e fartura", greeting: "Okê Arô!" },
  { num: 5, name: "Xangô", orixa: "Xangô", color: "oklch(0.45 0.15 40)", text: "white", desc: "Justiça, lei e equilíbrio", greeting: "Kaô Kabecilê!" },
  { num: 6, name: "Yorimá", orixa: "Pretos-Velhos", color: "oklch(0.32 0.06 80)", text: "white", desc: "Linha das Almas, sabedoria ancestral", greeting: "Adorei as Almas!" },
  { num: 7, name: "Yori", orixa: "Erês / Crianças", color: "oklch(0.85 0.12 60)", text: "oklch(0.28 0.08 150)", desc: "Linha das Crianças, pureza e alegria", greeting: "Oni Beijada!" },
];

export function Lines() {
  return (
    <section id="linhas" className="py-20 md:py-28 bg-gradient-earth">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-secondary mb-3">
            📖 Prévia do Material
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            As <span className="text-gradient-warm">7 Linhas</span> da Umbanda
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Suas crianças vão aprender sobre as 7 Linhas tradicionais com cards coloridos,
            dinamicas e dinâmicas. Veja uma amostra:
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {lines.slice(0, 3).map((line) => (
            <div
              key={line.name}
              className="group relative rounded-2xl p-6 shadow-card border border-border/40 overflow-hidden hover:-translate-y-1 transition-all"
              style={{ backgroundColor: line.color, color: line.text }}
            >
              <div className="absolute top-3 right-3 text-6xl font-display font-bold opacity-20">
                {String(line.num).padStart(2, "0")}
              </div>
              <div className="relative z-10">
                <div
                  className="h-12 w-12 rounded-full flex items-center justify-center mb-4 backdrop-blur-sm border-2"
                  style={{
                    borderColor: line.text === "white" ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.15)",
                    backgroundColor: line.text === "white" ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.4)",
                  }}
                >
                  <span className="font-display text-xl font-bold">{line.name[0]}</span>
                </div>
                <h3 className="font-display text-2xl font-bold mb-1">{line.name}</h3>
                <p className="text-xs font-semibold opacity-80 uppercase tracking-wider mb-2">
                  {line.orixa}
                </p>
                <p className="text-sm opacity-90 mb-3">{line.desc}</p>
                <p className="text-xs italic opacity-75">✨ {line.greeting}</p>
              </div>
            </div>
          ))}
          <div className="rounded-2xl p-6 bg-gradient-warm text-primary-foreground flex flex-col items-center justify-center text-center shadow-card">
            <p className="font-display text-3xl font-bold mb-2">+4</p>
            <p className="text-sm opacity-90">Mais 4 linhas completas com dinamicas, desenhos e dinâmicas no material</p>
          </div>
        </div>

        <p className="text-center text-sm text-muted-foreground mt-8 max-w-2xl mx-auto">
          ✨ No material completo: cards de todas as 7 linhas + dinamicas + jogos educativos
        </p>
      </div>
    </section>
  );
}
