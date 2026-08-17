import { useState, type ComponentType } from "react";
import {
  Menu,
  X,
  Volume2,
  Lightbulb,
  Projector,
  Headphones,
  Building2,
  Sparkles,
  ShieldCheck,
  Clock,
  Wrench,
  Users,
  Trophy,
  HeartHandshake,
  MessageCircle,
  Mail,
  Phone,
  Instagram,
  Quote,
  ArrowRight,
  CheckCircle2,
  Star,
} from "lucide-react";
import heroImg from "./assets/hero-event.jpg";
import somImg from "./assets/service-som.jpg";
import iluminacaoImg from "./assets/service-iluminacao.jpg";
import projecaoImg from "./assets/service-projecao.jpg";
import logoWhite from "./assets/logo-white.png";
import logoBlack from "./assets/logo-black.png";

const WHATSAPP_NUMBER = "5511977005178";
const WHATSAPP_MSG = encodeURIComponent(
  "Olá! Gostaria de solicitar um orçamento para locação de equipamentos audiovisuais.",
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`;

function App() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground antialiased">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <Differentials />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default App;

/* ---------- NAVBAR ---------- */
function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#sobre", label: "Sobre" },
    { href: "#servicos", label: "Serviços" },
    { href: "#diferenciais", label: "Diferenciais" },
    { href: "#depoimentos", label: "Depoimentos" },
    { href: "#contato", label: "Contato" },
  ];
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/40 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
        <a href="#top" className="flex items-center">
          <img src={logoWhite} alt="Dínamo Eventos" className="h-9 w-auto md:h-10" />
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-transform hover:scale-105 md:inline-flex"
        >
          <MessageCircle className="h-4 w-4" />
          Orçamento
        </a>
        <button
          className="rounded-lg border border-border p-2 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-border/40 bg-background/95 md:hidden">
          <nav className="flex flex-col gap-1 px-6 py-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-3 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
            >
              <MessageCircle className="h-4 w-4" />
              Solicitar Orçamento
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-hero)" }} aria-hidden />
      <div
        className="absolute inset-0 -z-10 opacity-70"
        style={{ background: "var(--gradient-radial)" }}
        aria-hidden
      />
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-primary-glow">
            <Sparkles className="h-3.5 w-3.5" />
            Locação Audiovisual Premium
          </div>
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
            Seu evento no palco.{" "}
            <span className="bg-[image:var(--gradient-primary)] bg-clip-text text-transparent">
              A técnica, invisível.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Som, iluminação e projeção com montagem, operação e suporte técnico presencial do
            início ao fim — para casamentos, formaturas, convenções e eventos corporativos que não
            podem falhar.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition-all hover:scale-[1.03]"
            >
              <MessageCircle className="h-4 w-4" />
              Solicitar Orçamento via WhatsApp
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-7 py-4 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:bg-secondary"
            >
              Ver Nossos Serviços
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground">
            {["Montagem inclusa", "Operação técnica presencial", "Equipamentos de alta performance"].map(
              (f) => (
                <div key={f} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary-glow" />
                  {f}
                </div>
              ),
            )}
          </div>
        </div>

        <div className="relative">
          <div
            className="absolute -inset-4 rounded-3xl opacity-40 blur-3xl"
            style={{ background: "var(--gradient-primary)" }}
            aria-hidden
          />
          <div className="relative overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-card)]">
            <img
              src={heroImg}
              alt="Palco com equipamentos audiovisuais Dínamo Eventos iluminado em roxo"
              width={1600}
              height={1200}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/60 to-transparent p-6">
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 animate-pulse rounded-full bg-primary-glow" />
                <span className="text-xs uppercase tracking-widest text-muted-foreground">
                  Ao vivo • Suporte técnico full-time
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- STATS ---------- */
function Stats() {
  const items = [
    { value: "10+", label: "Anos de experiência" },
    { value: "500+", label: "Eventos entregues" },
    { value: "100%", label: "Suporte presencial" },
    { value: "24/7", label: "Prontidão técnica" },
  ];
  return (
    <section className="border-y border-border/50 bg-secondary/30 py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 md:grid-cols-4">
        {items.map((s) => (
          <div key={s.label} className="text-center">
            <div className="font-display text-3xl font-bold text-foreground md:text-4xl">{s.value}</div>
            <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- ABOUT ---------- */
function About() {
  return (
    <section id="sobre" className="py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2">
        <div className="relative">
          <div
            className="absolute -inset-6 rounded-3xl opacity-30 blur-3xl"
            style={{ background: "var(--gradient-primary)" }}
            aria-hidden
          />
          <div className="relative overflow-hidden rounded-2xl border border-border">
            <img
              src={somImg}
              alt="Mesa de som e controlador DJ com iluminação roxa"
              width={1000}
              height={800}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)] md:block">
            <div className="font-display text-4xl font-bold text-primary-glow">10+</div>
            <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
              Anos no mercado
            </div>
          </div>
        </div>

        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-primary-glow">
            Sobre a Dínamo
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight md:text-4xl">
            Técnica invisível. Resultado inesquecível.
          </h2>
          <div className="mt-6 space-y-4 text-muted-foreground">
            <p>
              Com mais de 10 anos de mercado, a Dínamo Eventos nasceu para descomplicar a vida de
              quem produz eventos. Trabalhamos com locação, instalação e montagem de sistemas de
              som, iluminação e projeção para os mais diversos formatos — de festas corporativas e
              casamentos a lançamentos de produto e festas de música eletrônica.
            </p>
            <p>
              Nossa filosofia é simples:{" "}
              <span className="font-semibold text-foreground">
                a técnica deve ser invisível e funcional
              </span>
              . Você foca nos convidados, nos discursos, na celebração. Nós cuidamos de cada watt,
              lúmen e pixel para que tudo funcione exatamente como precisa funcionar — sem perder a
              excelência no atendimento e na entrega.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              { icon: ShieldCheck, text: "Precisão técnica absoluta" },
              { icon: Clock, text: "Pontualidade rigorosa" },
              { icon: HeartHandshake, text: "Consultoria personalizada" },
              { icon: Users, text: "Profissionais capacitados" },
            ].map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-3 rounded-xl border border-border bg-card/60 px-4 py-3"
              >
                <Icon className="h-5 w-5 text-primary-glow" />
                <span className="text-sm font-medium">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- SERVICES ---------- */
function Services() {
  const services = [
    {
      icon: Volume2,
      img: somImg,
      title: "Sonorização Profissional",
      desc: "Sistemas de som dimensionados para cada ambiente. Áudio cristalino do primeiro ao último convidado, sem falhas ou interferências.",
      items: ["Line array e sub-graves portáteis", "Microfones e headsets", "Mesa técnica calibrada"],
    },
    {
      icon: Lightbulb,
      img: iluminacaoImg,
      title: "Iluminação Cênica",
      desc: "Uplights, moving heads e efeitos que criam atmosfera. Do romântico ao impactante — o design de luz certo para cada momento.",
      items: ["Moving heads e beams", "Par LED para pista de dança", "Programação em tempo real"],
    },
    {
      icon: Projector,
      img: projecaoImg,
      title: "Projeção & Vídeo",
      desc: "Telões, projetores de alta luminosidade e switchers para apresentações corporativas, videowalls e transmissões impecáveis.",
      items: ["Projetores de alta lúmens", "Telões retráteis e painéis de LED", "Switching de vídeo ao vivo"],
    },
    {
      icon: Headphones,
      title: "CDJs & DJ Setup",
      desc: "Estrutura completa para DJs — CDJs de referência, mixers profissionais e controladores prontos para performance.",
      items: ["CDJs, mixers e controladoras", "Toca-discos e DJ samplers", "Processadores de efeitos"],
    },
    {
      icon: Building2,
      title: "Sonorização Ambiente",
      desc: "Instalação fixa de áudio para lojas, escritórios e espaços comerciais — cabeamento de alta qualidade e som uniforme em todos os ambientes.",
      items: ["Caixas acústicas de embutir", "Cabeamento profissional", "Equalização de frequências"],
    },
    {
      icon: Wrench,
      title: "Consultoria & Montagem",
      desc: "Antes do evento, desenhamos a solução ideal. No dia, entregamos tudo montado, testado e pronto para começar.",
      items: ["Visita técnica ao local", "Montagem antecipada", "Desmontagem organizada"],
    },
  ];

  return (
    <section id="servicos" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-primary-glow">
            Serviços & Soluções
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight md:text-4xl">
            Infraestrutura audiovisual completa,{" "}
            <span className="bg-[image:var(--gradient-primary)] bg-clip-text text-transparent">
              montada e operada
            </span>{" "}
            por especialistas.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Cada solução resolve um problema real: o medo da falha técnica, o estresse da logística,
            a busca por fornecedores confiáveis. Da consultoria à desmontagem, você não lida com
            nada sozinho.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  icon: Icon,
  img,
  title,
  desc,
  items,
}: {
  icon: ComponentType<{ className?: string }>;
  img?: string;
  title: string;
  desc: string;
  items: string[];
}) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card/60 transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-[var(--shadow-glow)]">
      {img ? (
        <div className="relative aspect-[5/3] overflow-hidden">
          <img
            src={img}
            alt={title}
            width={1000}
            height={800}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
        </div>
      ) : (
        <div className="aspect-[5/3] bg-[image:var(--gradient-radial)]" />
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary-glow">
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="font-display text-xl font-semibold">{title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
        <ul className="mt-4 space-y-1.5">
          {items.map((it) => (
            <li key={it} className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-primary-glow" />
              {it}
            </li>
          ))}
        </ul>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary-glow transition-colors hover:text-primary"
        >
          Solicitar orçamento
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </div>
  );
}

/* ---------- DIFFERENTIALS ---------- */
function Differentials() {
  const diffs = [
    {
      icon: ShieldCheck,
      title: "Zero complexidade logística",
      desc: "Cuidamos de tudo: transporte, montagem, operação e desmontagem. Você recebe o evento pronto.",
    },
    {
      icon: Wrench,
      title: "Equipamentos de alto desempenho",
      desc: "Marcas de referência internacional, testados e revisados antes de cada evento.",
    },
    {
      icon: Users,
      title: "Suporte técnico presencial",
      desc: "Nossa equipe fica no evento do início ao fim. Se algo mudar, resolvemos em segundos.",
    },
    {
      icon: Clock,
      title: "Pontualidade rigorosa",
      desc: "Chegamos com folga, montamos antes do horário e entregamos tudo testado.",
    },
    {
      icon: Trophy,
      title: "10+ anos de expertise",
      desc: "Nossa equipe acumula mais de uma década em produções sociais e corporativas.",
    },
    {
      icon: HeartHandshake,
      title: "Consultoria antes do sim",
      desc: "Ajudamos a definir a estrutura ideal para o seu evento — sem vender o que você não precisa.",
    },
  ];

  return (
    <section id="diferenciais" className="relative overflow-hidden py-24">
      <div
        className="absolute inset-0 -z-10 opacity-40"
        style={{ background: "var(--gradient-radial)" }}
        aria-hidden
      />
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-primary-glow">
            Por que Dínamo
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight md:text-4xl">
            O amador entrega equipamento.{" "}
            <span className="bg-[image:var(--gradient-primary)] bg-clip-text text-transparent">
              Nós entregamos tranquilidade.
            </span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Comparar preço com prestadores amadores é comparar coisas diferentes. O custo do erro
            técnico em um evento é sempre maior do que o investimento em uma operação profissional.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {diffs.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-border bg-card/60 p-6 transition-all hover:border-primary/50"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[image:var(--gradient-primary)] text-primary-foreground shadow-[var(--shadow-glow)]">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- TESTIMONIALS (dual-direction infinite marquee) ---------- */
function Testimonials() {
  const items = [
    {
      quote:
        "Fizemos nosso casamento com a Dínamo. O pessoal superou demais as nossas expectativas! O Felipe foi excepcional, entendeu exatamente nosso estilo e tocou um setlist que animou a galera do começo ao fim, além de ser muito gente fina. Só elogios!!",
      name: "Caio MF",
      role: "Casamento",
    },
    {
      quote: "Serviço 10! Desde o atendimento até a retirada! Voltarei a solicitar novamente!",
      name: "Alberto Procopio Pires Filho",
      role: "Cliente",
    },
    {
      quote: "Melhor empresa de locação de equipamentos!! CDJs sempre atualizados e em perfeito estado!! E ótimo preço!",
      name: "Ricardo Bertello",
      role: "DJ",
    },
    {
      quote:
        "Serviço nota 10, há alguns anos já conheço e uso. Esse sábado fiz um evento com o setup completo da empresa, também iluminação, e foi 10.",
      name: "Charles Alberti",
      role: "Local Guide",
    },
    {
      quote:
        "A melhor empresa que trabalhei em São Paulo. Sou DJ e realizei alguns casamentos e formaturas na cidade de São Paulo e região. Precisei contratar a Dínamo para os serviços de locação de caixas, iluminação e equipamentos. Foi a empresa mais atenciosa.",
      name: "Loof",
      role: "DJ • Local Guide",
    },
    {
      quote:
        "Equipamentos top de linha, últimos lançamentos em equipamentos Pioneer DJ (mixers, CDJs, controladoras), caixas QSC, monitores de estúdio. Atendem a quaisquer tipos de eventos e DJs.",
      name: "Luciano Rodrigo Ribeiro",
      role: "Cliente",
    },
    {
      quote:
        "Profissionais excelentes, entendem do assunto e conhecem os equipamentos com detalhes, além de dar todo o suporte ao cliente. Parabéns e obrigado!",
      name: "Vinhetando Multimídia",
      role: "Parceiro",
    },
    {
      quote:
        "Para quem busca um trabalho de qualidade, equipamentos em excelente estado de conservação e atendimento especializado, eu recomendo muitíssimo.",
      name: "Murilo Bispo",
      role: "Cliente",
    },
    {
      quote: "Atendimento 100%. Fora os equipamentos super novinhos. Parabéns! 🙌👏",
      name: "Victor Berni",
      role: "DJ",
    },
    {
      quote: "Atendimento impecável… super profissionais… indico muito. Parceria de qualidade.",
      name: "Tico Papacena",
      role: "Cliente",
    },
  ];

  const mid = Math.ceil(items.length / 2);
  const rowA = [...items.slice(0, mid), ...items.slice(0, mid)];
  const rowB = [...items.slice(mid), ...items.slice(mid)];

  return (
    <section id="depoimentos" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-primary-glow">
            Prova social
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold md:text-4xl">
            Clientes que dormem tranquilos na véspera.
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Avaliações reais dos clientes da Dínamo no Google.
          </p>
        </div>
      </div>

      <div className="mt-14 space-y-6">
        <MarqueeRow items={rowA} direction="left" />
        <MarqueeRow items={rowB} direction="right" />
      </div>
    </section>
  );
}

function MarqueeRow({
  items,
  direction,
}: {
  items: { quote: string; name: string; role: string }[];
  direction: "left" | "right";
}) {
  return (
    <div className="marquee-mask group overflow-hidden">
      <div
        className={`flex w-max gap-6 pl-6 group-hover:[animation-play-state:paused] ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }`}
      >
        {items.map((t, i) => (
          <figure
            key={`${t.name}-${i}`}
            className="flex w-[320px] shrink-0 flex-col rounded-2xl border border-border bg-card/60 p-7 md:w-[380px]"
          >
            <div className="flex items-center justify-between">
              <Quote className="h-8 w-8 text-primary-glow/70" />
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-3.5 w-3.5 fill-primary-glow text-primary-glow" />
                ))}
              </div>
            </div>
            <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-6 border-t border-border/70 pt-5">
              <div className="font-semibold">{t.name}</div>
              <div className="mt-0.5 text-xs text-muted-foreground">{t.role} • Avaliação no Google</div>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/* ---------- FINAL CTA ---------- */
function FinalCTA() {
  return (
    <section id="contato" className="relative overflow-hidden py-24">
      <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-hero)" }} aria-hidden />
      <div className="mx-auto max-w-5xl px-6">
        <div className="overflow-hidden rounded-3xl border border-primary/30 bg-card/60 p-10 backdrop-blur md:p-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_1fr] md:items-center">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.25em] text-primary-glow">
                Vamos conversar
              </div>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight md:text-4xl">
                Garantia de execução impecável para o seu próximo evento.
              </h2>
              <p className="mt-4 text-muted-foreground">
                Nos conte a data, o local e o tipo de evento. Em minutos entramos em contato com
                um diagnóstico técnico e um orçamento sob medida — sem compromisso.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-7 py-4 text-sm font-semibold text-whatsapp-foreground transition-transform hover:scale-105"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href="mailto:rafael@dinamoeventos.com.br"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-7 py-4 text-sm font-semibold transition-colors hover:bg-secondary"
                >
                  <Mail className="h-4 w-4" />
                  Falar com Especialista
                </a>
              </div>
            </div>
            <div className="space-y-4 rounded-2xl border border-border bg-background/40 p-6">
              <ContactRow icon={Phone} label="WhatsApp" value="(11) 97700-5178" />
              <ContactRow icon={Phone} label="Telefone Fixo" value="(11) 2021-6162" />
              <ContactRow icon={Mail} label="E-mail" value="rafael@dinamoeventos.com.br" />
              <ContactRow icon={Clock} label="Horário" value="Seg a Sex • 09h às 17h" />
              <ContactRow icon={Instagram} label="Instagram" value="@dinamo.eventos" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 grid h-9 w-9 place-items-center rounded-lg bg-primary/15 text-primary-glow">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <div className="text-[11px] uppercase tracking-widest text-muted-foreground">{label}</div>
        <div className="text-sm font-medium">{value}</div>
      </div>
    </div>
  );
}

/* ---------- FOOTER ---------- */
function Footer() {
  return (
    <footer className="border-t border-border/60 bg-background py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <img src={logoBlack} alt="Dínamo Eventos" className="h-8 w-auto opacity-90 invert" />
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Dínamo Eventos. Todos os direitos reservados.
        </p>
        <a
          href="https://instagram.com/dinamo.eventos"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground"
        >
          <Instagram className="h-4 w-4" />
          @dinamo.eventos
        </a>
      </div>
    </footer>
  );
}

/* ---------- WHATSAPP FLOAT ---------- */
function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-6 right-6 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-[var(--shadow-glow)] transition-transform hover:scale-110"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
