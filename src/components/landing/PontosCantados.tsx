import { Music, Heart, Sparkles } from "lucide-react";

const pontos = [
  { 
    title: "Ponto de Abertura", 
    preview: "Ogum, Ogum Iara / Ogum Iara ô...",
    type: "Abertura da Gira",
    icon: Sparkles,
    color: "bg-red-500/15 text-red-700 dark:text-red-400",
    iconBg: "bg-red-500/20"
  },
  { 
    title: "Ponto de Oxalá", 
    preview: "Salve o Rei Oxalá / Pai de todos nós...",
    type: "Saudação aos Orixás",
    icon: Heart,
    color: "bg-blue-500/15 text-blue-700 dark:text-blue-400",
    iconBg: "bg-blue-500/20"
  },
  { 
    title: "Ponto de Preto-Velho", 
    preview: "Quando eu venho de Aruanda / Venho devagar...",
    type: "Chamada de Entidades",
    icon: Music,
    color: "bg-purple-500/15 text-purple-700 dark:text-purple-400",
    iconBg: "bg-purple-500/20"
  },
];

export function PontosCantados() {
  return (
    <section id="pontos-cantados" className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-3">
            📖 Prévia do Material
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            <span className="text-gradient-warm">Pontos Cantados</span> para crianças
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Suas crianças vão aprender as músicas sagradas da Umbanda de forma simples e divertida.
            Veja alguns exemplos:
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3 max-w-4xl mx-auto mb-8">
          {pontos.map((ponto) => {
            const Icon = ponto.icon;
            return (
              <div
                key={ponto.title}
                className={`rounded-2xl border border-border p-6 shadow-card hover:-translate-y-1 transition-all ${ponto.color}`}
              >
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl mb-4 ${ponto.iconBg}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h4 className="font-display text-xl font-bold mb-2">{ponto.title}</h4>
                <p className="text-xs uppercase font-semibold opacity-70 mb-3">{ponto.type}</p>
                <p className="text-sm italic opacity-90">"{ponto.preview}"</p>
              </div>
            );
          })}
        </div>

        <div className="max-w-3xl mx-auto rounded-2xl bg-gradient-earth border border-border p-6 shadow-card mb-8">
          <div className="flex items-start gap-4">
            <Music className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-display text-xl font-bold text-foreground mb-2">
                🎵 O que são Pontos Cantados?
              </h3>
              <p className="text-foreground/80 leading-relaxed text-sm">
                São as músicas sagradas da Umbanda! Cada ponto tem um significado especial e serve para
                chamar os guias, saudar os Orixás ou agradecer. As crianças aprendem cantando e se divertindo!
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto rounded-2xl bg-gradient-warm text-primary-foreground p-6 text-center shadow-card">
          <p className="font-display text-xl font-bold mb-2">+ Mais de 50 pontos cantados!</p>
          <p className="text-sm opacity-90">Pontos de abertura, saudação, trabalho e encerramento + partituras simples no material completo</p>
        </div>
      </div>
    </section>
  );
}
