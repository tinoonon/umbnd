const orixas = [
  { name: "Oxalá", element: "Ar / Luz", color: "Branco", greeting: "Êpa Babá!", kid: "O pai amoroso de todos os Orixás", bg: "oklch(0.99 0.005 145)", fg: "oklch(0.25 0.08 150)", dot: "oklch(1 0 0)" },
  { name: "Ogum", element: "Ferro", color: "Vermelho/Azul", greeting: "Ogum Iê!", kid: "O guerreiro que abre todos os caminhos", bg: "oklch(0.55 0.18 25)", fg: "white", dot: "oklch(0.55 0.18 25)" },
  { name: "Oxóssi", element: "Matas", color: "Verde", greeting: "Okê Arô!", kid: "O caçador que conhece todas as plantas", bg: "oklch(0.55 0.14 145)", fg: "white", dot: "oklch(0.55 0.14 145)" },
  { name: "Xangô", element: "Fogo / Pedras", color: "Vermelho e Branco", greeting: "Kaô Kabecilê!", kid: "O juiz justo que sempre faz o certo", bg: "oklch(0.45 0.15 40)", fg: "white", dot: "oklch(0.55 0.18 35)" },
  { name: "Iansã", element: "Vento", color: "Laranja", greeting: "Eparrei Oyá!", kid: "A guerreira do vento e das tempestades", bg: "oklch(0.7 0.16 55)", fg: "oklch(0.25 0.08 150)", dot: "oklch(0.7 0.16 55)" },
  { name: "Iemanjá", element: "Mar", color: "Azul claro", greeting: "Odoyá!", kid: "A mãe do mar que cuida de todos", bg: "oklch(0.78 0.1 230)", fg: "oklch(0.2 0.08 240)", dot: "oklch(0.78 0.1 230)" },
  { name: "Oxum", element: "Rios e Cachoeiras", color: "Amarelo / Dourado", greeting: "Ora Iê Iê Ô!", kid: "A rainha das cachoeiras, cheia de amor", bg: "oklch(0.85 0.14 90)", fg: "oklch(0.28 0.08 150)", dot: "oklch(0.85 0.14 90)" },
  { name: "Nanã", element: "Lama / Chuva", color: "Lilás", greeting: "Saluba!", kid: "A avó sábia mais antiga de todas", bg: "oklch(0.55 0.12 310)", fg: "white", dot: "oklch(0.55 0.12 310)" },
  { name: "Omulu", element: "Terra", color: "Preto e Branco", greeting: "Atotô!", kid: "O curador misterioso que afasta doenças", bg: "oklch(0.3 0.04 80)", fg: "white", dot: "oklch(0.3 0.04 80)" },
  { name: "Ossaim", element: "Ervas", color: "Verde", greeting: "Ewé Ó!", kid: "O dono de todas as plantas medicinais", bg: "oklch(0.48 0.13 140)", fg: "white", dot: "oklch(0.48 0.13 140)" },
  { name: "Oxumaré", element: "Arco-íris", color: "Amarelo e Preto", greeting: "Arrobboboi!", kid: "O arco-íris que une céu e terra", bg: "oklch(0.7 0.18 80)", fg: "oklch(0.2 0.05 80)", dot: "oklch(0.7 0.18 80)" },
  { name: "Ibeji", element: "Brincadeiras", color: "Azul e Vermelho", greeting: "Bejada!", kid: "Os gêmeos divinos que adoram brincar", bg: "oklch(0.78 0.12 350)", fg: "oklch(0.25 0.08 150)", dot: "oklch(0.78 0.12 350)" },
];

export function Orixas() {
  return (
    <section id="orixas" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-leaf mb-3">
            📖 Prévia do Material
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            Os <span className="text-gradient-warm">12 Orixás</span> da Umbanda
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Suas crianças vão conhecer todos os Orixás com fichas coloridas, histórias e dinamicas.
            Veja alguns exemplos:
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {orixas.slice(0, 5).map((o) => (
            <div
              key={o.name}
              className="rounded-2xl overflow-hidden border border-border shadow-card hover:shadow-soft hover:-translate-y-1 transition-all bg-card"
            >
              <div
                className="p-5 relative"
                style={{ backgroundColor: o.bg, color: o.fg }}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl font-bold">{o.name}</h3>
                </div>
                <p className="text-xs italic opacity-90 mt-1">✨ {o.greeting}</p>
              </div>
              <div className="p-5 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Elemento</span>
                  <span className="font-semibold text-foreground">{o.element}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Cor</span>
                  <span className="font-semibold text-foreground">{o.color}</span>
                </div>
                <p className="text-sm text-foreground/80 pt-2 border-t border-border leading-relaxed">
                  {o.kid}
                </p>
              </div>
            </div>
          ))}
          <div className="rounded-2xl overflow-hidden border-2 border-gold/40 shadow-card bg-gradient-warm text-primary-foreground flex flex-col items-center justify-center text-center p-8 md:col-span-2 lg:col-span-3">
            <p className="font-display text-4xl font-bold mb-3">+7 Orixás</p>
            <p className="text-lg mb-2">Iemanjá • Oxum • Nanã • Omulu • Ossaim • Oxumaré • Ibeji</p>
            <p className="text-sm opacity-90">Todos com fichas completas, histórias, desenhos para colorir e dinamicas no material</p>
          </div>
        </div>
      </div>
    </section>
  );
}
