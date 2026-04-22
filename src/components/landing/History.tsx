import { Sparkles } from "lucide-react";

const timeline = [
  { year: "1908", icon: "🌱", title: "Nasce a Umbanda", desc: "Em 15 de novembro, em Niterói (RJ), o jovem Zélio Fernandino de Moraes, com apenas 17 anos, incorpora o Caboclo das Sete Encruzilhadas e funda a Tenda Espírita Nossa Senhora da Piedade." },
  { year: "1918", icon: "🌿", title: "As 7 Tendas", desc: "São fundadas 7 tendas para espalhar a Umbanda pelo Brasil, levando a mensagem de caridade e amor aos guias." },
  { year: "1939", icon: "🌳", title: "Reconhecimento", desc: "A Umbanda é reconhecida legalmente como religião pelo Estado brasileiro." },
  { year: "2012", icon: "🌟", title: "Dia Nacional", desc: "A Lei 12.644 institui o 15 de novembro como Dia Nacional da Umbanda." },
];

export function History() {
  return (
    <section id="historia" className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-3">
            📖 Prévia do Material
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            Histórias da <span className="text-gradient-warm">Umbanda</span> para crianças
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Suas crianças vão aprender a história da Umbanda de forma lúdica e emocionante.
            Veja uma amostra do que está incluído:
          </p>
        </div>

        <div className="max-w-3xl mx-auto rounded-3xl bg-gradient-earth border border-border p-8 md:p-10 shadow-card mb-10">
          <div className="flex items-start gap-4">
            <Sparkles className="h-8 w-8 text-gold flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-3">
                A noite mágica de 15 de novembro de 1908
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Era uma vez um jovem chamado <strong>Zélio</strong>, de apenas 17 anos, que estava
                doente com uma paralisia que ninguém conseguia curar. Numa reunião na Federação
                Espírita de Niterói, uma força amorosa o tomou e uma voz suave anunciou:
              </p>
              <blockquote className="my-4 border-l-4 border-primary pl-4 italic text-foreground/90">
                "Se é preciso que eu tenha um nome, me chame <strong>Caboclo das Sete Encruzilhadas</strong>,
                pois para mim não haverá caminhos fechados."
              </blockquote>
              <p className="text-foreground/80 leading-relaxed">
                Naquela noite nascia a Umbanda — uma religião brasileira de muito amor, caridade
                e respeito a todos os seres. No dia seguinte, foi fundada a primeira casa: a
                <strong> Tenda Espírita Nossa Senhora da Piedade</strong>. 💚
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
          {timeline.slice(0, 2).map((t) => (
            <div key={t.year} className="rounded-2xl bg-card border-2 border-border p-6 text-center shadow-card hover:border-primary/40 hover:-translate-y-1 transition-all">
              <div className="text-4xl mb-2">{t.icon}</div>
              <p className="font-display text-3xl font-bold text-gradient-warm">{t.year}</p>
              <h4 className="font-display text-lg font-bold text-foreground mt-2 mb-2">{t.title}</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">{t.desc}</p>
            </div>
          ))}
          <div className="md:col-span-2 rounded-2xl bg-gradient-warm text-primary-foreground p-8 flex flex-col items-center justify-center text-center shadow-card">
            <p className="font-display text-2xl font-bold mb-2">+ muito mais!</p>
            <p className="text-sm opacity-90">Linha do tempo completa, dinamicas interativas e histórias ilustradas no material completo</p>
          </div>
        </div>
      </div>
    </section>
  );
}
