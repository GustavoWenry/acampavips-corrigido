import { useEffect, useState } from "react";
import {
  Menu,
  X,
  MapPin,
  Phone,
  Instagram,
  Facebook,
  MessageCircle,
  Trees,
  ShieldCheck,
  Sparkles,
  Trophy,
  ZoomIn,
} from "lucide-react";

// ✅ CORRIGIDO: imports diretos de imagem (sem .asset.json)
import logoUrl from "@/assets/logo-vips.png";
import mapaUrl from "@/assets/mapa-vips.png";
import heroUrl from "@/assets/Fotovips.png";
import escolasUrl from "@/assets/escolas-real.png";
import igrejasUrl from "@/assets/igrejas.jpg";
import eventosUrl from "@/assets/eventos-real.png";

import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
} from "@/components/ui/dialog";
import { withParams, whatsappLink } from "@/lib/redirect";

const ORCAMENTO_WPP = whatsappLink(
  "E aí! Quero fazer um orçamento pro Acampamento VIPS. Me conta como funciona?"
);
const ESCOLAS_WPP = whatsappLink(
  "Oi! Quero levar minha escola pro Acampamento VIPS. Tem vaga pra gente?"
);
const IGREJAS_WPP = whatsappLink(
  "Olá! Gostaria de saber mais sobre retiro espiritual no Acampamento VIPS."
);
const EVENTOS_WPP = whatsappLink(
  "E aí! Quero fazer um evento no Acampamento VIPS. Pode me passar mais infos?"
);

const MAPS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=Estrada+Vicinal+Jo%C3%A3o+Vermelho%2C+3547+Salto+de+Pirapora+SP";
const MAPS_EMBED =
  "https://www.google.com/maps?q=Estrada+Vicinal+Jo%C3%A3o+Vermelho%2C+3547+Salto+de+Pirapora+SP&output=embed";

export default function Index() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Header />
      <main id="conteudo">
        <Hero />
        <BemVindos />
        <Mapa />
        <Escolas />
        <Igrejas />
        <Eventos />
        <Localizacao />
        <CtaFinal />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

/* ------------------------------- HEADER ------------------------------- */

const NAV = [
  { href: "#inicio", label: "Início" },
  { href: "#escolas", label: "Escolas" },
  { href: "#igrejas", label: "Igrejas" },
  { href: "#eventos", label: "Eventos" },
  { href: "#localizacao", label: "Localização" },
  { href: "#contato", label: "Contato" },
];

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md shadow-soft border-b border-border/60"
          : "bg-background/40 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href={withParams("#inicio")}
          aria-label="Acampamento VIPS - Início"
          className="flex items-center gap-3 shrink-0"
        >
          <img
            src={logoUrl}
            alt="Logo Acampamento VIPS"
            width={48}
            height={48}
            className="h-11 w-11 object-contain"
          />
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="font-display text-lg font-semibold text-foreground">
              Acampamento VIPS
            </span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Desde 1974
            </span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Navegação principal">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={withParams(n.href)}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={ORCAMENTO_WPP}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-gold px-5 py-2.5 text-sm font-semibold text-gold-foreground shadow-soft hover:brightness-105 transition"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            Solicitar Orçamento
          </a>
          <button
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-foreground"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="lg:hidden border-t border-border bg-background"
          aria-label="Navegação móvel"
        >
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
            <ul className="flex flex-col gap-1">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={withParams(n.href)}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-3 text-base font-medium text-foreground hover:bg-muted"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
              <li className="mt-2">
                <a
                  href={ORCAMENTO_WPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-gradient-gold px-5 py-3 text-sm font-semibold text-gold-foreground"
                >
                  <MessageCircle className="h-4 w-4" />
                  Solicitar Orçamento
                </a>
              </li>
            </ul>
          </div>
        </nav>
      )}
    </header>
  );
}

/* -------------------------------- HERO -------------------------------- */

