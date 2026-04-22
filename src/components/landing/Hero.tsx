import heroImg from "@/assets/hero-umbanda-kids.jpg";
import { Button } from "@/components/ui/button";
import { Sparkles, Star, Heart } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="container mx-auto px-4 pt-12 pb-16 md:pt-20 md:pb-24">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-7 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-clay">
              <Sparkles className="h-3.5 w-3.5" />
              +200 dinamicas para crianças e adolescentes
            </div>

            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground">
              Ensinando a <span className="text-gradient-warm">Umbanda</span> de forma
              <br className="hidden md:block" /> lúdica, leve e amorosa
            </h1>

            <p className="mx-auto max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed">
              Mais de <strong className="text-foreground">200 dinâmicas</strong>, histórias, desenhos
              para colorir e dinamicas cheias de axé para que os pequenos aprendam a tradição
              da Umbanda com alegria e respeito.
            </p>

            <div className="relative py-8">
              <div className="absolute -inset-4 bg-gradient-warm opacity-20 blur-3xl rounded-full" />
              <div className="relative rounded-3xl overflow-hidden shadow-glow border-4 border-cream animate-float">
                <img
                  src={heroImg}
                  alt="Crianças em roda celebrando a tradição da Umbanda"
                  width={1536}
                  height={1152}
                  className="w-full h-auto"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-gradient-warm text-primary-foreground text-base font-semibold shadow-glow hover:opacity-95 animate-pulse-gold"
              >
                <a href="#oferta">
                  <Heart className="mr-1 h-4 w-4 fill-current" />
                  Quero Acessar Agora
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-secondary/40 text-secondary hover:bg-secondary/5">
                <a href="#conteudo">Ver o que tem dentro</a>
              </Button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <span className="font-semibold text-foreground ml-1">4.9/5</span>
              </div>
              <span>•</span>
              <span><strong className="text-foreground">+3.000</strong> famílias e terreiros</span>
              <span>•</span>
              <span>Acesso imediato</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
