import { Heart, Users, Hand, Sparkles } from "lucide-react";

const rules = [
  { 
    icon: Heart, 
    title: "Respeito aos mais velhos", 
    desc: "Sempre pedir bênção e ouvir com atenção os ensinamentos",
    iconBg: "bg-primary/15 text-primary"
  },
  { 
    icon: Users, 
    title: "Silêncio nos momentos sagrados", 
    desc: "Durante a incorporação e trabalhos espirituais, ficar em silêncio",
    iconBg: "bg-leaf/15 text-leaf"
  },
  { 
    icon: Hand, 
    title: "Como pedir bênção", 
    desc: "Juntar as mãos, fazer reverência e dizer 'Saravá' ou 'Salve'",
    iconBg: "bg-gold/25 text-clay"
  },
  { 
    icon: Sparkles, 
    title: "Participação com alegria", 
    desc: "Cantar os pontos, bater palmas e participar com o coração",
    iconBg: "bg-clay/15 text-clay"
  },
];

export function Behavior() {
  return (
    <section id="comportamento" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-3">
            📖 Prévia do Material
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            <span className="text-gradient-warm">Comportamento</span> no terreiro
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Suas crianças vão aprender como se comportar com respeito e amor no terreiro.
            Veja alguns exemplos:
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 max-w-4xl mx-auto mb-10">
          {rules.map((rule) => {
            const Icon = rule.icon;
            return (
              <div
                key={rule.title}
                className="rounded-2xl bg-card border border-border p-6 shadow-card hover:-translate-y-1 transition-all"
              >
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl mb-4 ${rule.iconBg}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h4 className="font-display text-lg font-bold text-foreground mb-2">{rule.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{rule.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="max-w-3xl mx-auto rounded-2xl bg-gradient-earth border border-border p-8 shadow-card mb-8">
          <h3 className="font-display text-2xl font-bold text-foreground mb-4 text-center">
            👕 Roupa no Terreiro
          </h3>
          <div className="space-y-3 text-foreground/80">
            <p className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Usar roupas brancas ou claras (cor de Oxalá)</span>
            </p>
            <p className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Evitar roupas muito curtas ou decotadas</span>
            </p>
            <p className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Tirar sapatos em alguns momentos sagrados</span>
            </p>
            <p className="flex items-start gap-2">
              <span className="text-primary font-bold">•</span>
              <span>Usar as guias (colares) com respeito e cuidado</span>
            </p>
          </div>
        </div>

        <div className="max-w-3xl mx-auto rounded-2xl bg-gradient-warm text-primary-foreground p-6 text-center shadow-card">
          <p className="font-display text-xl font-bold mb-2">+ Guia completo de etiqueta!</p>
          <p className="text-sm opacity-90">Todas as regras de comportamento, saudações e condutas com dinamicas práticas no material completo</p>
        </div>
      </div>
    </section>
  );
}
