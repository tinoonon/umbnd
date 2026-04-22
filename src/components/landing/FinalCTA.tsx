import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-warm p-10 md:p-16 text-center shadow-glow">
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: "radial-gradient(circle at 20% 20%, white 0%, transparent 40%), radial-gradient(circle at 80% 80%, white 0%, transparent 40%)"
          }} />
          <div className="relative">
            <h2 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground max-w-2xl mx-auto leading-tight">
              Plante hoje a semente do axé no coração das crianças
            </h2>
            <p className="mt-5 text-primary-foreground/90 text-lg max-w-xl mx-auto">
              Mais de 200 dinamicas esperando para iluminar a infância da sua família ou do seu terreiro.
            </p>
            <Button
              size="lg"
              asChild
              className="mt-8 bg-card text-primary text-base font-bold hover:bg-cream h-14 px-10 shadow-glow"
            >
              <a href="#oferta">
                <Heart className="mr-2 h-5 w-5 fill-current" />
                Quero Acessar Agora — R$ 47
              </a>
            </Button>
            <p className="mt-4 text-primary-foreground/80 text-sm">Garantia de 7 dias • Acesso imediato • Pagamento seguro</p>
          </div>
        </div>
      </div>
    </section>
  );
}
