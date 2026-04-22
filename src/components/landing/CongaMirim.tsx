import { Users, BookOpen, Music, Heart } from "lucide-react";

const features = [
  { 
    icon: Users, 
    title: "Quem participa?", 
    desc: "Crianças de 6 a 17 anos que querem aprender a tradição",
    iconBg: "bg-primary/15 text-primary"
  },
  { 
    icon: BookOpen, 
    title: "O que aprendem?", 
    desc: "Pontos cantados, histórias dos guias, ervas e natureza",
    iconBg: "bg-leaf/15 text-leaf"
  },
  { 
    icon: Music, 
    title: "Como participam?", 
    desc: "Aprendem com respeito, alegria e participação ativa",
    iconBg: "bg-gold/25 text-clay"
  },
  { 
    icon: Heart, 
    title: "Roupa do congá", 
    desc: "Geralmente branco (cor de Oxalá) para os iniciantes",
    iconBg: "bg-clay/15 text-clay"
  },
];

export function CongaMirim() {
  return (
    <section id="conga-mirim" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-3">
            📖 Prévia do Material
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            O <span className="text-gradient-warm">Congá Mirim</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Suas crianças vão entender como funciona um grupo mirim no terreiro.
            Veja o que está incluído:
          </p>
        </div>

        <div className="max-w-3xl mx-auto mb-10 rounded-3xl bg-gradient-earth border border-border p-8 shadow-card">
          <h3 className="font-display text-2xl font-bold text-foreground mb-3 text-center">
            🌟 O que é um Congá Mirim?
          </h3>
          <p className="text-foreground/80 leading-relaxed text-center">
            É o grupo de crianças e jovens que aprendem a tradição da Umbanda no terreiro,
            com dinamicas especiais, respeito e muita alegria!
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 max-w-4xl mx-auto mb-8">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-card border border-border p-6 shadow-card hover:-translate-y-1 transition-all"
              >
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl mb-4 ${item.iconBg}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h4 className="font-display text-lg font-bold text-foreground mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="max-w-3xl mx-auto rounded-2xl bg-gradient-warm text-primary-foreground p-6 text-center shadow-card">
          <p className="font-display text-xl font-bold mb-2">+ Guia completo para dirigentes mirins!</p>
          <p className="text-sm opacity-90">Como organizar um congá mirim, dinamicas práticas e dinâmicas de grupo no material completo</p>
        </div>
      </div>
    </section>
  );
}