function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate min-h-[100dvh] flex items-center overflow-hidden"
    >
      <img
        src={heroUrl}
        alt="Vista aérea do Acampamento VIPS cercado por mata nativa em Salto de Pirapora"
        width={1920}
        height={1280}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-hero" aria-hidden />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="max-w-3xl text-white animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-medium tracking-wide backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden />
            Mais de 40 anos de história · Desde 1974
          </span>
          <h1 className="mt-6 font-display text-4xl sm:text-5xl lg:text-7xl font-medium leading-[1.05] text-balance">
            Acampamento VIPS
            <span className="block mt-3 text-2xl sm:text-3xl lg:text-4xl font-semibold text-gold">
              Natureza, Diversão e Memórias pra Sempre
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-white/90 text-pretty">
            Há mais de 40 anos a gente recebe escolas, igrejas, empresas e
            famílias em meio à natureza. Aqui, cada evento vira uma história
            pra contar — com muita diversão, segurança e aquele clima de
            acampamento que só o VIPS tem.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={ORCAMENTO_WPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-gold px-7 py-3.5 text-sm font-semibold text-gold-foreground shadow-elegant hover:brightness-105 transition"
            >
              <MessageCircle className="h-4 w-4" />
              Quero um Orçamento
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-3 gap-6 max-w-xl">
            {[
              { k: "+40", v: "Anos de história" },
              { k: "5.000", v: "Pessoas/evento" },
              { k: "500", v: "Pessoas pernoite" },
            ].map((s) => (
              <div key={s.v} className="border-l border-white/30 pl-4">
                <dt className="font-display text-3xl sm:text-4xl text-gold">{s.k}</dt>
                <dd className="text-xs sm:text-sm text-white/80 mt-1">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- BEM-VINDOS ----------------------------- */

function BemVindos() {
  return (
    <section className="relative py-24 sm:py-32 bg-cream">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              Seja bem-vindo
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl text-foreground text-balance">
              Bem-vindo ao Acampamento VIPS
            </h2>
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-foreground/80 text-pretty">
              Há mais de quarenta anos a gente abre as portas pra receber grupos
              de todos os tamanhos — de 50 a 5.000 pessoas! Temos lugar pra todo
              mundo dormir (até 500 pernoites), muita área verde pra explorar e
              uma equipe que curte fazer acontecer. Fica pertinho de São Paulo,
              Sorocaba e São Roque, com acesso fácil pela Castelo Branco ou
              Raposo Tavares. Vem viver essa experiência com a gente!
            </p>
          </div>

          <ul className="lg:col-span-5 grid sm:grid-cols-2 gap-4">
            {[
              { icon: Trees, t: "Natureza", d: "Muito verde e ar puro pra curtir", color: "text-primary", bg: "bg-primary/10" },
              { icon: ShieldCheck, t: "Segurança", d: "Equipe atenta 24 horas por dia", color: "text-sky", bg: "bg-sky/10" },
              { icon: Trophy, t: "Tradição", d: "Desde 1974, histórias sem fim", color: "text-gold-foreground", bg: "bg-gold/30" },
              { icon: Sparkles, t: "Diversão", d: "Atividades pra todas as idades", color: "text-coral", bg: "bg-coral/10" },
            ].map(({ icon: Icon, t, d, color, bg }) => (
              <li
                key={t}
                className="rounded-2xl border border-border bg-card p-5 shadow-soft hover:-translate-y-1 transition"
              >
                <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${bg}`}>
                  <Icon className={`h-6 w-6 ${color}`} aria-hidden />
                </span>
                <h3 className="mt-3 font-display text-lg text-foreground">{t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- MAPA -------------------------------- */

function Mapa() {
  return (
    <section className="py-24 sm:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            Mapa
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl text-balance">
            Explore Nosso Espaço
          </h2>
          <p className="mt-5 text-base sm:text-lg text-muted-foreground text-pretty">
            Dá uma olhada em tudo que o VIPS tem! Piscinas, quadras, trilhas,
            salões e muito mais esperando por você e sua galera.
          </p>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <button
              type="button"
              aria-label="Ampliar mapa do Acampamento VIPS"
              className="group relative mt-12 block w-full overflow-hidden rounded-3xl border border-border bg-card shadow-elegant"
            >
              <img
                src={mapaUrl}
                alt="Mapa ilustrado do Acampamento VIPS mostrando estacionamento, piscinas, campos, alojamentos e demais áreas"
                width={1480}
                height={1040}
                loading="lazy"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-background/95 px-4 py-2 text-xs font-semibold text-foreground shadow-soft">
                <ZoomIn className="h-3.5 w-3.5" /> Clique para ampliar
              </span>
            </button>
          </DialogTrigger>
          <DialogContent className="max-w-[95vw] sm:max-w-5xl p-2 sm:p-3">
            <DialogTitle className="sr-only">Mapa do Acampamento VIPS</DialogTitle>
            <img
              src={mapaUrl}
              alt="Mapa ampliado do Acampamento VIPS"
              className="w-full h-auto rounded-xl"
            />
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}

/* ------------------------- SEÇÕES DE CATEGORIA ------------------------ */

interface CategoryProps {
  id: string;
  eyebrow: string;
  title: string;
  body: React.ReactNode;
  image: string;
  imageAlt: string;
  cta: { href: string; label: string };
  reverse?: boolean;
  background?: "cream" | "background" | "forest";
}

function CategorySection({
  id,
  eyebrow,
  title,
  body,
  image,
  imageAlt,
  cta,
  reverse,
  background = "background",
}: CategoryProps) {
  const bgClass =
    background === "cream"
      ? "bg-cream"
      : background === "forest"
        ? "bg-gradient-forest text-white"
        : "bg-background";
  const eyebrowColor =
    background === "forest" ? "text-gold" : "text-primary";
  const bodyColor =
    background === "forest" ? "text-white/85" : "text-foreground/80";

  return (
    <section id={id} className={`py-24 sm:py-32 ${bgClass}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className={`${reverse ? "lg:order-2" : ""}`}>
            <span
              className={`text-xs font-semibold uppercase tracking-[0.22em] ${eyebrowColor}`}
            >
              {eyebrow}
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl text-balance">
              {title}
            </h2>
            <div className={`mt-6 space-y-4 text-base sm:text-lg leading-relaxed text-pretty ${bodyColor}`}>
              {body}
            </div>
            <a
              href={cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-gold px-7 py-3.5 text-sm font-semibold text-gold-foreground shadow-soft hover:brightness-105 transition"
            >
              <MessageCircle className="h-4 w-4" />
              {cta.label}
            </a>
          </div>

          <div className={`${reverse ? "lg:order-1" : ""}`}>
            <div className="relative overflow-hidden rounded-3xl shadow-elegant aspect-[4/3]">
              <img
                src={image}
                alt={imageAlt}
                width={1280}
                height={960}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Escolas() {
  return (
    <CategorySection
      id="escolas"
      eyebrow="Escolas"
      title="Dia de Aventura para as Escolas"
      background="cream"
      image={escolasUrl}
      imageAlt="Crianças brincando ao ar livre em atividade escolar no Acampamento VIPS"
      cta={{ href: ESCOLAS_WPP, label: "Quero Saber Mais" }}
      body={
        <>
          <p>
            Aqui a aula sai da sala e vai pro ar livre! A gente monta uma
            programação cheia de atividades que combinam com a grade curricular
            da escola: jogos, gincanas, teatro, quizzes e muita coisa divertida.
          </p>
          <p>
            O importante é que os alunos aprendam de um jeito diferente, se
            conectem e levem memórias incríveis pra casa. Tudo isso com
            segurança e muita energia boa!
          </p>
        </>
      }
    />
  );
}

function Igrejas() {
  return (
    <CategorySection
      id="igrejas"
      eyebrow="Igrejas & Retiros"
      title="Retiros e Encontros de Igreja"
      reverse
      image={igrejasUrl}
      imageAlt="Grupo reunido em retiro espiritual ao ar livre em meio à natureza"
      cta={{ href: IGREJAS_WPP, label: "Quero Agendar" }}
      body={
        <p>
          Precisa de um lugar tranquilo e cheio de natureza pra realizar seu
          retiro, encontro de jovens ou conferência? O VIPS é o cenário
          perfeito! Aqui dá pra reunir a galera pra momentos de reflexão,
          comunhão e crescimento — com toda a estrutura que você precisa.
        </p>
      }
    />
  );
}

function Eventos() {
  const itens = [
    "Casamentos",
    "Confraternizações",
    "Eventos corporativos",
    "Festas familiares",
    "Treinamentos empresariais",
    "Eventos sociais",
  ];
  return (
    <CategorySection
      id="eventos"
      eyebrow="Eventos & Locações"
      title="Seu Evento num Cenário Incrível"
      background="cream"
      image={eventosUrl}
      imageAlt="Decoração elegante de evento ao ar livre sob árvores com iluminação"
      cta={{ href: EVENTOS_WPP, label: "Quero Fazer Aqui" }}
      body={
        <>
          <p>O VIPS é o lugar ideal pra comemorar e reunir a galera:</p>
          <ul className="grid sm:grid-cols-2 gap-2 pt-2">
            {itens.map((i) => (
              <li key={i} className="flex items-center gap-2 text-base">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold" />
                {i}
              </li>
            ))}
          </ul>
          <p className="pt-2">
            Só a alguns minutinhos de Sorocaba e com fácil acesso de São
            Paulo, você encontra um espaço natural lindo pra transformar
            qualquer ocasião numa festa inesquecível.
          </p>
        </>
      }
    />
  );
}

/* ----------------------------- LOCALIZAÇÃO ---------------------------- */

function Localizacao() {
  return (
    <section id="localizacao" className="py-24 sm:py-32 bg-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              Localização
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl text-balance">
              Onde a Gente Fica
            </h2>
            <p className="mt-6 text-base sm:text-lg text-foreground/80 text-pretty">
              Fica super fácil chegar até a gente! De São Paulo, Sorocaba ou
              São Roque é só pegar a Castelo Branco ou a Raposo Tavares.
              Em pouco tempo você já tá no meio da natureza, pronto pra curtir.
            </p>

            <address className="not-italic mt-8 rounded-2xl border border-border bg-card p-6 shadow-soft">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden />
                <div>
                  <p className="font-semibold text-foreground">Acampamento VIPS</p>
                  <p className="text-foreground/80 mt-1">
                    Estrada Vicinal João Vermelho, 3547
                    <br />
                    Salto de Pirapora · Sorocaba/SP
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" aria-hidden />
                <a
                  href="tel:+5515997884313"
                  className="text-foreground/90 hover:text-primary font-medium"
                >
                  (15) 99788-4313
                </a>
              </div>
            </address>

            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft hover:brightness-110 transition"
            >
              <MapPin className="h-4 w-4" />
              Ver no Mapa
            </a>
          </div>

          <div className="aspect-square sm:aspect-video lg:aspect-square overflow-hidden rounded-3xl border border-border shadow-elegant">
            <iframe
              src={MAPS_EMBED}
              title="Mapa de localização do Acampamento VIPS"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- CTA FINAL ----------------------------- */

function CtaFinal() {
  return (
    <section id="contato" className="relative py-24 sm:py-32 overflow-hidden bg-gradient-forest text-white">
      <div className="absolute inset-0 opacity-[0.08] pointer-events-none" aria-hidden>
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-gold blur-3xl" />
        <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-primary blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
          Vamos Conversar
        </span>
        <h2 className="mt-4 font-display text-3xl sm:text-5xl lg:text-6xl text-balance">
          Bora Planejar Seu Próximo Rolê?
        </h2>
        <p className="mt-6 text-base sm:text-lg text-white/85 max-w-2xl mx-auto text-pretty">
          Chama a gente no WhatsApp e descobre como transformar seu evento numa
          experiência que ninguém vai esquecer.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={ORCAMENTO_WPP}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-full bg-gradient-gold px-9 py-4 text-base font-semibold text-gold-foreground shadow-elegant hover:brightness-105 transition"
          >
            <MessageCircle className="h-5 w-5" />
            Chamar no WhatsApp
          </a>
          <a
            href="tel:+5515997884313"
            className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-4 text-base font-semibold text-white hover:bg-white/10 transition"
          >
            <Phone className="h-5 w-5" />
            (15) 99788-4313
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- FOOTER ------------------------------- */

function Footer() {
  return (
    <footer className="bg-[oklch(0.16_0.02_145)] text-white/85">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid gap-12 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <a
            href={withParams("#inicio")}
            className="flex items-center gap-3"
            aria-label="Acampamento VIPS"
          >
            <img
              src={logoUrl}
              alt=""
              width={56}
              height={56}
              className="h-14 w-14 object-contain"
            />
            <span className="font-display text-xl text-white">Acampamento VIPS</span>
          </a>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/70">
            Há mais de 40 anos a gente recebe escolas, igrejas, empresas e
            famílias num espaço cheio de natureza, diversão e boas energias em
            Salto de Pirapora/SP.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href="https://www.instagram.com/acampavips/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram do Acampamento VIPS"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 hover:bg-white/10 transition"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href="https://www.facebook.com/acampavips"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook do Acampamento VIPS"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 hover:bg-white/10 transition"
            >
              <Facebook className="h-5 w-5" />
            </a>
            <a
              href={ORCAMENTO_WPP}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp do Acampamento VIPS"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 hover:bg-white/10 transition"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-white text-lg">Links rápidos</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={withParams(n.href)} className="text-white/70 hover:text-gold transition">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-white text-lg">Contato</h3>
          <address className="not-italic mt-4 space-y-3 text-sm text-white/70">
            <p>
              Estrada Vicinal João Vermelho, 3547
              <br />
              Salto de Pirapora · Sorocaba/SP
            </p>
            <p>
              <a href="tel:+5515997884313" className="hover:text-gold">
                (15) 99788-4313
              </a>
            </p>
          </address>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>© {new Date().getFullYear()} Acampamento VIPS · Todos os direitos reservados</p>
          <p>Desde 1974 · Salto de Pirapora/SP</p>
        </div>
      </div>
    </footer>
  );
}

/* ----------------------- WHATSAPP FLUTUANTE -------------------------- */

function FloatingWhatsApp() {
  return (
    <a
      href={ORCAMENTO_WPP}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-elegant hover:scale-105 transition"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
