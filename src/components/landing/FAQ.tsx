import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "A partir de qual idade as dinamicas são indicadas?", a: "O material é organizado por faixas etárias, com dinamicas para crianças a partir dos 4 anos até adolescentes de 14 anos." },
  { q: "Como recebo o material após a compra?", a: "O acesso é liberado imediatamente após a confirmação do pagamento. Você recebe um e-mail com o login da área de membros." },
  { q: "É um material físico ou digital?", a: "Todo o conteúdo é digital, em PDF de alta qualidade, pronto para imprimir quantas vezes quiser." },
  { q: "Posso usar no meu terreiro ou escola?", a: "Sim! O material foi pensado para uso em famílias, terreiros, congás mirins e grupos de estudo." },
  { q: "Tenho garantia se não gostar?", a: "Sim, oferecemos 7 dias de garantia incondicional. Se não gostar, devolvemos 100% do valor pago." },
  { q: "Posso pagar parcelado?", a: "Sim, aceitamos cartão de crédito em até 12x, além de Pix e boleto à vista." },
];

export function FAQ() {
  return (
    <section id="faq" className="py-20 md:py-28">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary mb-3">
            Perguntas frequentes
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground">
            Tire suas <span className="text-gradient-warm">dúvidas</span>
          </h2>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="rounded-2xl bg-card border border-border px-5 shadow-card data-[state=open]:shadow-soft"
            >
              <AccordionTrigger className="text-left font-display font-semibold text-foreground hover:no-underline py-5">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
