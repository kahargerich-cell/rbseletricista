import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  AlarmClock,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Cable,
  Gauge,
  Home,
  
  Lightbulb,
  MapPin,
  Menu,
  MessageCircle,
  Plug,
  Quote,
  ShieldCheck,
  ShowerHead,
  Sparkles,
  Star,
  Truck,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import logo from "@/assets/rbs-logo.png.asset.json";
import heroImg from "@/assets/rbs-hero-principal.png.asset.json";
import professionalImg from "@/assets/rbs-profissional-sobre.jpeg.asset.json";
import videoEmergencias from "@/assets/rbs-emergencias-24h.mp4.asset.json";
import videoEmergencia from "@/assets/rbs-emergencia-24h.mp4.asset.json";
import videoLustres from "@/assets/rbs-lustres-luxo-sao-paulo.mp4.asset.json";
import videoLuxo from "@/assets/rbs-servico-luxo.mp4.asset.json";
import videoLuxoSaoPaulo from "@/assets/rbs-servico-luxo-sao-paulo.mp4.asset.json";
import socialImage from "@/assets/rbs-compartilhamento-profissional.jpg.asset.json";
import adscomigoSymbol from "@/assets/adscomigo_symbol.png.asset.json";

const SOCIAL_TITLE = "RBS Eletricista Barueri & Região | Elétrica do Projeto à Emergência 24h";
const SOCIAL_DESCRIPTION =
  "Serviços elétricos residenciais, comerciais, prediais e industriais em Barueri e região. Da montagem da infraestrutura ao atendimento emergencial 24 horas.";
