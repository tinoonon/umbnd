import { Cross, Drum, Sparkles, Home, CircleDot, Bell } from "lucide-react";

const symbols = [
  { icon: Cross, name: "Cruz da Umbanda", desc: "A ponte que une o mundo material e o espiritual." },
  { icon: CircleDot, name: "Ponto Riscado", desc: "A 'assinatura' mágica de cada guia, feita com pemba." },
  { icon: Sparkles, name: "Pemba", desc: "O giz branco sagrado usado para riscar os pontos." },
  { icon: Home, name: "Congá", desc: "O altar do terreiro — a 'casinha' dos Orixás." },
  { icon: Drum, name: "Atabaques", desc: "Os tambores sagrados que conversam com os guias." },
  { icon: Bell, name: "Adjá", desc: "O sininho que ajuda a chamar as entidades na gira." },
];

const elements = [
  { emoji: "🌬️", name: "Ar", orixas: "Oxalá, Iansã", lesson: "Respirar fundo traz paz" },
  { emoji: "💧", name: "Água doce", orixas: "Oxum, Oxumaré", lesson: "A água limpa o corpo e a alma" },
  { emoji: "🌊", name: "Mar", orixas: "Iemanjá", lesson: "O mar guarda histórias e sabedoria" },
  { emoji: "🔥", name: "Fogo", orixas: "Xangô, Iansã", lesson: "O fogo transforma e renova" },
  { emoji: "🌱", name: "Mata", orixas: "Oxóssi, Ossaim", lesson: "A natureza cura e nos sustenta" },
  { emoji: "⛰️", name: "Pedras", orixas: "Xangô", lesson: "A justiça é firme como uma rocha" },
  { emoji: "🌿", name: "Ervas", orixas: "Ossaim", lesson: "As plantas têm poderes de cura" },
  { emoji: "🌍", name: "Terra", orixas: "Omulu, Nanã", lesson: "A terra é a nossa grande mãe" },
];

export function Symbols() {
  return (
    <section id="simbolos" className="py-20 md:py-28 bg-gradient-earth">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-3">
            📖 Prévia do Material
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            <span className="text-gradient-warm">Símbolos</span> e elementos da natureza
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Suas crianças vão aprender sobre os símbolos sagrados e elementos da natureza.
            Veja alguns exemplos:
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-14">
          {symbols.slice(0, 4).map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.name} className="rounded-2xl bg-card border border-border p-6 shadow-card hover:-translate-y-1 transition-all">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary mb-3">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-1">{s.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
          <div className="rounded-2xl bg-gradient-warm text-primary-foreground p-6 flex flex-col items-center justify-center text-center shadow-card lg:col-span-2">
            <p className="font-display text-2xl font-bold mb-2">+ Muito mais!</p>
            <p className="text-sm opacity-90">Atabaques, Adjá e todos os símbolos com dinamicas práticas no material completo</p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto">
          <h3 className="font-display text-2xl md:text-3xl font-bold text-center text-foreground mb-8">
            🌿 Os elementos da natureza e os Orixás
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {elements.slice(0, 4).map((e) => (
              <div key={e.name} className="rounded-2xl bg-card border border-border p-5 shadow-card text-center hover:-translate-y-1 transition-all">
                <div className="text-4xl mb-2">{e.emoji}</div>
                <h4 className="font-display font-bold text-foreground">{e.name}</h4>
                <p className="text-xs text-primary font-semibold mt-1">{e.orixas}</p>
                <p className="text-xs text-muted-foreground italic mt-2">"{e.lesson}"</p>
              </div>
            ))}
            <div className="rounded-2xl bg-gradient-warm text-primary-foreground p-5 flex flex-col items-center justify-center text-center shadow-card lg:col-span-4">
              <p className="font-display text-xl font-bold mb-1">+4 elementos</p>
              <p className="text-xs opacity-90">Mata, Pedras, Ervas e Terra com dinamicas sobre conexão com a natureza</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
