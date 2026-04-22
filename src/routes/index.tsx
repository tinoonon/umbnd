import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { Content } from "@/components/landing/Content";
import { Testimonials } from "@/components/landing/Testimonials";
import { History } from "@/components/landing/History";
import { Lines } from "@/components/landing/Lines";
import { Orixas } from "@/components/landing/Orixas";
import { Entities } from "@/components/landing/Entities";
import { Symbols } from "@/components/landing/Symbols";
import { Instruments } from "@/components/landing/Instruments";
import { PontosCantados } from "@/components/landing/PontosCantados";
import { Herbs } from "@/components/landing/Herbs";
import { Clothes } from "@/components/landing/Clothes";
import { Offerings } from "@/components/landing/Offerings";
import { Behavior } from "@/components/landing/Behavior";
import { CongaMirim } from "@/components/landing/CongaMirim";
import { Glossary } from "@/components/landing/Glossary";
import { Offer } from "@/components/landing/Offer";
import { FAQ } from "@/components/landing/FAQ";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Umbanda Mirim — +200 Dinâmicas e dinamicas para Crianças" },
      {
        name: "description",
        content:
          "Mais de 200 dinâmicas, histórias, desenhos para colorir e dinamicas para ensinar a Umbanda a crianças e adolescentes com amor, leveza e tradição.",
      },
      { property: "og:title", content: "Umbanda Mirim — +200 dinamicas para Crianças" },
      {
        property: "og:description",
        content: "Material completo para ensinar a Umbanda às crianças com axé e alegria.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main>
        <Hero />
        <Content />
        <Testimonials />
        <History />
        <Lines />
        <Orixas />
        <Entities />
        <Symbols />
        <Instruments />
        <PontosCantados />
        <Herbs />
        <Clothes />
        <Offerings />
        <Behavior />
        <CongaMirim />
        <Glossary />
        <Offer />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
