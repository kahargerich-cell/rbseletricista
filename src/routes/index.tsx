import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import {
  AlarmClock,
  ChevronDown,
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
import heroImg from "@/assets/hero-eletricista.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Eletricista 24h em Barueri e Região | RBS Eletricista",
      },
      {
        name: "description",
        content:
          "Eletricista de emergência 24 horas em Barueri, Osasco, Jandira e São Paulo. Curto-circuito, quadros, disjuntores e fiação. Atendimento móvel no seu endereço.",
      },
      { property: "og:title", content: "Eletricista 24h em Barueri e Região | RBS Eletricista" },
      {
        property: "og:description",
        content:
          "Plantão elétrico 24 horas em Barueri e região. Equipe móvel vai até sua casa, condomínio ou comércio com rapidez e segurança.",
      },
    ],
  }),
  component: Landing,
});

const WHATSAPP = "5511999999999";
const wa = (msg: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

const NAV = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Cobertura", href: "#cobertura" },
  { label: "Orçamento", href: "#orcamento" },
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
];

const CITIES = ["Barueri", "São Paulo (capital)", "Osasco", "Jandira", "Santana de Parnaíba"];
const NEIGHBORHOODS = [
  "Jardim Audir",
  "Jardim Silveira",
  "Parque dos Camargos",
  "Jardim Tupan",
  "Jardim Belval",
  "Vale do Sol",
  "Jardim Alberto",
  "Recanto Phrynéa",
];

const TESTIMONIALS = [
  {
    name: "Marcelo A.",
    place: "Jardim Belval, Barueri",
    text: "Disjuntor geral desarmou às 2h da manhã com a casa toda sem luz. Em menos de 40 minutos a equipe chegou e resolveu na hora.",
  },
  {
    name: "Priscila R.",
    place: "Jardim Silveira, Barueri",
    text: "Senti cheiro de queimado na tomada da cozinha. Vieram no mesmo dia, trocaram a fiação do circuito e explicaram tudo direitinho.",
  },
  {
    name: "Condomínio Vale do Sol",
    place: "Barueri",
    text: "Atendem nosso condomínio no plantão noturno. Quadro de distribuição revisado e iluminação da garagem 100%.",
  },
  {
    name: "Wagner S.",
    place: "Osasco",
    text: "Meu comércio ficou sem energia em pleno sábado. Chegaram rápido, acharam o curto e não perdi o dia de vendas.",
  },
];

