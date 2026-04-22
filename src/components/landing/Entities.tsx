import { Flame, Moon, Leaf, Heart, Star, Sparkles } from "lucide-react";

const leftEntities = [
  { 
    icon: Flame, 
    name: "Exus", 
    desc: "Os guardiões dos caminhos e portões, trabalham com força e proteção.",
    greeting: "Laroiê!",
    color: "bg-red-500/15 text-red-700 dark:text-red-400",
    iconBg: "bg-red-500/20"
  },
  { 
    icon: Moon, 
    name: "Pombagiras", 
    desc: "As guardiãs femininas, trabalham com amor, beleza e força feminina.",
    greeting: "Laroiê Bombogira!",
    color: "bg-pink-500/15 text-pink-700 dark:text-pink-400",
    iconBg: "bg-pink-500/20"
  },
  { 
    icon: Star, 
    name: "Exus Mirins", 
    desc: "Os guardiões jovens que protegem as crianças com alegria.",
    greeting: "Laroiê Mirim!",
    color: "bg-orange-500/15 text-orange-700 dark:text-orange-400",
    iconBg: "bg-orange-500/20"
  },
];

const rightEntities = [
  { 
    icon: Leaf, 
    name: "Caboclos", 
    desc: "Os espíritos indígenas sábios das matas, trazem cura e força.",
    greeting: "Okê Caboclo!",
    color: "bg-green-600/15 text-green-700 dark:text-green-400",
    iconBg: "bg-green-600/20"
  },
  { 
    icon: Heart, 
    name: "Pretos-Velhos", 
    desc: "Os avós espirituais cheios de sabedoria, amor e paciência.",
    greeting: "Adorei as Almas!",
    color: "bg-purple-500/15 text-purple-700 dark:text-purple-400",
    iconBg: "bg-purple-500/20"
  },
  { 
    icon: Sparkles, 
    name: "Erês (Crianças)", 
    desc: "Os espíritos de crianças que trazem alegria, pureza e brincadeira.",
    greeting: "Oni Beijada!",
    color: "bg-blue-500/15 text-blue-700 dark:text-blue-400",
    iconBg: "bg-blue-500/20"
  },
  { 
    icon: Star, 
    name: "Baianos", 
    desc: "Os espíritos alegres do nordeste que trazem festa e proteção.",
    greeting: "Ê Baiano!",
    color: "bg-yellow-500/15 text-yellow-700 dark:text-yellow-400",
    iconBg: "bg-yellow-500/20"
  },
  { 
    icon: Leaf, 
    name: "Boiadeiros", 
    desc: "Os espíritos do sertão que trabalham com força e honestidade.",
    greeting: "Ê Boiadeiro!",
    color: "bg-amber-600/15 text-amber-700 dark:text-amber-400",
    iconBg: "bg-amber-600/20"
  },
  { 
    icon: Heart, 
    name: "Marinheiros", 
    desc: "Os espíritos do mar que trazem alegria e proteção nas águas.",
    greeting: "Ê Marinheiro!",
    color: "bg-cyan-500/15 text-cyan-700 dark:text-cyan-400",
    iconBg: "bg-cyan-500/20"
  },
];

export function Entities() {
  return (
    <section id="entidades" className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-3">
            📖 Prévia do Material
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            As <span className="text-gradient-warm">entidades</span> da Umbanda
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Suas crianças vão aprender sobre os guardiões e guias de forma respeitosa e amorosa.
            Veja o que está incluído:
          </p>
        </div>

        <div className="max-w-5xl mx-auto space-y-12">
          {/* Entidades de Esquerda (Guardiões) */}
          <div>
            <div className="text-center mb-8">
              <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
                🔥 Guardiões (Esquerda)
              </h3>
              <p className="text-muted-foreground">
                Trabalham na proteção, limpeza espiritual e abertura de caminhos
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {leftEntities.map((entity) => {
                const Icon = entity.icon;
                return (
                  <div
                    key={entity.name}
                    className={`rounded-2xl border border-border p-6 shadow-card hover:-translate-y-1 transition-all ${entity.color}`}
                  >
                    <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl mb-4 ${entity.iconBg}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <h4 className="font-display text-xl font-bold mb-1">{entity.name}</h4>
                    <p className="text-xs italic opacity-80 mb-3">✨ {entity.greeting}</p>
                    <p className="text-sm leading-relaxed opacity-90">{entity.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Entidades de Direita (Guias) */}
          <div>
            <div className="text-center mb-8">
              <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
                ✨ Guias de Luz (Direita)
              </h3>
              <p className="text-muted-foreground">
                Trabalham na cura, aconselhamento e evolução espiritual
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {rightEntities.map((entity) => {
                const Icon = entity.icon;
                return (
                  <div
                    key={entity.name}
                    className={`rounded-2xl border border-border p-6 shadow-card hover:-translate-y-1 transition-all ${entity.color}`}
                  >
                    <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl mb-4 ${entity.iconBg}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <h4 className="font-display text-xl font-bold mb-1">{entity.name}</h4>
                    <p className="text-xs italic opacity-80 mb-3">✨ {entity.greeting}</p>
                    <p className="text-sm leading-relaxed opacity-90">{entity.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 max-w-3xl mx-auto rounded-2xl bg-gradient-earth border border-border p-6 text-center">
          <p className="text-sm text-muted-foreground leading-relaxed">
            💚 <strong className="text-foreground">Importante:</strong> Na Umbanda, todas as entidades trabalham com amor e luz.
            Os termos "esquerda" e "direita" se referem apenas às diferentes formas de trabalho espiritual,
            sempre com respeito e caridade.
          </p>
        </div>
      </div>
    </section>
  );
}