const SOCIAL_IMAGE = `https://rbseletricista.lovable.app${socialImage.url}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SOCIAL_TITLE },
      { name: "description", content: SOCIAL_DESCRIPTION },
      { property: "og:title", content: SOCIAL_TITLE },
      { property: "og:description", content: SOCIAL_DESCRIPTION },
      { property: "og:image", content: SOCIAL_IMAGE },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SOCIAL_TITLE },
      { name: "twitter:description", content: SOCIAL_DESCRIPTION },
      { name: "twitter:image", content: SOCIAL_IMAGE },
    ],
  }),
  component: Landing,
});

const WHATSAPP = "5511979618350";
const wa = (msg: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
const EMERGENCY_MSG = "EMERGÊNCIA: preciso de eletricista 24h agora. Meu endereço é:";

const NAV = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Atendimento a domicílio", href: "#cobertura" },
  { label: "Sobre", href: "#sobre" },
  { label: "RBS em ação", href: "#videos" },
  { label: "Prova social", href: "#depoimentos" },
  { label: "FAQ", href: "#faq" },
];

const SERVICES = [
  {
    icon: Zap,
    title: "Curto-circuito",
    text: "Localização precisa e reparo imediato de curtos e quedas de energia.",
  },
  {
    icon: Gauge,
    title: "Quadros e disjuntores",
    text: "Montagem e manutenção de quadros, painéis e troca de disjuntores.",
  },
  {
    icon: Cable,
    title: "Troca de fiação antiga",
    text: "Retrofit e rebobinamento completo de instalações desgastadas.",
  },
  {
    icon: ShowerHead,
    title: "Chuveiro e aquecedores",
    text: "Instalação de chuveiro, torneira elétrica e aquecedores com segurança.",
  },
  {
    icon: Lightbulb,
    title: "Luminárias e lustres",
    text: "Instalação e manutenção de luminárias, lustres e spots embutidos.",
  },
  {
    icon: Plug,
    title: "Tomadas e interruptores",
    text: "Novos pontos, troca e adequação de tomadas e interruptores.",
  },
  {
    icon: Wrench,
    title: "Projetos de iluminação",
    text: "Projetos prediais, comerciais e residenciais sob medida.",
  },
  {
    icon: ShieldCheck,
    title: "Aterramento, DR e DPS",
    text: "Sistemas de aterramento e proteção contra choques e surtos.",
  },
  {
    icon: Sparkles,
    title: "Iluminação decorativa",
    text: "Área gourmet, jardim e piscina com iluminação cênica e segura.",
  },
  {
    icon: Cable,
    title: "Montagem de infraestrutura industrial",
    text: "Instalação de eletrodutos galvanizados, perfilados e eletrocalhas para organização e distribuição da infraestrutura elétrica.",
  },
];

const CITIES = ["Barueri", "São Paulo (capital)", "Osasco", "Jandira", "Santana de Parnaíba"];
const NEIGHBORHOODS = [
  "Alphaville",
  "Jardim Silveira",
  "Granja Viana",
  "Jardim Tupan / Jardim Tupã",
  "Tamboré",
  "Paraíso",
  "Pinheiros",
  "Butantã",
  "Vila Mariana",
  "Jardim Europa",
  "Cidade Jardim",
  "Moema",
  "Brooklin",
  "Higienópolis",
  "Consolação",
  "Jardim São José",
  "Vale do Sol",
  "Recanto Phrynéa",
  "Jardim Alberto",
];

const VIDEOS = [
  { src: videoLustres.url, title: "ILUMINAÇÃO LED", place: "Santana de Parnaíba" },
  { src: videoLuxoSaoPaulo.url, title: "INSTALAÇÃO DE LUSTRES DE LUXO", place: "Santana de Parnaíba" },
  { src: videoEmergencia.url, title: "PROJETO DE ILUMINAÇÃO RESIDENCIAL", place: "Alphaville" },
  { src: videoLuxo.url, title: "Acabamento e instalação profissional", place: "Barueri e região" },
  { src: videoEmergencias.url, title: "ILUMINAÇÃO EXTERNA", place: "Osasco" },
];

const TESTIMONIALS = [
  {
    name: "Marcelo A.",
    place: "Jardim Belval, Barueri",
    text: "Disjuntor geral desarmou às 2h da manhã com a casa toda sem luz. Em menos de 40 minutos Robson chegou e resolveu na hora.",
  },
  {
    name: "Priscila R.",
    place: "Jardim Silveira, Barueri",
    text: "Comecei a sentir cheiro de queimado vindo da tomada da cozinha e fiquei preocupado. Entrei em contato com a RBS e consegui o atendimento no mesmo dia. Foi feita uma vistoria no circuito, me passado um orçamento e de imediato feito. Atendimento rápido e muito bem explicado.",
  },
  {
    name: "Condomínio Vale do Sol",
    place: "Barueri",
    text: "A RBS atendeu o nosso condomínio no plantão noturno. Quadro de distribuição revisado e iluminação da garagem 100%.",
  },
  {
    name: "Wagner S.",
    place: "Osasco",
    text: "Meu comércio precisava de um up na iluminação. A RBS avaliou o espaço, identificou o que precisava ser ajustado e deixou a iluminação muito mais adequada para o ambiente. O resultado ficou ótimo.",
  },
];

const FAQS = [
  {
    q: "A RBS atende emergências elétricas 24 horas?",
    a: "Sim. A RBS realiza atendimentos emergenciais 24 horas por dia, em Barueri e região, para situações como quedas de energia, curtos-circuitos, disjuntores desarmando, tomadas aquecendo e outros problemas elétricos.",
  },
  {
    q: "A RBS POSSUI UM LOCAL FÍSICO PARA ATENDIMENTO AO CLIENTE?",
    a: "Não. A RBS não possui um ponto físico para receber clientes. O atendimento é realizado diretamente no endereço informado, seja para uma emergência elétrica, avaliação do problema ou orçamento. A RBS vai até você para realizar o serviço necessário.",
  },
  {
    q: "QUAIS REGIÕES A RBS ATENDE?",
    a: "A RBS atende Barueri e região, incluindo Jardim Silveira e Alphaville, além de Granja Viana, Pinheiros, Vila Mariana, São Paulo, Osasco, Santana de Parnaíba e Jandira. Mora em outra cidade ou bairro? Consulte a RBS pelo WhatsApp e verificamos a disponibilidade de deslocamento para o seu endereço.",
  },
  {
    q: "A RBS desenvolve projetos de iluminação do zero?",
    a: "Sim. A RBS desenvolve projetos de iluminação desde o início, considerando o ambiente, a necessidade de iluminação e o resultado desejado. O serviço atende projetos residenciais, comerciais, prediais e áreas externas, como jardins, piscinas e áreas gourmet.",
  },
  {
    q: "Há quanto tempo a RBS atua no mercado?",
    a: "A RBS atua há 12 anos no mercado, oferecendo serviços elétricos para residências, comércios, empresas, condomínios e prédios.",
  },
];

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-header shadow-soft" : "bg-graphite"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <a href="#inicio" className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-sm bg-background p-1">
            <img src={logo.url} alt="RBS Eletricista Barueri e Região" className="size-9 object-contain" />
          </span>
          <span className="leading-tight text-primary-foreground">
            <span className="block font-display text-lg font-bold uppercase tracking-wide">RBS Eletricista Barueri &amp; Região</span>
            <span className="block text-[11px] uppercase tracking-[0.18em] opacity-70">
              DO PROJETO DO ZERO Á EMERGÊNCIA 24H
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="border-b border-transparent py-2 text-xs font-bold uppercase tracking-wide text-primary-foreground/75 transition-colors hover:border-accent hover:text-primary-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={wa(EMERGENCY_MSG)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-sm bg-destructive px-5 py-2.5 text-sm font-bold text-destructive-foreground shadow-accent transition-transform duration-300 hover:-translate-y-0.5 sm:inline-flex"
          >
            <MessageCircle className="size-4" />
            Emergência 24h - Chamar no WhatsApp
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Abrir menu"
            className="grid size-10 place-items-center rounded-sm border border-primary-foreground/20 text-primary-foreground lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-primary-foreground/15 bg-graphite px-4 pb-5 pt-2 lg:hidden">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-2.5 text-sm font-medium text-primary-foreground/80"
            >
              {item.label}
            </a>
          ))}
          <a
            href={wa(EMERGENCY_MSG)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-2 rounded-sm bg-destructive px-5 py-3 text-sm font-bold text-destructive-foreground"
          >
            <MessageCircle className="size-4" /> Emergência 24h - Chamar no WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}

function Hero() {
  const badges = [
    { icon: AlarmClock, label: "Plantão 24h" },
    { icon: Truck, label: "ATENDIMENTO A DOMICÍLIO" },
    { icon: ShieldCheck, label: "TÉCNICO QUALIFICADO" },
  ];

  return (
    <section id="inicio" className="relative min-h-[760px] overflow-hidden bg-graphite pt-28 pb-16 lg:min-h-[820px] lg:pt-40 lg:pb-20">
      <img
        src={heroImg.url}
        alt="Profissional da RBS Eletricista em instalação de lustres"
        width={1280}
        height={960}
        className="absolute inset-0 size-full object-cover object-[64%_center]"
      />
      <div className="absolute inset-0 surface-hero" />
      <div className="absolute inset-0 industrial-grid opacity-30" />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-4">
        <Reveal className="max-w-4xl border-l-4 border-accent pl-5 sm:pl-8">
          <span className="inline-flex items-center gap-2 border border-primary-foreground/40 bg-graphite/90 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-primary-foreground">
            <span className="size-2 animate-pulse bg-accent" />
            Emergência elétrica agora
          </span>
          <h1 className="mt-5 font-display text-5xl font-extrabold uppercase leading-[0.95] text-primary-foreground sm:text-6xl lg:text-7xl">
            ELETRICISTA 24 HORAS EM BARUERI E REGIÃO
          </h1>
          <p className="mt-6 max-w-2xl text-base font-medium leading-relaxed text-primary-foreground sm:text-lg">
            Está com um problema elétrico agora? Apagões, cheiro de queimado ou disjuntores
            desarmando?{"\u00a0"}A RBS realiza atendimento elétrico emergencial em residências,
            comércios, empresas e condomínios, em Barueri e região, 24 horas por dia.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={wa("EMERGÊNCIA: preciso de eletricista 24h agora. Meu endereço é:")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-7 py-4 text-base font-bold text-primary-foreground shadow-accent outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-graphite"
            >
              <MessageCircle className="size-5" />
              Chamar no WhatsApp (Emergência)
            </a>
            <a
              href={wa("Olá! Gostaria de solicitar um orçamento para serviço elétrico.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-primary-foreground/70 bg-graphite/90 px-7 py-4 text-base font-bold text-primary-foreground outline-none transition-all duration-300 hover:-translate-y-1 hover:border-primary-foreground focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-graphite"
            >
              Solicitar Orçamento
            </a>
          </div>
        </Reveal>

        <div className="overflow-hidden border-y border-primary-foreground/30 bg-graphite/90 py-3 backdrop-blur-sm">
          <div className="credential-track flex gap-4 px-4">
            {[...badges, ...badges].map((b, i) => (
              <div key={`${b.label}-${i}`} aria-hidden={i >= badges.length} className="flex min-w-[260px] items-center gap-3 border-r border-primary-foreground/20 px-5 py-2 sm:min-w-[340px]">
                <b.icon className="size-6 shrink-0 text-accent" />
                <span className="font-display text-lg font-bold uppercase tracking-wide text-primary-foreground">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ kicker, title, text, inverse = false }: { kicker: string; title: string; text?: string; inverse?: boolean }) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{kicker}</span>
      <h2 className={`mt-3 font-display text-4xl font-extrabold uppercase leading-none sm:text-5xl ${inverse ? "text-primary-foreground" : "text-foreground"}`}>
        {title}
      </h2>
      {text && <p className={`mt-4 leading-relaxed ${inverse ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{text}</p>}
    </Reveal>
  );
}

