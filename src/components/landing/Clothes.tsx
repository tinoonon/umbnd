const clothes = [
  { 
    entity: "Caboclo", 
    outfit: "Cocar de penas, arco e flecha",
    colors: "Verde e amarelo",
    emoji: "🪶"
  },
  { 
    entity: "Preto-Velho", 
    outfit: "Chapéu de palha, bengala, cachimbo",
    colors: "Branco e bege",
    emoji: "👴🏿"
  },
  { 
    entity: "Erê", 
    outfit: "Roupa de criança colorida, brinquedos",
    colors: "Azul e vermelho",
    emoji: "🧒"
  },
];

export function Clothes() {
  return (
    <section id="roupas" className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-3">
            📖 Prévia do Material
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            <span className="text-gradient-warm">Roupas e cores</span> de cada linha
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Suas crianças vão aprender sobre as roupas típicas de cada entidade.
            Veja alguns exemplos:
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3 max-w-4xl mx-auto mb-8">
          {clothes.map((item) => (
            <div
              key={item.entity}
              className="rounded-2xl bg-gradient-earth border border-border p-6 shadow-card hover:-translate-y-1 transition-all text-center"
            >
              <div className="text-5xl mb-3">{item.emoji}</div>
              <h4 className="font-display text-xl font-bold text-foreground mb-2">{item.entity}</h4>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="text-muted-foreground">Roupa: </span>
                  <span className="text-foreground font-medium">{item.outfit}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Cores: </span>
                  <span className="text-foreground font-semibold">{item.colors}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto rounded-2xl bg-gradient-warm text-primary-foreground p-6 text-center shadow-card">
          <p className="font-display text-xl font-bold mb-2">+ Baiano, Boiadeiro, Marinheiro e Exu!</p>
          <p className="text-sm opacity-90">Todas as entidades com desenhos para colorir e dinamicas de fantasia no material completo</p>
        </div>
      </div>
    </section>
  );
}