const FAQS = [
  {
    q: "A RBS atende 24 horas de verdade?",
    a: "Sim. Mantemos plantão real 24 horas, todos os dias, inclusive finais de semana e feriados. À noite e de madrugada o atendimento é feito pela equipe móvel de emergência.",
  },
  {
    q: "Preciso levar o equipamento ou ir até a loja?",
    a: "Não. Somos uma empresa de área de serviço: a equipe vai até o seu endereço com ferramentas, instrumentos de medição e materiais básicos para resolver no local.",
  },
  {
    q: "Quanto tempo a equipe demora para chegar?",
    a: "Em Barueri e bairros próximos, o tempo médio em emergências é de 30 a 60 minutos, variando conforme trânsito e a fila de chamados do plantão.",
  },
  {
    q: "Quais as formas de pagamento aceitas no atendimento local?",
    a: "Aceitamos PIX, dinheiro, cartão de débito e crédito (com opção de parcelamento). O valor é combinado antes de iniciar o serviço, sem surpresas.",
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
        scrolled ? "glass-header shadow-soft" : "bg-primary"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <a href="#inicio" className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl bg-background p-1">
            <img src={logo.url} alt="RBS Eletricista Barueri e Região" className="size-9 object-contain" />
          </span>
          <span className="leading-tight text-primary-foreground">
            <span className="block font-display text-lg font-bold tracking-wide">RBS Eletricista</span>
            <span className="block text-[11px] uppercase tracking-[0.18em] opacity-70">
              Barueri e Região
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-primary-foreground/75 transition-colors hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={wa("Olá! Preciso de um eletricista de emergência agora em Barueri.")}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full surface-accent px-5 py-2.5 text-sm font-bold text-accent-foreground shadow-accent transition-transform duration-300 hover:scale-105 sm:inline-flex"
          >
            <MessageCircle className="size-4" />
            Plantão 24h — Chamar no WhatsApp
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Abrir menu"
            className="grid size-10 place-items-center rounded-lg text-primary-foreground lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-primary-foreground/10 bg-primary px-4 pb-5 pt-2 lg:hidden">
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
            href={wa("Olá! Preciso de um eletricista de emergência agora em Barueri.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-2 rounded-full surface-accent px-5 py-3 text-sm font-bold text-accent-foreground"
          >
            <MessageCircle className="size-4" /> Plantão 24h — WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}

function Hero() {
  const badges = [
    { icon: AlarmClock, label: "Plantão 24h" },
    { icon: Truck, label: "Atendimento em domicílio" },
    { icon: ShieldCheck, label: "Equipe técnica qualificada" },
  ];

  return (
    <section id="inicio" className="relative overflow-hidden surface-hero pt-28 pb-20 lg:pt-36 lg:pb-28">
      <img
        src={heroImg}
        alt="Eletricista da RBS trabalhando em quadro elétrico durante atendimento noturno em Barueri"
        width={1280}
        height={960}
        className="absolute inset-0 size-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/85 to-primary/40" />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4">
        <Reveal className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-accent">
            <span className="size-2 animate-pulse rounded-full bg-accent" />
            Emergência elétrica agora
          </span>
          <h1 className="mt-5 font-display text-4xl font-extrabold uppercase leading-[1.05] tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl">
            Eletricista de Emergência 24 Horas em Barueri e Região
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
            Está com um problema elétrico agora? Apagões, cheiro de queimado ou disjuntores
            desarmando? Nossa equipe móvel vai até a sua residência ou comércio com rapidez e total
            segurança.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={wa("EMERGÊNCIA: preciso de eletricista 24h agora. Meu endereço é:")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full surface-accent px-7 py-4 text-base font-bold text-accent-foreground shadow-accent transition-transform duration-300 hover:scale-[1.04]"
            >
              <MessageCircle className="size-5" />
              Chamar no WhatsApp (Emergência)
            </a>
            <a
              href="#orcamento"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/30 px-7 py-4 text-base font-semibold text-primary-foreground transition-all duration-300 hover:scale-[1.03] hover:border-accent hover:text-accent"
            >
              Solicitar Orçamento Imediato
            </a>
          </div>
        </Reveal>

        <div className="grid gap-3 sm:grid-cols-3">
          {badges.map((b, i) => (
            <Reveal key={b.label} delay={150 + i * 120}>
              <div className="flex items-center gap-3 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 px-4 py-4 backdrop-blur-sm card-lift">
                <b.icon className="size-6 shrink-0 text-accent" />
                <span className="text-sm font-semibold text-primary-foreground">{b.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ kicker, title, text }: { kicker: string; title: string; text?: string }) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent-hot">{kicker}</span>
      <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {text && <p className="mt-4 text-muted-foreground">{text}</p>}
    </Reveal>
  );
}

function Services() {
  return (
    <section id="servicos" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle
          kicker="Catálogo de serviços"
          title="Tudo em elétrica, feito no seu endereço"
          text="Da emergência noturna ao projeto de iluminação: técnicos equipados, laudo do problema e reparo no mesmo atendimento."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 70}>
              <article className="group h-full rounded-2xl border border-border bg-card p-6 shadow-soft card-lift">
                <span className="grid size-12 place-items-center rounded-xl bg-primary text-accent transition-colors duration-300 group-hover:surface-accent group-hover:text-accent-foreground">
                  <s.icon className="size-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold uppercase tracking-wide text-foreground">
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
    { icon: Truck, t: "Equipe móvel completa", d: "Van equipada com ferramentas, escadas e instrumentos de medição." },
    { icon: Home, t: "Casa, apartamento ou comércio", d: "Atendemos residências, condomínios, lojas e escritórios." },
    { icon: AlarmClock, t: "Plantão real 24h", d: "Madrugada, feriado e fim de semana com o mesmo padrão técnico." },
    { icon: ShieldCheck, t: "Preço combinado antes", d: "Diagnóstico e valor aprovados por você antes de iniciar." },
  ];

  return (
    <section id="cobertura" className="bg-secondary py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent-hot">
              Empresa de área de serviço
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight text-foreground sm:text-4xl">
              Você não vai até nós. Nós vamos até você.
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              A RBS Eletricista não trabalha com loja física de balcão. Todo o atendimento é móvel: ao
              receber seu chamado, deslocamos a equipe até o endereço informado — casa, apartamento,
              condomínio ou comércio — já com todas as ferramentas necessárias para diagnosticar e
              resolver o problema na mesma visita.
            </p>
            <a
              href={wa("Olá! Quero agendar um atendimento no meu endereço.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full surface-accent px-6 py-3.5 font-bold text-accent-foreground shadow-accent transition-transform duration-300 hover:scale-105"
            >
              <MessageCircle className="size-5" /> Enviar meu endereço no WhatsApp
            </a>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {mobileItems.map((it, i) => (
              <Reveal key={it.t} delay={i * 100}>
                <div className="h-full rounded-2xl border border-border bg-card p-6 shadow-soft card-lift">
                  <it.icon className="size-7 text-accent-hot" />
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
              <div className="h-full rounded-2xl border border-border bg-card p-7 shadow-soft">
                <h3 className="font-display text-xl font-bold uppercase tracking-wide text-foreground">
                  Cidades atendidas
                </h3>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {CITIES.map((c) => (
                    <li key={c} className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      <MapPin className="size-4 shrink-0 text-accent-hot" /> {c}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="h-full rounded-2xl border border-border bg-card p-7 shadow-soft">
                <h3 className="font-display text-xl font-bold uppercase tracking-wide text-foreground">
                  Bairros com atendimento rápido
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {NEIGHBORHOODS.map((b) => (
                    <li
                      key={b}
                      className="rounded-full border border-border bg-secondary px-3.5 py-1.5 text-sm font-medium text-graphite transition-colors hover:border-accent hover:text-accent-foreground"
                    >
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delay={160}>
            <div className="mt-5 flex flex-col items-start gap-4 rounded-2xl border border-accent/40 bg-accent/10 p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm leading-relaxed text-foreground">
                <strong>Está na divisa ou em um bairro vizinho?</strong> Fale com a gente mesmo assim —
                muitas vezes temos equipe já circulando pela sua região. Confirmamos a disponibilidade
                imediata em poucos minutos.
              </p>
              <a
                href={wa("Olá! Meu bairro está na lista? Quero checar disponibilidade de atendimento.")}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition-transform duration-300 hover:scale-105"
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

function QuoteForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg = [
      `*Novo chamado — RBS Eletricista*`,
      `Nome: ${f.get("nome")}`,
      `Telefone: ${f.get("telefone")}`,
      `Serviço: ${f.get("servico")}`,
      `Imóvel: ${f.get("imovel")}`,
      `Localidade: ${f.get("local")}`,
      `Tipo de atendimento: ${f.get("atendimento")}`,
      `Detalhes: ${f.get("detalhes") || "-"}`,
    ].join("\n");
    setSent(true);
    window.open(wa(msg), "_blank", "noopener,noreferrer");
  };

  const field =
    "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-all duration-200 placeholder:text-muted-foreground focus:border-accent focus:ring-4 focus:ring-accent/20";

  return (
    <section id="orcamento" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4">
        <SectionTitle
          kicker="Orçamento e emergência"
          title="Solicite atendimento em 30 segundos"
          text="Preencha o essencial. Sem cadastro, sem espera: seu chamado vai direto para o plantão."
        />

        <Reveal delay={120}>
          <form
            onSubmit={onSubmit}
            className="mt-10 grid gap-4 rounded-3xl border border-border bg-card p-6 shadow-lift sm:p-8 sm:grid-cols-2"
          >
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-sm font-semibold text-foreground">Nome completo</label>
              <input name="nome" required maxLength={100} placeholder="Seu nome" className={field} />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-foreground">
                Telefone / WhatsApp (com DDD)
              </label>
              <input
                name="telefone"
                required
                inputMode="tel"
                pattern="[0-9()\s+-]{10,20}"
                placeholder="(11) 90000-0000"
                className={field}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-foreground">
                Qual o serviço necessário?
              </label>
              <select name="servico" required defaultValue="" className={field}>
                <option value="" disabled>
                  Selecione o serviço
                </option>
                {SERVICES.map((s) => (
                  <option key={s.title} value={s.title}>
                    {s.title}
                  </option>
                ))}
                <option value="Outro / não sei identificar">Outro / não sei identificar</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-foreground">Tipo de imóvel</label>
              <select name="imovel" required defaultValue="" className={field}>
                <option value="" disabled>
                  Selecione
                </option>
                {["Casa", "Apartamento", "Comércio", "Condomínio"].map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-foreground">
                Localidade (bairro e cidade)
              </label>
              <input
                name="local"
                required
                maxLength={120}
                placeholder="Jardim Silveira, Barueri"
                className={field}
              />
            </div>

            <fieldset className="sm:col-span-2">
              <legend className="mb-2 text-sm font-semibold text-foreground">Tipo de atendimento</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { v: "Urgência / Emergência 24h", d: "Preciso agora" },
                  { v: "Orçamento / Agendamento", d: "Posso agendar" },
                ].map((o, i) => (
                  <label
                    key={o.v}
                    className="flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-secondary p-4 transition-all duration-200 hover:border-accent has-[:checked]:border-accent has-[:checked]:bg-accent/10"
                  >
                    <input
                      type="radio"
                      name="atendimento"
                      value={o.v}
                      defaultChecked={i === 0}
                      className="mt-1 accent-[oklch(0.7_0.19_45)]"
                    />
                    <span>
                      <span className="block text-sm font-bold text-foreground">{o.v}</span>
                      <span className="block text-xs text-muted-foreground">{o.d}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-sm font-semibold text-foreground">
                Detalhes do problema (opcional)
              </label>
              <textarea
                name="detalhes"
                rows={3}
                maxLength={800}
                placeholder="Ex.: disjuntor desarmando toda vez que ligo o chuveiro"
                className={field}
              />
            </div>

            <button
              type="submit"
              className="sm:col-span-2 mt-1 inline-flex items-center justify-center gap-2 rounded-full surface-accent px-8 py-4 text-base font-extrabold uppercase tracking-wide text-accent-foreground shadow-accent transition-transform duration-300 hover:scale-[1.02]"
            >
              <Zap className="size-5" /> Solicitar Atendimento Imediato
            </button>

            {sent && (
              <p className="sm:col-span-2 text-center text-sm font-medium text-muted-foreground">
                Seu chamado foi aberto no WhatsApp. Se a janela não abrir, toque no botão verde
                flutuante.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="bg-secondary py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle kicker="Prova social" title="Quem já foi atendido pela RBS" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 90}>
              <figure className="h-full rounded-2xl border border-border bg-card p-6 shadow-soft card-lift">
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
    <section id="faq" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4">
        <SectionTitle kicker="FAQ" title="Perguntas frequentes" />
        <div className="mt-10 space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 80}>
                <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-lg font-bold uppercase tracking-wide text-foreground">
                      {f.q}
                    </span>
                    <ChevronDown
                      className={`size-5 shrink-0 text-accent-hot transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className="grid transition-all duration-500 ease-out"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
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
        className="max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-card p-7 shadow-lift"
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
    <footer className="bg-graphite py-14 text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl bg-background p-1">
              <img src={logo.url} alt="RBS Eletricista" className="size-9 object-contain" />
            </span>
            <span className="font-display text-lg font-bold tracking-wide">RBS Eletricista</span>
          </div>
          <p className="mt-4 text-sm text-primary-foreground/70">
            Serviços elétricos residenciais, comerciais e prediais com equipe móvel em Barueri e
            Grande São Paulo.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent/15 px-4 py-2 text-sm font-bold text-accent">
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
            Eletricista 24 horas em Barueri, eletricista de emergência Osasco, eletricista Jandira,
            eletricista Santana de Parnaíba, eletricista São Paulo capital, instalação de chuveiro,
            troca de fiação, quadro de disjuntores, aterramento DR e DPS, Jardim Audir, Jardim
            Silveira, Parque dos Camargos, Jardim Tupan, Jardim Belval, Vale do Sol, Jardim Alberto e
            Recanto Phrynéa.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-3 border-t border-primary-foreground/10 px-4 pt-6 text-xs text-primary-foreground/50 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} RBS Eletricista Barueri e Região. Todos os direitos reservados.</span>
        <button onClick={onPrivacy} className="text-left underline-offset-4 transition-colors hover:text-accent hover:underline">
          Política de Privacidade (LGPD)
        </button>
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
      <Mobile />
      <Coverage />
      <QuoteForm />
      <Testimonials />
      <Faq />
      <Footer onPrivacy={() => setPrivacy(true)} />
      {privacy && <PrivacyModal onClose={() => setPrivacy(false)} />}

      <a
        href={wa("Olá! Preciso de atendimento elétrico.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chamar no WhatsApp"
        className="fixed bottom-5 right-5 z-[60] grid size-14 place-items-center rounded-full bg-whatsapp text-primary-foreground shadow-lift pulse-ring transition-transform duration-300 hover:scale-110"
      >
        <MessageCircle className="size-7" />
      </a>
    </main>
  );
}