function About() {
  const qualities = [
    { icon: ShieldCheck, title: "Formação técnica SENAI", text: "Conhecimento técnico aplicado com responsabilidade, segurança e atenção às normas." },
    { icon: Wrench, title: "Execução profissional", text: "Diagnóstico cuidadoso, organização no serviço e soluções adequadas para cada instalação." },
    { icon: AlarmClock, title: "Compromisso no atendimento", text: "Agilidade, pontualidade e comunicação clara do primeiro contato à conclusão do serviço." },
  ];

  return (
    <section id="sobre" className="border-b border-primary-foreground/15 bg-graphite py-20 text-primary-foreground lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <div className="relative mx-auto max-w-md overflow-hidden rounded-sm border border-primary-foreground/20 bg-graphite shadow-lift">
            <img
              src={professionalImg.url}
              alt="Profissional da RBS Eletricista"
              width={768}
              height={1024}
              loading="lazy"
              className="aspect-[3/4] w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-graphite via-graphite/70 to-transparent px-6 pb-6 pt-20">
              <p className="font-display text-2xl font-bold uppercase">RBS Eletricista</p>
              <p className="text-sm text-primary-foreground/70">Barueri e Grande São Paulo</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Sobre o profissional</span>
          <h2 className="mt-3 max-w-3xl font-display text-4xl font-extrabold uppercase leading-none sm:text-5xl">
            Técnica, confiança e compromisso em cada atendimento
          </h2>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-primary-foreground/75 sm:text-lg">
            À frente da RBS Eletricista está um profissional qualificado, com formação técnica pelo SENAI e atuação dedicada em serviços elétricos residenciais, comerciais, empresariais e condominiais.
          </p>
          <p className="mt-4 max-w-3xl leading-relaxed text-primary-foreground/70">
            Cada atendimento é conduzido com avaliação criteriosa, transparência e cuidado com o imóvel, buscando segurança, acabamento de qualidade e uma solução eficiente para o cliente.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {qualities.map((item) => (
              <div key={item.title} className="industrial-card border border-primary-foreground/15 bg-primary-foreground/5 p-5">
                <item.icon className="size-6 text-accent" />
                <h3 className="mt-4 font-display text-lg font-bold uppercase leading-tight">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/65">{item.text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="servicos" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <SectionTitle
          kicker="Catálogo de serviços"
          title="Tudo em elétrica, feito no seu endereço"
          text="Da emergência noturna ao projeto de iluminação: técnico equipado, laudo do problema e reparo no mesmo atendimento."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 70}>
              <article className="industrial-card group h-full rounded-sm border border-border bg-card p-6 shadow-soft card-lift">
                <span className="grid size-12 place-items-center rounded-sm bg-graphite text-primary-foreground transition-colors duration-300 group-hover:bg-primary">
                  <s.icon className="size-6" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-bold uppercase leading-none text-foreground">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function MobileAndCoverage() {
  const mobileItems = [
    { icon: Truck, t: "A RBS VAI ATÉ VOCÊ", d: "O atendimento é realizado no seu endereço, com as ferramentas e equipamentos necessários para avaliar e executar o serviço." },
    { icon: Home, t: "RESIDÊNCIAS, CONDOMÍNIOS E EMPRESAS", d: "Atendimento em casas, apartamentos, condomínios, comércios, escritórios e empresas." },
    { icon: AlarmClock, t: "ATENDIMENTO 24 HORAS", d: "Madrugada, feriado e fim de semana com o mesmo padrão técnico." },
    { icon: ShieldCheck, t: "SERVIÇO E VALOR ALINHADOS ANTES", d: "O problema é avaliado no local e o serviço é explicado antes da execução, com o valor combinado previamente." },
  ];

  return (
    <section id="cobertura" className="border-y border-border bg-secondary py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent-hot">
              ATENDIMENTO A DOMICÍLIO
            </span>
            <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-none text-foreground sm:text-5xl">
              VOCÊ NÃO PRECISA SE DESLOCAR ATRÁS DE SOCORRO OU ORÇAMENTO. A RBS VAI ATÉ VOCÊ.
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              A RBS Eletricista realiza atendimento a domicílio, levando o serviço elétrico até o
              endereço informado. O atendimento pode ser realizado em casas, apartamentos,
              condomínios, comércios e empresas, de acordo com a necessidade de cada local.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              O serviço é realizado no próprio endereço, com as ferramentas necessárias para avaliar
              a situação e executar o reparo ou serviço elétrico necessário.
            </p>
            <a
              href={wa("Olá! Quero agendar um atendimento no meu endereço.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3.5 font-bold text-primary-foreground shadow-accent transition-transform duration-300 hover:-translate-y-1"
            >
              <MessageCircle className="size-5" /> Enviar meu endereço no WhatsApp
            </a>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {mobileItems.map((it, i) => (
              <Reveal key={it.t} delay={i * 100}>
                <div className="industrial-card h-full rounded-sm border border-border bg-card p-6 shadow-soft card-lift">
                  <it.icon className="size-7 text-accent" />
                  <h3 className="mt-4 font-display text-lg font-bold uppercase tracking-wide text-foreground">{it.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{it.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <SectionTitle
            kicker="Cobertura geográfica"
            title="Onde a RBS atende"
            text="Plantão 24h em Barueri e cidades vizinhas da Grande São Paulo."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <Reveal>
               <div className="industrial-card h-full rounded-sm border border-border bg-card p-7 shadow-soft">
                <h3 className="font-display text-xl font-bold uppercase tracking-wide text-foreground">
                  Cidades atendidas
                </h3>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {CITIES.map((c) => (
                    <li key={c} className="flex items-center gap-2 text-sm font-semibold text-foreground">
                       <MapPin className="size-4 shrink-0 text-accent" /> {c}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={120}>
               <div className="industrial-card h-full rounded-sm border border-border bg-card p-7 shadow-soft">
                <h3 className="font-display text-xl font-bold uppercase tracking-wide text-foreground">
                  Bairros com atendimento rápido
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {NEIGHBORHOODS.map((b) => (
                    <li
                      key={b}
                       className="rounded-sm border border-border bg-secondary px-3.5 py-1.5 text-sm font-medium text-graphite transition-colors hover:border-accent hover:text-accent-hot"
                    >
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delay={160}>
             <div className="mt-5 flex flex-col items-start gap-4 rounded-sm border border-accent/40 bg-accent/10 p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm leading-relaxed text-foreground">
                Está na divisa ou em um bairro vizinho? Fale com a RBS mesmo assim. O atendimento pode
                estar disponível na sua região. Entre em contato pelo WhatsApp e confirme a disponibilidade
                para o seu endereço.
              </p>
              <a
                href={wa("Olá! Meu bairro está na lista? Quero checar disponibilidade de atendimento.")}
                target="_blank"
                rel="noopener noreferrer"
                 className="shrink-0 rounded-sm bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition-transform duration-300 hover:-translate-y-0.5"
              >
                Checar meu bairro
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function VideoGallery() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("article");
    const step = card ? card.clientWidth + 20 : 320;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const pauseOthers = (current: HTMLVideoElement) => {
    trackRef.current?.querySelectorAll("video").forEach((v: HTMLVideoElement) => {
      if (v !== current) v.pause();
    });
  };

  return (
    <section id="videos" className="industrial-grid bg-graphite py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <SectionTitle
          kicker="RBS em ação"
          title="Conheça nosso trabalho"
          text="Veja alguns dos nossos atendimentos, instalações e acabamentos realizados em Barueri, região e São Paulo."
          inverse
        />

        <div className="mt-12">
          <div className="mb-4 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Vídeo anterior"
              className="flex size-10 items-center justify-center rounded-sm border border-primary-foreground/25 text-primary-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Próximo vídeo"
              className="flex size-10 items-center justify-center rounded-sm border border-primary-foreground/25 text-primary-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>

          <div
            ref={trackRef}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:thin]"
          >
            {VIDEOS.map((video) => (
              <Reveal key={video.title} className="w-[260px] shrink-0 snap-start sm:w-[300px]">
                <article className="group h-full overflow-hidden rounded-sm border border-primary-foreground/20 bg-graphite shadow-soft card-lift">
                  <video
                    src={video.src}
                    controls
                    playsInline
                    preload="metadata"
                    aria-label={video.title}
                    onPlay={(e) => pauseOthers(e.currentTarget)}
                    className="aspect-[9/16] w-full bg-graphite object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-display text-lg font-bold uppercase leading-tight text-primary-foreground">{video.title}</h3>
                    <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-primary-foreground/60">
                      <MapPin className="size-3.5 text-accent" /> {video.place}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="depoimentos" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <SectionTitle kicker="Prova social" title="Quem já foi atendido pela RBS" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 90}>
              <figure className="industrial-card h-full rounded-sm border border-border bg-card p-6 shadow-soft card-lift">
                <Quote className="size-7 text-accent" />
                <blockquote className="mt-4 text-sm leading-relaxed text-foreground">“{t.text}”</blockquote>
                <figcaption className="mt-5 flex items-center justify-between border-t border-border pt-4">
                  <span>
                    <span className="block text-sm font-bold text-foreground">{t.name}</span>
                    <span className="block text-xs text-muted-foreground">{t.place}</span>
                  </span>
                  <span className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} className="size-4 fill-accent text-accent" />
                    ))}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-graphite py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4">
        <SectionTitle kicker="FAQ" title="Perguntas frequentes" inverse />
        <div className="mt-10 space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 80}>
                <div className="overflow-hidden rounded-sm border border-primary-foreground/20 bg-graphite shadow-soft">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-xl font-bold uppercase text-primary-foreground">
                      {f.q}
                    </span>
                    <ChevronDown
                       className={`size-5 shrink-0 text-accent transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className="grid transition-all duration-500 ease-out"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                       <p className="px-6 pb-6 text-sm leading-relaxed text-primary-foreground/65">{f.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function PrivacyModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-[70] grid place-items-center bg-graphite/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-sm border-t-4 border-primary bg-card p-7 shadow-lift"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-foreground">
            Política de Privacidade (LGPD)
          </h3>
          <button onClick={onClose} aria-label="Fechar" className="text-muted-foreground">
            <X className="size-5" />
          </button>
        </div>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            A RBS Eletricista Barueri e Região coleta apenas os dados informados voluntariamente no
            formulário desta página (nome, telefone/WhatsApp, localidade e descrição do problema).
          </p>
          <p>
            Esses dados são utilizados exclusivamente para retornar o contato, elaborar o orçamento e
            executar o atendimento solicitado. Não vendemos nem compartilhamos suas informações com
            terceiros para fins publicitários.
          </p>
          <p>
            Conforme a Lei nº 13.709/2018 (LGPD), você pode solicitar a qualquer momento a consulta,
            correção ou exclusão dos seus dados pelo nosso WhatsApp de atendimento.
          </p>
          <p>
            Ao enviar o formulário, você concorda com o contato por telefone, WhatsApp ou mensagem
            para tratar do serviço solicitado.
          </p>
        </div>
      </div>
    </div>
  );
}

function Footer({ onPrivacy }: { onPrivacy: () => void }) {
  return (
    <footer className="border-t border-primary-foreground/15 bg-graphite py-14 text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-sm bg-background p-1">
              <img src={logo.url} alt="RBS Eletricista" className="size-9 object-contain" />
            </span>
            <span className="font-display text-lg font-bold tracking-wide">RBS Eletricista</span>
          </div>
          <p className="mt-4 text-sm text-primary-foreground/70">
            Serviços elétricos residenciais, comerciais e prediais com atendimento móvel em Barueri e
            Grande São Paulo.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-sm border border-accent/40 bg-accent/15 px-4 py-2 text-sm font-bold text-primary-foreground">
            <AlarmClock className="size-4" /> Plantão 24h — todos os dias
          </p>
        </div>

        <div>
          <h4 className="font-display text-base font-bold uppercase tracking-wide">Navegação</h4>
          <ul className="mt-4 space-y-2 text-sm text-primary-foreground/70">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition-colors hover:text-accent">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base font-bold uppercase tracking-wide">Atendemos</h4>
          <p className="mt-4 text-sm leading-relaxed text-primary-foreground/60">
            Atuamos com serviços completos de eletricista e estamos preparados para atender desde pequenos reparos emergenciais até projetos elétricos completos, incluindo instalação de lustres de grande porte, troca de fiação, disjuntores e painéis, instalação de tomadas e iluminação LED, aterramento e atendimento de curto-circuito.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center gap-3 border-t border-primary-foreground/10 px-4 pt-6 text-center text-xs text-primary-foreground/50 lg:flex-row lg:items-center lg:justify-between lg:text-left">
        <span>© {new Date().getFullYear()} RBS Eletricista Barueri e Região. Todos os direitos reservados.</span>
        <button onClick={onPrivacy} className="text-left underline-offset-4 transition-colors hover:text-accent hover:underline">
          Política de Privacidade (LGPD)
        </button>
      </div>

      <div className="mx-auto mt-6 flex max-w-7xl items-center justify-center gap-1.5 px-4 text-[11px] text-primary-foreground/45 sm:text-xs">
        <span>Desenvolvido por</span>
        <a
          href="https://adscomigo.lovable.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-primary-foreground/70 transition-colors hover:text-accent"
        >
          AdsComigo
          <img src={adscomigoSymbol.url} alt="AdsComigo" className="h-3.5 w-auto object-contain" />
        </a>
      </div>
    </footer>
  );
}

function Landing() {
  const [privacy, setPrivacy] = useState(false);

  return (
    <main className="bg-background">
      <Header />
      <Hero />
      <Services />
      <MobileAndCoverage />
      <About />
      <VideoGallery />
      <Testimonials />
      <Faq />
      <Footer onPrivacy={() => setPrivacy(true)} />
      {privacy && <PrivacyModal onClose={() => setPrivacy(false)} />}

      <a
        href={wa("Olá! Preciso de atendimento elétrico.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chamar no WhatsApp"
        className="fixed bottom-5 right-5 z-[60] grid size-14 place-items-center rounded-full border-2 border-primary-foreground bg-whatsapp text-primary-foreground shadow-lift pulse-ring transition-transform duration-300 hover:scale-110"
      >
        <MessageCircle className="size-7" />
      </a>
    </main>
  );
}
