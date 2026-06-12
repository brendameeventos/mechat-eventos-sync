import { createFileRoute } from "@tanstack/react-router";
import {
  MessageCircle,
  Users,
  Zap,
  BarChart3,
  Calendar,
  FileText,
  Bot,
  Instagram,
  Plug,
  ArrowRight,
  Check,
  Clock,
  TrendingUp,
  Search,
  Inbox,
  ShieldCheck,
  Sparkles,
  PhoneCall,
  Workflow,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MeChat — Atendimento, vendas e gestão em uma única plataforma" },
      {
        name: "description",
        content:
          "Transforme seu WhatsApp em uma central completa de atendimento. MeChat conecta conversas, leads e propostas ao sistema MeEventos.",
      },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <SocialProof />
        <Challenges />
        <ComparisonTable />
        <FeatureGrid />
        <Integration />
        <Automation />
        <Channels />
        <Results />
        <ForWho />
        <Plans />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

/* ------------------------------ HEADER ------------------------------ */

function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
      <div className="container-page flex h-16 items-center justify-between">
        <a href="#" className="flex items-center gap-2 font-display font-bold text-lg">
          <Logo />
          <span>MeChat</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#recursos" className="hover:text-foreground transition-colors">Recursos</a>
          <a href="#integracao" className="hover:text-foreground transition-colors">Integração</a>
          <a href="#planos" className="hover:text-foreground transition-colors">Planos</a>
          <a href="#faq" className="hover:text-foreground transition-colors">FAQ</a>
        </nav>
        <div className="flex items-center gap-2">
          <a href="#demo" className="btn-primary text-sm">
            Solicitar demonstração
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}

function Logo() {
  return (
    <span className="grid place-items-center h-8 w-8 rounded-lg bg-brand text-white shadow-[0_8px_24px_-8px_var(--brand)]">
      <MessageCircle className="h-4 w-4" strokeWidth={2.5} />
    </span>
  );
}

/* ------------------------------ HERO ------------------------------ */

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] glow-brand pointer-events-none" />

      <div className="container-page relative pt-20 pb-24 lg:pt-28 lg:pb-32">
        <div className="max-w-3xl">
          <span className="eyebrow">
            <Sparkles className="h-3.5 w-3.5" /> Integrado à plataforma MeEventos
          </span>
          <h1 className="mt-5 text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
            Transforme seu WhatsApp em uma <span className="text-brand">central de atendimento</span> e vendas
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl">
            Gerencie atendimentos, acompanhe leads e elabore propostas em um só lugar. Com o MeChat,
            tudo fica conectado de forma nativa ao sistema que já faz parte da sua operação.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#demo" className="btn-primary">
              Solicitar demonstração <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#recursos" className="btn-ghost">
              Conhecer recursos
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-2"><Check className="h-4 w-4 text-brand" /> Sem fidelidade</span>
            <span className="flex items-center gap-2"><Check className="h-4 w-4 text-brand" /> API Oficial ou Não Oficial</span>
            <span className="flex items-center gap-2"><Check className="h-4 w-4 text-brand" /> Múltiplos atendentes</span>
          </div>
        </div>

        <HeroMockup />
      </div>
    </section>
  );
}

