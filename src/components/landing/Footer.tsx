export function Footer() {
  return (
    <footer className="border-t border-border bg-cream/50 py-10">
      <div className="container mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-warm text-primary-foreground font-display text-sm shadow-soft">
            U
          </span>
          <span className="font-display font-semibold text-foreground">Umbanda Mirim</span>
        </div>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          Espalhando o axé e a sabedoria da Umbanda para as novas gerações com amor, respeito e tradição.
        </p>
        <p className="mt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Umbanda Mirim. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
