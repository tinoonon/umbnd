import materialImg from "@/assets/material-mockup.jpg";
import coloringImg from "@/assets/coloring-sample.jpg";
import storiesImg from "@/assets/stories-kids.jpg";
import { BookOpen, Palette, Users, Music, Leaf, Sparkles } from "lucide-react";

const items = [
  { icon: Users, title: "Dinâmicas em grupo", desc: "Brincadeiras que ensinam respeito, fé e união nos congás mirins.", iconBg: "bg-primary/15 text-primary" },
  { icon: BookOpen, title: "Histórias dos guias", desc: "Narrativas dos Caboclos, Pretos-Velhos e Erês em linguagem infantil.", iconBg: "bg-leaf/15 text-leaf" },
  { icon: Palette, title: "Desenhos para colorir", desc: "Pinturas dos guias, ervas, velas e símbolos da Umbanda.", iconBg: "bg-gold/25 text-clay" },
  { icon: Music, title: "Pontos cantados", desc: "Coletânea de pontos simples para crianças aprenderem cantando.", iconBg: "bg-clay/15 text-clay" },
  { icon: Leaf, title: "Conexão com a natureza", desc: "dinamicas sobre ervas sagradas, água e elementos da mata.", iconBg: "bg-leaf/15 text-leaf" },
  { icon: Sparkles, title: "Caridade e valores", desc: "Lições sobre o amor ao próximo, humildade e o bem-fazer.", iconBg: "bg-primary/15 text-primary" },
];

export function Content() {
  return (
    <section id="conteudo" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-3">
            O que você recebe
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            Um universo completo de <span className="text-gradient-warm">aprendizado</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Material cuidadosamente preparado para que crianças e adolescentes vivenciem a
            Umbanda com leveza, beleza e profundidade.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group rounded-2xl bg-card border border-border p-6 shadow-card hover:shadow-soft transition-all hover:-translate-y-1"
              >
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl mb-4 group-hover:scale-110 transition-transform ${item.iconBg}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2 rounded-3xl overflow-hidden shadow-card border border-border bg-card">
            <img src={materialImg} alt="Mockup dos materiais impressos" loading="lazy" width={1280} height={1280} className="w-full h-72 md:h-80 object-cover" />
            <div className="p-6">
              <h3 className="font-display text-2xl font-bold text-foreground">Material pronto para imprimir</h3>
              <p className="text-muted-foreground mt-2">Cards, fichas, jogos e desenhos em PDF de alta qualidade — basta imprimir e usar.</p>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-card border border-border bg-card">
            <img src={coloringImg} alt="Página de colorir" loading="lazy" width={1024} height={1024} className="w-full h-72 md:h-80 object-cover bg-cream" />
            <div className="p-6">
              <h3 className="font-display text-xl font-bold text-foreground">Páginas para colorir</h3>
              <p className="text-muted-foreground text-sm mt-2">Mais de 60 ilustrações originais.</p>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-card border border-border bg-card md:col-span-3">
            <div className="grid md:grid-cols-2">
              <img src={storiesImg} alt="Crianças ouvindo histórias" loading="lazy" width={1024} height={1024} className="w-full h-64 md:h-full object-cover" />
              <div className="p-8 flex flex-col justify-center bg-gradient-sunset">
                <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground">Histórias que encantam</h3>
                <p className="text-muted-foreground mt-3 leading-relaxed">
                  Contos dos Caboclos, Pretos-Velhos, Erês, Baianos e Boiadeiros —
                  a sabedoria dos guias da Umbanda contada de forma carinhosa para os pequenos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