function HeroMockup() {
  return (
    <div className="relative mt-16 lg:mt-20">
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-brand/20 via-transparent to-brand-soft/30 blur-2xl" />
      <div className="relative rounded-2xl border border-border bg-card shadow-2xl shadow-brand/10 overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-muted/40">
          <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-brand-soft" />
          <span className="h-2.5 w-2.5 rounded-full bg-brand" />
          <span className="ml-3 text-xs text-muted-foreground font-mono">app.mechat.com.br/atendimentos</span>
        </div>

        <div className="grid grid-cols-12 min-h-[440px]">
          {/* Sidebar */}
          <aside className="col-span-2 hidden md:flex flex-col gap-1 p-3 border-r border-border bg-muted/30">
            {[
              { icon: Inbox, label: "Caixa" },
              { icon: Users, label: "Equipe" },
              { icon: TrendingUp, label: "Funil" },
              { icon: FileText, label: "Propostas" },
              { icon: BarChart3, label: "Relatórios" },
            ].map((item, i) => (
              <div
                key={item.label}
                className={`flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-medium ${
                  i === 0 ? "bg-brand/10 text-brand-deep" : "text-muted-foreground"
                }`}
              >
                <item.icon className="h-3.5 w-3.5" />
                {item.label}
              </div>
            ))}
          </aside>

          {/* Conversation list */}
          <div className="col-span-12 md:col-span-4 border-r border-border">
            <div className="p-3 border-b border-border flex items-center gap-2">
              <Search className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Buscar conversa…</span>
            </div>
            {[
              { name: "Mariana Costa", msg: "Vocês têm disponibilidade dia 18?", time: "agora", unread: 2, color: "bg-brand" },
              { name: "Pedro Lima", msg: "Posso receber a proposta?", time: "2m", unread: 1, color: "bg-foreground" },
              { name: "Buffet Lumiere", msg: "Confirmado para sábado ✓", time: "12m", color: "bg-muted-foreground" },
              { name: "Júlia Andrade", msg: "Ótimo, vou conversar com meu marido", time: "1h", color: "bg-brand-deep" },
            ].map((c, i) => (
              <div
                key={c.name}
                className={`flex items-start gap-3 px-3 py-3 border-b border-border ${
                  i === 0 ? "bg-brand/5" : ""
                }`}
              >
                <div className={`h-9 w-9 rounded-full ${c.color} text-white grid place-items-center text-xs font-semibold`}>
                  {c.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <p className="text-sm font-semibold truncate">{c.name}</p>
                    <span className="text-[10px] text-muted-foreground">{c.time}</span>
                  </div>
                  <p className="text-xs text-muted-foreground truncate">{c.msg}</p>
                </div>
                {c.unread && (
                  <span className="ml-1 h-5 min-w-5 px-1.5 rounded-full bg-brand text-white text-[10px] font-bold grid place-items-center">
                    {c.unread}
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Chat + context */}
          <div className="col-span-12 md:col-span-6 flex flex-col">
            <div className="p-3 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-brand text-white grid place-items-center text-xs font-semibold">MC</div>
                <div>
                  <p className="text-sm font-semibold">Mariana Costa</p>
                  <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand inline-block" /> Atribuída a Você · Setor Vendas
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-semibold px-2 py-1 rounded-full bg-brand/10 text-brand-deep">
                Lead quente
              </span>
            </div>
            <div className="flex-1 p-4 space-y-3 bg-muted/20">
              <Bubble side="left">Olá! Vocês têm disponibilidade para casamento dia 18 de outubro?</Bubble>
              <Bubble side="right" brand>
                <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wide opacity-90 mb-1">
                  <Calendar className="h-3 w-3" /> Consultando MeEventos…
                </span>
                Sim! Temos 2 espaços livres nessa data. Posso enviar uma proposta?
              </Bubble>
              <Bubble side="left">Sim, por favor 🙏</Bubble>
              <div className="rounded-xl border border-brand/30 bg-brand/5 p-3 max-w-sm">
                <p className="text-[10px] uppercase tracking-wide text-brand-deep font-semibold flex items-center gap-1.5">
                  <FileText className="h-3 w-3" /> Proposta gerada
                </p>
                <p className="text-sm font-semibold mt-1">Casamento — 18/10 · Salão Cristal</p>
                <p className="text-xs text-muted-foreground">R$ 24.800 · Enviada via MeEventos</p>
              </div>
            </div>
            <div className="p-3 border-t border-border flex items-center gap-2">
              <div className="flex-1 h-9 rounded-full border border-border bg-background px-3 grid place-items-start content-center">
                <span className="text-xs text-muted-foreground self-center">Digite uma resposta…</span>
              </div>
              <button className="h-9 w-9 grid place-items-center rounded-full bg-brand text-white">
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bubble({ children, side, brand }: { children: React.ReactNode; side: "left" | "right"; brand?: boolean }) {
  return (
    <div className={`flex ${side === "right" ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[78%] rounded-2xl px-3.5 py-2 text-sm leading-snug ${
          brand
            ? "bg-brand text-white rounded-br-sm"
            : side === "right"
              ? "bg-foreground text-background rounded-br-sm"
              : "bg-card border border-border rounded-bl-sm"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

/* ------------------------------ SOCIAL PROOF / STATS ------------------------------ */

function SocialProof() {
  const stats = [
    { value: "21×", label: "mais chances de converter respondendo um lead em até 5 minutos" },
    { value: "78%", label: "dos consumidores compram da primeira empresa que responde" },
    { value: "85%", label: "afirmam que a rapidez no atendimento influencia voltar a comprar" },
    { value: "69%", label: "pagariam mais por uma experiência de atendimento melhor" },
  ];
  return (
    <section className="border-y border-border bg-muted/30">
      <div className="container-page py-12 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((s) => (
          <div key={s.value}>
            <p className="font-display text-3xl md:text-4xl font-bold text-brand-deep">{s.value}</p>
            <p className="mt-2 text-sm text-muted-foreground leading-snug">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------ CHALLENGES ------------------------------ */

function Challenges() {
  const items = [
    "Muitas mensagens chegando ao mesmo tempo",
    "Conversas perdidas ou esquecidas",
    "Dependência de um único atendente",
    "Falta de histórico dos atendimentos",
    "Dificuldade para acompanhar negociações",
    "Tempo de resposta elevado",
    "Informações espalhadas em diferentes sistemas",
    "Perda de oportunidades comerciais",
  ];
  return (
    <section className="py-24">
      <div className="container-page">
        <div className="max-w-2xl">
          <span className="eyebrow">O problema</span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold">
            O WhatsApp é o canal principal — mas raramente é organizado o suficiente.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Sua empresa enfrenta alguma destas situações no dia a dia?
          </p>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {items.map((t) => (
            <div
              key={t}
              className="rounded-xl border border-border p-4 text-sm font-medium flex items-start gap-2 bg-card"
            >
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-destructive shrink-0" />
              {t}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ COMPARISON ------------------------------ */

function ComparisonTable() {
  const rows = [
    ["Vários sistemas para controlar informações", "Tudo centralizado, com conexão nativa ao MeEventos"],
    ["Um celular para toda a equipe", "Atendimento compartilhado com múltiplos usuários"],
    ["Conversas perdidas", "Histórico completo e centralizado"],
    ["Falta de acompanhamento", "Relatórios e métricas de desempenho"],
    ["Respostas demoradas", "Distribuição inteligente e respostas rápidas"],
    ["Dependência de pessoas", "Processos estruturados e automatizados"],
    ["Informações espalhadas", "Dados integrados à MeEventos em tempo real"],
    ["Controle manual de vendas", "Gestão de oportunidades integrada"],
  ];
  return (
    <section className="py-24 bg-foreground text-background relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] glow-brand opacity-50" />
      <div className="container-page relative">
        <div className="max-w-2xl">
          <span className="eyebrow text-brand-soft">A solução</span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold">Como o MeChat resolve.</h2>
        </div>

        <div className="mt-12 rounded-2xl border border-white/10 overflow-hidden">
          <div className="grid grid-cols-2 bg-white/5 text-xs font-semibold uppercase tracking-wider">
            <div className="px-5 py-4 text-background/60">Antes</div>
            <div className="px-5 py-4 text-brand-soft border-l border-white/10">Com MeChat</div>
          </div>
          {rows.map(([a, b], i) => (
            <div
              key={i}
              className={`grid grid-cols-2 text-sm md:text-base ${
                i % 2 === 0 ? "bg-white/[0.02]" : ""
              }`}
            >
              <div className="px-5 py-4 text-background/70 line-through decoration-destructive/60 decoration-2 underline-offset-2">
                {a}
              </div>
              <div className="px-5 py-4 border-l border-white/10 flex items-start gap-2 font-medium">
                <Check className="h-5 w-5 text-brand shrink-0 mt-0.5" /> {b}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ FEATURE GRID ------------------------------ */

function FeatureGrid() {
  return (
    <section id="recursos" className="py-24">
      <div className="container-page">
        <div className="max-w-2xl">
          <span className="eyebrow">Recursos</span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold">
            Muito mais que um WhatsApp compartilhado.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Enquanto outras plataformas apenas organizam conversas, o MeChat conecta atendimento, vendas e gestão
            no mesmo ambiente — sem sair da conversa.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          <FeatureCard
            icon={Users}
            title="Atendimento colaborativo"
            description="Múltiplos atendentes, um ou vários números, transferência de conversas, setores e filas."
            bullets={["Múltiplos atendentes", "Setores e filas", "Transferência de conversas"]}
          />
          <FeatureCard
            icon={Inbox}
            title="Centralização total"
            description="Todas as conversas em um único lugar com histórico completo e busca rápida."
            bullets={["Histórico completo", "Busca rápida", "Visão unificada do cliente"]}
          />
          <FeatureCard
            icon={TrendingUp}
            title="Gestão de oportunidades"
            description="Registre leads, acompanhe negociações e converta sem sair da conversa."
            bullets={["Funil de vendas", "Leads", "Propostas"]}
          />
          <FeatureCard
            icon={Bot}
            title="IA e automação"
            description="Mensagens automáticas, fluxos, respostas rápidas e assistente de IA integrado."
            bullets={["Assistente de IA", "Fluxos automatizados", "Agendamento de mensagens"]}
          />
          <FeatureCard
            icon={BarChart3}
            title="Relatórios e métricas"
            description="Acompanhe desempenho de cada atendente, fila e canal em tempo real."
            bullets={["Métricas por atendente", "SLA de resposta", "Produtividade"]}
          />
          <FeatureCard
            icon={Instagram}
            title="Multicanal"
            description="WhatsApp e Instagram no mesmo ambiente, com histórico unificado."
            bullets={["WhatsApp", "Instagram Direct", "Histórico unificado"]}
          />
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  description,
  bullets,
}: {
  icon: typeof Users;
  title: string;
  description: string;
  bullets: string[];
}) {
  return (
    <div className="group rounded-2xl border border-border bg-card p-6 hover:border-brand/40 hover:shadow-xl hover:shadow-brand/5 transition-all">
      <div className="h-11 w-11 rounded-xl bg-brand/10 text-brand-deep grid place-items-center group-hover:bg-brand group-hover:text-white transition-colors">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-5 text-xl font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{description}</p>
      <ul className="mt-4 space-y-1.5">
        {bullets.map((b) => (
          <li key={b} className="text-sm flex items-center gap-2">
            <Check className="h-3.5 w-3.5 text-brand" /> {b}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------ INTEGRATION (the big one) ------------------------------ */

function Integration() {
  return (
    <section id="integracao" className="relative py-28 bg-gradient-to-b from-background via-brand/5 to-background overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="container-page relative grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="eyebrow">O grande diferencial</span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold leading-tight">
            Conectado <span className="text-brand">nativamente</span> ao sistema que você já usa.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Outras plataformas exigem alternar entre janelas, planilhas e CRMs. O MeChat consulta agenda,
            cria propostas e move oportunidades no MeEventos — durante a conversa.
          </p>

          <div className="mt-8 space-y-4">
            {[
              { icon: Calendar, t: "Consulta de disponibilidade de data", d: "Veja a agenda da MeEventos sem trocar de tela." },
              { icon: Users, t: "Registro automático de leads", d: "Cada contato vira oportunidade rastreável." },
              { icon: FileText, t: "Propostas comerciais personalizadas", d: "Gere e envie diretamente pela conversa." },
              { icon: Workflow, t: "Gerenciamento do funil de vendas", d: "Mova negócios entre etapas com um clique." },
            ].map((item) => (
              <div key={item.t} className="flex gap-4">
                <div className="h-10 w-10 rounded-lg bg-brand text-white grid place-items-center shrink-0 shadow-lg shadow-brand/30">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold">{item.t}</p>
                  <p className="text-sm text-muted-foreground">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-8 rounded-full bg-brand/20 blur-3xl" />
          <IntegrationDiagram />
        </div>
      </div>
    </section>
  );
}

function IntegrationDiagram() {
  return (
    <div className="relative rounded-3xl border border-border bg-card p-8 shadow-2xl">
      <div className="grid grid-cols-3 items-center gap-4">
        <div className="rounded-2xl border border-border bg-background p-5 text-center">
          <div className="h-12 w-12 mx-auto rounded-xl bg-brand/10 text-brand-deep grid place-items-center">
            <MessageCircle className="h-6 w-6" />
          </div>
          <p className="mt-3 font-semibold text-sm">MeChat</p>
          <p className="text-xs text-muted-foreground">Conversas</p>
        </div>

        <div className="flex flex-col items-center text-brand">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-brand to-transparent" />
          <div className="my-2 px-3 py-1 rounded-full bg-brand text-white text-[10px] font-bold uppercase tracking-wider">
            Nativo
          </div>
          <div className="h-px w-full bg-gradient-to-r from-transparent via-brand to-transparent" />
        </div>

        <div className="rounded-2xl border border-border bg-background p-5 text-center">
          <div className="h-12 w-12 mx-auto rounded-xl bg-foreground text-background grid place-items-center font-display font-bold">
            Me
          </div>
          <p className="mt-3 font-semibold text-sm">MeEventos</p>
          <p className="text-xs text-muted-foreground">Gestão</p>
        </div>
      </div>

      <div className="mt-8 space-y-2">
        {[
          { l: "Agenda sincronizada", v: "tempo real" },
          { l: "Leads e contatos", v: "bidirecional" },
          { l: "Propostas geradas", v: "1 clique" },
          { l: "Funil de vendas", v: "ao vivo" },
        ].map((r) => (
          <div key={r.l} className="flex items-center justify-between text-sm rounded-lg bg-muted/50 px-4 py-2.5">
            <span className="flex items-center gap-2">
              <Check className="h-4 w-4 text-brand" />
              {r.l}
            </span>
            <span className="text-xs font-mono text-brand-deep">{r.v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------ AUTOMATION ------------------------------ */

function Automation() {
  return (
    <section className="py-24">
      <div className="container-page grid lg:grid-cols-2 gap-12 items-center">
        <div className="order-2 lg:order-1 relative rounded-2xl border border-border bg-card p-6 shadow-xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-brand-deep">
            <Bot className="h-4 w-4" /> Assistente IA · MeChat
          </div>
          <div className="mt-4 space-y-3 text-sm">
            <Bubble side="left">Oi! Quero informações sobre buffet pra 80 pessoas</Bubble>
            <Bubble side="right" brand>
              <span className="text-[10px] uppercase tracking-wide opacity-80">IA · respondendo</span>
              <br />
              Claro! Para 80 pessoas, nossos pacotes começam em R$ 9.200. Posso reservar uma data para você?
            </Bubble>
            <div className="rounded-lg bg-muted/60 p-3 text-xs flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-brand" />
              Tempo médio de resposta caiu de <strong>4h 12m</strong> para <strong>38s</strong>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <span className="eyebrow">Produtividade</span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold">Automação com toque humano.</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Reduza tarefas repetitivas sem perder a personalização. A IA do MeChat trabalha em conjunto com sua equipe.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              "Mensagens automáticas de boas-vindas",
              "Fluxos automatizados por setor",
              "Respostas rápidas com variáveis",
              "Agendamento de mensagens com imagens",
              "Assistente de IA treinado no seu negócio",
            ].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="h-6 w-6 rounded-md bg-brand/10 text-brand-deep grid place-items-center">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ CHANNELS ------------------------------ */

function Channels() {
  return (
    <section className="py-24 bg-muted/30 border-y border-border">
      <div className="container-page grid lg:grid-cols-2 gap-12">
        <div>
          <span className="eyebrow">Multicanal</span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold">WhatsApp + Instagram, no mesmo lugar.</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Receba mensagens do Instagram Direct e atenda na mesma caixa, com histórico unificado por cliente.
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-8">
          <h3 className="text-xl font-semibold flex items-center gap-2">
            <Plug className="h-5 w-5 text-brand" /> Escolha sua conexão WhatsApp
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Defina o tipo de conexão que melhor atende ao seu negócio.
          </p>
          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <div className="rounded-xl border-2 border-brand bg-brand/5 p-5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-deep">Recomendada</span>
              <p className="mt-2 font-semibold flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-brand" /> API Oficial
              </p>
              <p className="mt-1 text-xs text-muted-foreground">Conta verificada, alta entregabilidade e selo verde.</p>
            </div>
            <div className="rounded-xl border border-border bg-background p-5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Flexível</span>
              <p className="mt-2 font-semibold flex items-center gap-2">
                <PhoneCall className="h-4 w-4 text-foreground" /> API Não Oficial
              </p>
              <p className="mt-1 text-xs text-muted-foreground">Utilize um número já existente sem migração.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ RESULTS ------------------------------ */

function Results() {
  const items = [
    { icon: Clock, t: "Reduza o tempo de resposta" },
    { icon: Sparkles, t: "Melhore a experiência do cliente" },
    { icon: Users, t: "Organize sua equipe" },
    { icon: Inbox, t: "Centralize informações" },
    { icon: ShieldCheck, t: "Evite perda de oportunidades" },
    { icon: TrendingUp, t: "Acompanhe negociações" },
    { icon: Zap, t: "Aumente a produtividade" },
    { icon: BarChart3, t: "Venda mais" },
  ];
  return (
    <section className="py-24">
      <div className="container-page text-center">
        <span className="eyebrow">Resultados</span>
        <h2 className="mt-4 text-3xl md:text-5xl font-bold max-w-2xl mx-auto">
          O que muda na sua operação a partir do dia um.
        </h2>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((i) => (
            <div key={i.t} className="rounded-xl border border-border p-6 bg-card text-left">
              <i.icon className="h-6 w-6 text-brand" />
              <p className="mt-3 font-semibold leading-tight">{i.t}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ FOR WHO ------------------------------ */

function ForWho() {
  const items = [
    "Recebem muitos contatos pelo WhatsApp",
    "Trabalham com equipes de atendimento",
    "Possuem processos comerciais estruturados",
    "Enviam propostas e orçamentos",
    "Precisam acompanhar negociações",
    "Desejam integrar atendimento e vendas",
  ];
  return (
    <section className="py-24 bg-foreground text-background">
      <div className="container-page grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="eyebrow text-brand-soft">Para quem é</span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold">
            Para empresas que tratam atendimento como motor de vendas.
          </h2>
        </div>
        <ul className="space-y-3">
          {items.map((t) => (
            <li key={t} className="flex items-start gap-3 text-lg">
              <span className="mt-1 h-6 w-6 rounded-md bg-brand text-white grid place-items-center shrink-0">
                <Check className="h-3.5 w-3.5" />
              </span>
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------ PLANS ------------------------------ */

function Plans() {
  const plans = [
    {
      name: "Essencial",
      desc: "Para times pequenos começando no WhatsApp profissional.",
      features: ["1 canal WhatsApp", "Até 3 atendentes", "Histórico completo", "Relatórios básicos"],
    },
    {
      name: "Profissional",
      desc: "Para operações com volume e processo comercial estruturado.",
      features: [
        "Múltiplos canais",
        "Usuários ilimitados*",
        "Integração MeEventos",
        "Funil de vendas e propostas",
        "Automação e fluxos",
      ],
      highlight: true,
    },
    {
      name: "Enterprise",
      desc: "Para empresas que precisam de IA e alta escala.",
      features: [
        "Tudo do Profissional",
        "Assistente de IA",
        "API Oficial WhatsApp",
        "Instagram integrado",
        "SLA dedicado",
      ],
    },
  ];
  return (
    <section id="planos" className="py-24">
      <div className="container-page">
        <div className="max-w-2xl">
          <span className="eyebrow">Planos</span>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold">Estrutura sob medida para o seu negócio.</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Combinamos canais, usuários e IA conforme sua operação. Sem fidelidade.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`rounded-2xl p-7 border ${
                p.highlight
                  ? "bg-foreground text-background border-foreground shadow-2xl relative"
                  : "bg-card border-border"
              }`}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-7 px-3 py-1 rounded-full bg-brand text-white text-[10px] font-bold uppercase tracking-wider">
                  Mais escolhido
                </span>
              )}
              <h3 className="text-xl font-semibold">{p.name}</h3>
              <p className={`mt-2 text-sm ${p.highlight ? "text-background/70" : "text-muted-foreground"}`}>
                {p.desc}
              </p>
              <ul className="mt-6 space-y-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className={`h-4 w-4 mt-0.5 shrink-0 ${p.highlight ? "text-brand-soft" : "text-brand"}`} />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#demo"
                className={`mt-7 inline-flex w-full justify-center items-center gap-2 rounded-full px-5 py-2.5 font-semibold text-sm ${
                  p.highlight ? "bg-brand text-white hover:bg-brand-deep" : "border border-border hover:bg-muted"
                } transition-colors`}
              >
                Solicitar proposta <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs text-muted-foreground">
          *Condições comerciais variam conforme volume, canais e necessidade de assistente de IA. Fale com nosso time
          para um orçamento personalizado.
        </p>
      </div>
    </section>
  );
}

/* ------------------------------ FAQ ------------------------------ */

function FAQ() {
  const faqs = [
    {
      q: "Preciso trocar meu número?",
      a: "Não necessariamente. Existem opções para utilizar números já existentes, conforme a modalidade contratada.",
    },
    { q: "Posso utilizar mais de um número?", a: "Sim." },
    {
      q: "Posso ter vários atendentes?",
      a: "Sim. Diversos usuários podem atuar simultaneamente no mesmo ambiente.",
    },
    {
      q: "Consigo acompanhar minha equipe?",
      a: "Sim. Além de acompanhar cada conversa, é possível verificar relatórios e métricas de desempenho.",
    },
    {
      q: "Posso testar antes de contratar?",
      a: "O MeChat exige configuração personalizada, então não há período de teste. Mas realizamos uma demonstração completa para que você conheça todos os recursos.",
    },
    {
      q: "Possui fidelidade?",
      a: "Não. Você pode solicitar o cancelamento a qualquer momento e continuar utilizando os demais recursos da MeEventos normalmente.",
    },
  ];
  return (
    <section id="faq" className="py-24 bg-muted/30 border-y border-border">
      <div className="container-page max-w-3xl">
        <span className="eyebrow">FAQ</span>
        <h2 className="mt-4 text-3xl md:text-5xl font-bold">Perguntas frequentes</h2>
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <FAQItem key={i} q={f.q} a={f.a} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-semibold"
      >
        {q}
        <ChevronDown className={`h-5 w-5 text-brand transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="px-5 pb-5 text-muted-foreground text-sm leading-relaxed">{a}</div>}
    </div>
  );
}

/* ------------------------------ CTA ------------------------------ */

function CTA() {
  return (
    <section id="demo" className="py-28 relative overflow-hidden bg-brand text-white">
      <div className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, white 1px, transparent 1px), radial-gradient(circle at 80% 60%, white 1px, transparent 1px)",
          backgroundSize: "48px 48px, 64px 64px",
        }} />
      <div className="container-page relative text-center max-w-3xl">
        <h2 className="text-4xl md:text-6xl font-bold leading-tight">
          Solicite uma demonstração do MeChat.
        </h2>
        <p className="mt-5 text-lg text-white/90">
          Veja na prática como centralizar conversas, organizar oportunidades e vender mais — sem sair do WhatsApp.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-7 py-3.5 font-semibold hover:bg-foreground/90 transition-colors"
          >
            Agendar demonstração <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 font-semibold hover:bg-white/10 transition-colors"
          >
            Falar com vendas
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ FOOTER ------------------------------ */

function Footer() {
  return (
    <footer className="bg-foreground text-background/70 py-12">
      <div className="container-page grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 text-background font-display font-bold text-lg">
            <Logo />
            MeChat
          </div>
          <p className="mt-3 text-sm">
            Atendimento, vendas e gestão em uma única plataforma. Integrado à MeEventos.
          </p>
        </div>
        <div>
          <p className="text-background font-semibold text-sm">Produto</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="#recursos" className="hover:text-background">Recursos</a></li>
            <li><a href="#integracao" className="hover:text-background">Integração MeEventos</a></li>
            <li><a href="#planos" className="hover:text-background">Planos</a></li>
          </ul>
        </div>
        <div>
          <p className="text-background font-semibold text-sm">Empresa</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="#faq" className="hover:text-background">FAQ</a></li>
            <li><a href="#demo" className="hover:text-background">Demonstração</a></li>
          </ul>
        </div>
      </div>
      <div className="container-page mt-10 pt-6 border-t border-white/10 text-xs">
        © {new Date().getFullYear()} MeEventos · MeChat. Todos os direitos reservados.
      </div>
    </footer>
  );
}
