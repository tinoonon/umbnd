import { Star, Quote } from "lucide-react";

const items = [
  { name: "Mãe Iara", role: "Dirigente de terreiro — RJ", text: "Material maravilhoso! As crianças do nosso congá ficaram encantadas. Aprendem brincando e respeitando a tradição.", stars: 5 },
  { name: "Camila Souza", role: "Mãe de duas crianças — SP", text: "Minha filha adora colorir os Orixás e me pede para contar as histórias. Vale cada centavo.", stars: 5 },
  { name: "Pai Júlio de Oxalá", role: "Babalorixá — MG", text: "Estava precisando de algo assim para o nosso grupo mirim. dinamicas organizadas, lindas e com muito axé.", stars: 5 },
  { name: "Renata Lima", role: "Professora de catequese umbandista", text: "As dinâmicas são incríveis e fáceis de aplicar. Recomendo para qualquer terreiro com crianças.", stars: 5 },
];

export function Testimonials() {
  return (
    <section id="depoimentos" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-3">
            Quem já usa, recomenda
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            Famílias e terreiros <span className="text-gradient-warm">apaixonados</span>
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {items.map((t) => (
            <div key={t.name} className="rounded-2xl bg-card border border-border p-6 shadow-card hover:shadow-soft transition-all relative">
              <Quote className="absolute top-4 right-4 h-8 w-8 text-gold/30" />
              <div className="flex mb-3">
                {[...Array(t.stars)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-foreground/90 leading-relaxed text-sm mb-5">"{t.text}"</p>
              <div className="pt-4 border-t border-border">
                <p className="font-display font-bold text-foreground">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
