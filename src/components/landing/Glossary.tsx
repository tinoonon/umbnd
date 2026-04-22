const terms = [
  { term: "Axé", desc: "A energia sagrada e positiva que vem dos Orixás e guias." },
  { term: "Aruanda", desc: "O plano espiritual de luz, lar dos guias da Umbanda." },
  { term: "Terreiro", desc: "A casa sagrada onde se pratica a Umbanda." },
  { term: "Congá", desc: "O altar dentro do terreiro, com imagens dos Orixás." },
  { term: "Gira", desc: "A cerimônia da Umbanda, cheia de cantos e dança." },
  { term: "Médium", desc: "A pessoa que recebe a visita amorosa de uma entidade." },
  { term: "Ponto cantado", desc: "As músicas sagradas que chamam os guias." },
  { term: "Ponto riscado", desc: "Símbolos desenhados com pemba no chão." },
  { term: "Pemba", desc: "O giz branco sagrado da Umbanda." },
  { term: "Atabaque", desc: "O tambor sagrado feito de madeira e couro." },
  { term: "Defumação", desc: "Purificar o ambiente com fumaça de ervas." },
  { term: "Guias", desc: "Os colares de contas com as cores dos Orixás." },
  { term: "Orixá de cabeça", desc: "O Orixá protetor pessoal de cada criança." },
  { term: "Cambono", desc: "Quem ajuda os guias durante a consulta." },
  { term: "Passe", desc: "Quando o guia passa as mãos para enviar energia boa." },
  { term: "Falange", desc: "Um grupo de espíritos que trabalham juntos." },
  { term: "Descarrego", desc: "Quando os guias tiram as energias pesadas da gente." },
  { term: "Firmeza", desc: "Uma vela ou oferenda pequena para fortalecer um trabalho." },
  { term: "Vibração", desc: "A energia de cada Orixá ou entidade." },
  { term: "Assistência", desc: "As pessoas que ficam assistindo à gira." },
  { term: "Desenvolvimento", desc: "Quando alguém está aprendendo a ser médium." },
  { term: "Guia de cabeça", desc: "O principal guia protetor de cada pessoa." },
  { term: "Hino da Umbanda", desc: "A música oficial da Umbanda, cantada nas giras." },
  { term: "Patuá", desc: "Amuleto de proteção, o talismã de amor e proteção." },
];

export function Glossary() {
  return (
    <section id="glossario" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-clay mb-3">
            📖 Prévia do Material
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            Glossário <span className="text-gradient-warm">Mirim</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Suas crianças vão aprender o vocabulário da Umbanda de forma simples e divertida.
            Veja alguns exemplos:
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
          {terms.slice(0, 12).map((t) => (
            <div key={t.term} className="rounded-xl bg-card border border-border p-4 shadow-card hover:border-primary/40 transition-all">
              <h4 className="font-display text-lg font-bold text-primary mb-1">{t.term}</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">{t.desc}</p>
            </div>
          ))}
          <div className="rounded-xl bg-gradient-warm text-primary-foreground p-6 flex flex-col items-center justify-center text-center shadow-card sm:col-span-2 lg:col-span-4">
            <p className="font-display text-2xl font-bold mb-2">+12 termos</p>
            <p className="text-sm opacity-90">Glossário completo com 24 palavras + dinamicas de fixação e jogos educativos</p>
          </div>
        </div>
      </div>
    </section>
  );
}
