import { Button } from "@/components/ui/button";
import { Shield, Download, Heart, Infinity as InfinityIcon, Sparkles } from "lucide-react";

const basicIncludes = [
  "História da Umbanda ilustrada",
  "As 7 Linhas da Umbanda",
  "12 Orixás com fichas coloridas",
  "20 desenhos para colorir",
  "Glossário básico (15 termos)",
  "Guia de comportamento no terreiro",
];

const completeIncludes = [
  "TUDO do Plano Básico +",
  "+200 dinâmicas para crianças e adolescentes",
  "Histórias completas dos Caboclos, Pretos-Velhos e Erês",
  "+60 desenhos exclusivos para colorir",
  "50+ pontos cantados infantis em PDF",
  "Guia completo de ervas sagradas (30+ ervas)",
  "Atividades sobre elementos da natureza",
  "Cards das entidades (esquerda e direita)",
  "Instrumentos sagrados explicados",
  "Roupas e cores de cada linha",
  "Oferendas e seus significados",
  "Guia completo do Congá Mirim",
  "Glossário completo (24 termos)",
  "Guia para pais e dirigentes mirins",
  "Atualizações gratuitas para sempre",
];

export function Offer() {
  return (
    <section id="oferta" className="py-20 md:py-28 bg-gradient-sunset">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-clay mb-3">
              Escolha seu plano
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
              Comece hoje, com <span className="text-gradient-warm">acesso imediato</span>
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Escolha o plano ideal para ensinar a Umbanda às suas crianças
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Plano Básico */}
            <div className="rounded-3xl bg-white border-2 border-yellow-400 shadow-lg relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-warm text-white px-4 py-1 rounded-full text-xs font-bold uppercase shadow-lg z-10">
                📚 Plano Básico
              </div>
              
              <div className="bg-gradient-warm text-white text-center py-3 text-sm font-semibold uppercase tracking-wider rounded-t-3xl">
                📚 Plano Básico
              </div>

              <div className="p-8 bg-white">
                <div className="text-center mb-6">
                  <p className="text-gray-500 text-sm line-through">De R$ 50,00</p>
                  <p className="font-display text-5xl font-bold text-gradient-warm">
                    R$ 10
                  </p>
                  <p className="text-sm text-gray-600 mt-1">pagamento único • acesso vitalício</p>
                  <div className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-green-700 bg-green-100 px-3 py-1 rounded-full">
                    <Sparkles className="h-3 w-3" />
                    Conteúdo essencial
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {basicIncludes.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="text-green-600 mt-0.5 flex-shrink-0">✓</span>
                      <span className="text-gray-800 text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  size="lg"
                  asChild
                  className="w-full bg-gradient-warm text-white text-base font-bold shadow-lg hover:opacity-95 h-14 mb-4"
                >
                  <a href="#">
                    <Heart className="mr-2 h-5 w-5 fill-current" />
                    Começar com o Básico
                  </a>
                </Button>

                <div className="grid grid-cols-3 gap-2 text-xs text-gray-500">
                  <div className="flex flex-col items-center gap-1">
                    <Shield className="h-4 w-4" />
                    <span>7 dias garantia</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Download className="h-4 w-4" />
                    <span>Acesso imediato</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <InfinityIcon className="h-4 w-4" />
                    <span>Para sempre</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Plano Completo */}
            <div className="rounded-3xl bg-white border-2 border-yellow-400 shadow-lg relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-warm text-white px-4 py-1 rounded-full text-xs font-bold uppercase shadow-lg z-10">
                ⭐ Mais Popular
              </div>
              
              <div className="bg-gradient-warm text-white text-center py-3 text-sm font-semibold uppercase tracking-wider rounded-t-3xl">
                🌟 Pacote Completo
              </div>

              <div className="p-8 bg-white">
                <div className="text-center mb-6">
                  <p className="text-gray-500 text-sm line-through">De R$ 197,00</p>
                  <p className="font-display text-5xl font-bold text-gradient-warm">
                    R$ 27,90
                  </p>
                  <p className="text-sm text-gray-600 mt-1">pagamento único • acesso vitalício</p>
                  <div className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-green-700 bg-green-100 px-3 py-1 rounded-full">
                    <Sparkles className="h-3 w-3" />
                    Economia de 86%
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {completeIncludes.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="text-green-600 mt-0.5 flex-shrink-0">✓</span>
                      <span className="text-gray-800 text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  size="lg"
                  asChild
                  className="w-full bg-gradient-warm text-white text-base font-bold shadow-lg hover:opacity-95 h-14 mb-4"
                >
                  <a href="#">
                    <Heart className="mr-2 h-5 w-5 fill-current" />
                    Quero o Pacote Completo
                  </a>
                </Button>

                <div className="grid grid-cols-3 gap-2 text-xs text-gray-500">
                  <div className="flex flex-col items-center gap-1">
                    <Shield className="h-4 w-4" />
                    <span>7 dias garantia</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Download className="h-4 w-4" />
                    <span>Acesso imediato</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <InfinityIcon className="h-4 w-4" />
                    <span>Para sempre</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-gray-200 p-6 flex items-start gap-4 shadow-lg">
            <div className="flex-shrink-0 h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
              <Shield className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h4 className="font-display font-bold text-gray-900">Garantia incondicional de 7 dias</h4>
              <p className="text-sm text-gray-600 mt-1">
                Se por qualquer motivo você não gostar do material, devolvemos 100% do seu
                investimento. Sem perguntas, sem burocracia.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}