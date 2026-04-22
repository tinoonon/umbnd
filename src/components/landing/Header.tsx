import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-background/80 border-b border-border/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <a href="#top" className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-warm text-primary-foreground font-display text-lg shadow-soft">
            U
          </span>
          <span className="font-display text-lg font-semibold text-foreground">
            Umbanda <span className="text-primary">Mirim</span>
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <a href="#conteudo" className="hover:text-primary transition-colors">Conteúdo</a>
          <a href="#linhas" className="hover:text-primary transition-colors">As 7 Linhas</a>
          <a href="#depoimentos" className="hover:text-primary transition-colors">Depoimentos</a>
          <a href="#faq" className="hover:text-primary transition-colors">Perguntas</a>
        </nav>
        <Button asChild size="sm" className="bg-gradient-warm text-primary-foreground shadow-soft hover:opacity-95">
          <a href="#oferta">Quero Acessar</a>
        </Button>
      </div>
    </header>
  );
}
