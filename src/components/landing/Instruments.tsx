import { Drum, Music, Bell } from "lucide-react";

const instruments = [
  { 
    icon: Drum, 
    name: "Atabaque", 
    desc: "O tambor sagrado feito de madeira e couro",
    kid: "O tambor que 'conversa' com os Orixás",
    color: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
    iconBg: "bg-amber-500/20"
  },
  { 
    icon: Bell, 
    name: "Agogô", 
    desc: "Sino de ferro duplo com som metálico",
    kid: "A campainha que chama os guias",
    color: "bg-slate-500/15 text-slate-700 dark:text-slate-400",
    iconBg: "bg-slate-500/20"
  },
  { 
    icon: Bell, 
    name: "Adjá", 
    desc: "Sino pequeno de metal usado na gira",
    kid: "O sininho que o médium usa na gira",
    color: "bg-yellow-500/15 text-yellow-700 dark:text-yellow-400",
    iconBg: "bg-yellow-500/20"
  },
];

export function Instruments() {
  return (
    <section id="instrumentos" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-3">
            📖 Prévia do Material
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            <span className="text-gradient-warm">Instrumentos</span> sagrados
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Suas crianças vão aprender sobre os instrumentos que conectam o terreiro aos Orixás.
            Veja alguns exemplos:
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3 max-w-4xl mx-auto mb-8">
          {instruments.map((instrument) => {
            const Icon = instrument.icon;
            return (
              <div
                key={instrument.name}
                className={`rounded-2xl border border-border p-6 shadow-card hover:-translate-y-1 transition-all ${instrument.color}`}
              >
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl mb-4 ${instrument.iconBg}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h4 className="font-display text-xl font-bold mb-2">{instrument.name}</h4>
                <p className="text-sm opacity-90 mb-2">{instrument.desc}</p>
                <p className="text-xs italic opacity-80">💚 {instrument.kid}</p>
              </div>
            );
          })}
        </div>

        <div className="max-w-3xl mx-auto rounded-2xl bg-gradient-warm text-primary-foreground p-6 text-center shadow-card">
          <p className="font-display text-xl font-bold mb-2">+ Maracá, Viola e muito mais!</p>
          <p className="text-sm opacity-90">Todos os instrumentos com dinamicas musicais e desenhos para colorir no material completo</p>
        </div>
      </div>
    </section>
  );
}
