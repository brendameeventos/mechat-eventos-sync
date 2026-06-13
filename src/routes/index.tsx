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
  Filter,
  Plus,
  ArrowUpDown,
  CheckSquare,
  Settings,
  Bell,
  BarChart2,
  Info,
} from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
import mechatLogo from "@/assets/mechat-logo.png.asset.json";
import mechatGif from "@/assets/mechat-conversation.gif.asset.json";
import metaPartnerBadge from "@/assets/meta-business-partner.png.asset.json";
import { Reveal, RevealStagger, RevealItem } from "@/components/Reveal";
import { BrandOrbs, BrandBubble, BrandWatermark } from "@/components/BrandShapes";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MeChat · Atendimento, vendas e gestão em uma única plataforma" },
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
        <a href="#" className="flex items-center">
          <img src={mechatLogo.url} alt="MeChat by meeventos" className="h-9 w-auto" />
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

/* ------------------------------ HERO ------------------------------ */

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] glow-brand pointer-events-none" />
      <BrandOrbs />

      <div className="container-page relative pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <RevealStagger className="relative">
            <BrandBubble className="absolute -top-10 -left-4 opacity-80 hidden md:block" size={44} />
            <RevealItem>
              <span className="eyebrow">
                <Sparkles className="h-3.5 w-3.5" /> Integrado à plataforma MeEventos
              </span>
            </RevealItem>
            <RevealItem>
              <h1 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight">
                Transforme seu WhatsApp em uma <span className="text-brand">central de atendimento</span> e vendas
              </h1>
            </RevealItem>
            <RevealItem>
              <p className="mt-6 text-lg text-muted-foreground max-w-xl">
                Gerencie atendimentos, acompanhe leads e elabore propostas em um só lugar. Com o MeChat,
                tudo fica conectado de forma nativa ao sistema que já faz parte da sua operação.
              </p>
            </RevealItem>
            <RevealItem>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#demo" className="btn-primary">
                  Solicitar demonstração <ArrowRight className="h-4 w-4" />
                </a>
                <a href="#recursos" className="btn-ghost">
                  Conhecer recursos
                </a>
              </div>
            </RevealItem>
            <RevealItem>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-2"><Check className="h-4 w-4 text-brand" /> Sem fidelidade</span>
                <span className="flex items-center gap-2"><Check className="h-4 w-4 text-brand" /> Múltiplos atendentes</span>
              </div>
            </RevealItem>
          </RevealStagger>

          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute -inset-6 rounded-3xl bg-gradient-to-tr from-brand/25 via-transparent to-brand-soft/40 blur-2xl" />
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <InboxMockup />
            </motion.div>
            <BrandBubble className="absolute -bottom-6 -right-4 drop-shadow-xl" size={64} delay={0.4} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* MOCKUP 1 — Mensagens inbox (privacy-safe reconstruction of print1) */
function InboxMockup() {
  const convos = [
    { name: "Cliente 1", msg: "Boa noite! Tudo bem? Gostaria de saber...", time: "19:12", initial: "C1", color: "bg-brand", tag: true },
    { name: "Cliente 2", msg: "Boa noite, obrigada! Passando só pra dizer...", time: "18:53", initial: "C2", color: "bg-foreground", crown: "Plano A" },
    { name: "Cliente 3", msg: "Qual horário fica melhor pra você? 16:4...", time: "18:20", initial: "C3", color: "bg-brand-deep", crown: "Plano B" },
    { name: "Cliente 4", msg: "Olá! Sou da equipe de Customer Success d...", time: "10:29", initial: "C4", color: "bg-muted-foreground", crown: "Plano B" },
  ];
  return (
    <div className="relative rounded-2xl border border-border bg-card shadow-2xl shadow-brand/10 overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-brand text-white">
        <img src={mechatLogo.url} alt="" className="h-4 w-auto brightness-0 invert" />
        <span className="text-xs font-medium">MeChat · Mensagens</span>
      </div>
      <div className="grid grid-cols-12 min-h-[460px]">
        {/* Sidebar */}
        <aside className="col-span-1 flex flex-col items-center gap-3 py-4 border-r border-border bg-muted/40">
          {[MessageCircle, Users, Filter, Inbox, BarChart2, Settings].map((Icon, i) => (
            <span key={i} className={`h-7 w-7 rounded-md grid place-items-center ${i === 0 ? "bg-brand/15 text-brand-deep" : "text-muted-foreground"}`}>
              <Icon className="h-3.5 w-3.5" />
            </span>
          ))}
          <span className="mt-auto h-7 w-7 rounded-md grid place-items-center text-muted-foreground">
            <Bell className="h-3.5 w-3.5" />
          </span>
        </aside>

        {/* Conversation list */}
        <div className="col-span-11">
          <div className="px-4 py-3 border-b border-border flex items-center justify-between">
            <h3 className="font-display font-bold text-base">Mensagens</h3>
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <CheckSquare className="h-3.5 w-3.5" />
              <ArrowUpDown className="h-3.5 w-3.5" />
              <Filter className="h-3.5 w-3.5" />
              <span className="h-6 w-6 rounded-md bg-brand text-white grid place-items-center">
                <Plus className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
          <div className="px-3 py-2 flex items-center gap-2">
            <div className="flex-1 h-8 rounded-md border border-border bg-muted/40 px-2.5 flex items-center gap-2">
              <Search className="h-3 w-3 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Buscar por nome ou telefone</span>
            </div>
            <span className="relative grid place-items-center h-8 w-8 rounded-md border border-border">
              <Filter className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="absolute -top-1.5 -right-1.5 h-4 min-w-4 px-1 rounded-full bg-brand text-white text-[9px] font-bold grid place-items-center">1</span>
            </span>
          </div>
          <div className="px-3 pb-2 flex items-center gap-2 border-b border-border">
            <span className="text-xs font-semibold pb-2 border-b-2 border-brand text-foreground flex items-center gap-1.5">
              Entrada <span className="h-4 min-w-4 px-1 rounded-md bg-muted text-[10px] grid place-items-center">{convos.length}</span>
            </span>
            <span className="text-xs text-muted-foreground pb-2">Esperando</span>
            <span className="text-xs text-muted-foreground pb-2">Finalizado</span>
          </div>

          {convos.map((c, i) => (
            <div key={i} className="px-3 py-3 border-b border-border">
              <div className="flex items-start gap-2.5">
                <div className="relative">
                  <div className={`h-9 w-9 rounded-full ${c.color} text-white grid place-items-center text-[10px] font-semibold`}>
                    {c.initial}
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-[#25D366] grid place-items-center border-2 border-card">
                    <MessageCircle className="h-2 w-2 text-white" />
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <p className="text-xs font-semibold truncate">{c.name}</p>
                    <span className="text-[10px] text-muted-foreground">{c.time}</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground truncate mt-0.5">{c.msg}</p>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    {c.crown && (
                      <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-brand/10 text-brand-deep">
                        ★ {c.crown}
                      </span>
                    )}
                    {c.tag && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded border border-border text-muted-foreground">🏷</span>
                    )}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-[10px] px-2 py-0.5 rounded-full border border-border text-muted-foreground">Setor</span>
                  <ChevronDown className="h-3 w-3 text-muted-foreground" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* MOCKUP 2 — Single conversation view (privacy-safe reconstruction) */
function ConversationMockup() {
  return (
    <div className="relative mt-16 lg:mt-20">
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-brand/15 via-transparent to-brand-soft/20 blur-2xl" />
      <div className="relative rounded-2xl border border-border bg-card shadow-2xl shadow-brand/10 overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-card">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="h-10 w-10 rounded-full bg-brand text-white grid place-items-center text-xs font-semibold">C1</div>
              <span className="absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full bg-[#25D366] grid place-items-center border-2 border-card">
                <MessageCircle className="h-2.5 w-2.5 text-white" />
              </span>
            </div>
            <div>
              <p className="text-sm font-semibold flex items-center gap-2">
                Cliente 1
                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-brand/10 text-brand-deep flex items-center gap-1">★ Cadastrar</span>
              </p>
              <span className="text-[10px] px-1.5 py-0.5 mt-1 inline-block rounded border border-border text-muted-foreground">🏷</span>
            </div>
          </div>
          <span className="text-[10px] px-2.5 py-1 rounded-full border border-border text-muted-foreground">Setor</span>
        </div>

        <div className="p-6 bg-muted/20 min-h-[280px] space-y-4">
          <div className="flex items-center justify-center gap-2">
            <span className="h-7 w-7 rounded-md border border-border bg-card grid place-items-center text-muted-foreground">
              <ArrowRight className="h-3.5 w-3.5 -rotate-90" />
            </span>
            <span className="h-7 w-7 rounded-md border border-border bg-card grid place-items-center text-muted-foreground">≡</span>
          </div>
          <div className="flex justify-center">
            <span className="text-[10px] px-2.5 py-1 rounded-md bg-card border border-border text-muted-foreground">Hoje</span>
          </div>

          <div className="max-w-xl rounded-xl bg-card border border-border px-4 py-3 text-sm shadow-sm">
            <p>Boa noite! Tudo bem?</p>
            <p className="mt-2">
              Sou o <strong>Cliente 1</strong>, gostaria de saber se o espaço estará disponível
              para o dia <span className="text-brand underline underline-offset-2">18/06/2027</span> para 50 convidados,
              além de mais informações sobre a infraestrutura.
            </p>
            <p className="mt-2">Aguardo retorno.</p>
            <p className="mt-2">Obrigado!</p>
            <p className="mt-2 text-right text-[10px] text-muted-foreground">19:12</p>
          </div>

          <div className="flex justify-end">
            <div className="max-w-md rounded-xl bg-brand text-white px-4 py-3 text-sm shadow-sm">
              <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wide opacity-90 mb-1">
                <Calendar className="h-3 w-3" /> Consultando MeEventos…
              </span>
              Olá! Temos disponibilidade para 18/06/2027. Posso te enviar a proposta com os detalhes
              da infraestrutura?
            </div>
          </div>
        </div>

        <div className="p-3 border-t border-border flex items-center gap-2">
          <div className="flex-1 h-9 rounded-full border border-border bg-background px-3 flex items-center">
            <span className="text-xs text-muted-foreground">Digite uma resposta…</span>
          </div>
          <button className="h-9 w-9 grid place-items-center rounded-full bg-brand text-white">
            <ArrowRight className="h-4 w-4" />
          </button>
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

/* ------------------------------ SOCIAL PROOF — CHARTS ------------------------------ */

function SocialProof() {
  return (
    <section className="border-y border-border bg-muted/30">
      <div className="container-page py-16">
        <div className="max-w-2xl">
          <span className="eyebrow">Por que responder rápido importa</span>
          <motion.h2 className="mt-3 text-2xl md:text-3xl font-bold leading-tight" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            O comportamento do consumidor já mudou. Quem responde primeiro vende mais.
          </motion.h2>
        </div>

        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* 21x — multiplier bar */}
          <div className="rounded-2xl border border-border bg-card p-6">
            <p className="font-display text-4xl font-bold text-brand-deep">21×</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Mais chances de converter respondendo em até 5 minutos.
            </p>
            <div className="mt-5 space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] w-16 text-muted-foreground">5 min</span>
                <div className="flex-1 h-2.5 rounded-full bg-muted overflow-hidden">
                  <div className="h-full bg-brand rounded-full" style={{ width: "100%" }} />
                </div>
                <span className="text-[10px] font-semibold w-8 text-right">21×</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] w-16 text-muted-foreground">30 min</span>
                <div className="flex-1 h-2.5 rounded-full bg-muted overflow-hidden">
                  <div className="h-full bg-brand/60 rounded-full" style={{ width: "40%" }} />
                </div>
                <span className="text-[10px] font-semibold w-8 text-right">8×</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] w-16 text-muted-foreground">1 h+</span>
                <div className="flex-1 h-2.5 rounded-full bg-muted overflow-hidden">
                  <div className="h-full bg-brand/30 rounded-full" style={{ width: "8%" }} />
                </div>
                <span className="text-[10px] font-semibold w-8 text-right">1×</span>
              </div>
            </div>
          </div>

          {/* 78% — donut */}
          <div className="rounded-2xl border border-border bg-card p-6 flex flex-col items-center text-center">
            <Donut percent={78} />
            <p className="mt-4 text-sm font-semibold">78% dos consumidores</p>
            <p className="text-xs text-muted-foreground mt-1">
              compram da primeira empresa que responde ao contato.
            </p>
          </div>

          {/* 87% — donut */}
          <div className="rounded-2xl border border-border bg-card p-6 flex flex-col items-center text-center">
            <Donut percent={87} />
            <p className="mt-4 text-sm font-semibold">87% preferem</p>
            <p className="text-xs text-muted-foreground mt-1">
              comprar de empresas que oferecem uma boa experiência.
            </p>
          </div>

          {/* 69% — bar comparison */}
          <div className="rounded-2xl border border-border bg-card p-6">
            <p className="font-display text-4xl font-bold text-brand-deep">69%</p>
            <p className="mt-1 text-xs text-muted-foreground">
              pagariam mais por uma experiência de atendimento melhor.
            </p>
            <div className="mt-6 flex items-end gap-3 h-24">
              <div className="flex-1 flex flex-col items-center gap-1.5">
                <div className="w-full bg-muted rounded-t-md" style={{ height: "31%" }} />
                <span className="text-[10px] text-muted-foreground">31%</span>
                <span className="text-[10px] text-muted-foreground leading-none">Não</span>
              </div>
              <div className="flex-1 flex flex-col items-center gap-1.5">
                <div className="w-full bg-brand rounded-t-md" style={{ height: "100%" }} />
                <span className="text-[10px] font-bold text-brand-deep">69%</span>
                <span className="text-[10px] text-muted-foreground leading-none">Sim</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Donut({ percent }: { percent: number }) {
  const r = 32;
  const c = 2 * Math.PI * r;
  const offset = c - (percent / 100) * c;
  return (
    <div className="relative h-24 w-24">
      <svg viewBox="0 0 80 80" className="h-24 w-24 -rotate-90">
        <circle cx="40" cy="40" r={r} stroke="currentColor" strokeWidth="10" fill="none" className="text-muted" />
        <circle
          cx="40"
          cy="40"
          r={r}
          stroke="currentColor"
          strokeWidth="10"
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="text-brand"
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <span className="font-display text-xl font-bold">{percent}%</span>
      </div>
    </div>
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
          <motion.h2 className="mt-4 text-3xl md:text-5xl font-bold" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            O WhatsApp é o canal principal, mas raramente é organizado o suficiente.
          </motion.h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Se a sua empresa enfrenta alguma destas situações no dia a dia, o MeChat é pra você.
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
    ["Respostas demoradas", "Possibilidade de distribuição inteligente e respostas rápidas"],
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
          <motion.h2 className="mt-4 text-3xl md:text-5xl font-bold" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>Como o MeChat resolve.</motion.h2>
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
          <motion.h2 className="mt-4 text-3xl md:text-5xl font-bold" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            Muito mais que um WhatsApp compartilhado.
          </motion.h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Enquanto outras plataformas apenas organizam conversas, o MeChat conecta atendimento, vendas e gestão
            no mesmo ambiente, sem sair da conversa.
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
            bullets={["Funil de vendas", "Registre Leads", "Confeccione Propostas"]}
          />
          <FeatureCard
            icon={Bot}
            title="IA e automação"
            description="Mensagens automáticas, fluxos, respostas rápidas e assistente de IA integrado."
            bullets={["Assistente de IA", "Fluxos automatizados", "Agendamento de mensagens"]}
            note="Recurso com valor extra"
          />
          <FeatureCard
            icon={BarChart3}
            title="Relatórios e métricas"
            description="Acompanhe desempenho de cada atendente, fila e canal em tempo real."
            bullets={["Métricas por atendente", "SLA de resposta", "Produtividade", "E muito mais!"]}
          />
          <FeatureCard
            icon={Instagram}
            title="Multicanal"
            description="WhatsApp e Instagram Direct no mesmo ambiente de atendimento."
            bullets={["WhatsApp", "Instagram Direct"]}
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
  note,
}: {
  icon: typeof Users;
  title: string;
  description: string;
  bullets: string[];
  note?: string;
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
      {note && (
        <p className="mt-4 text-[11px] text-muted-foreground italic flex items-center gap-1.5 border-t border-border pt-3">
          <Info className="h-3 w-3" /> {note}
        </p>
      )}
    </div>
  );
}

/* ------------------------------ INTEGRATION ------------------------------ */

function Integration() {
  return (
    <section id="integracao" className="relative py-28 bg-gradient-to-b from-background via-brand/5 to-background overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="container-page relative grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="eyebrow">O grande diferencial</span>
          <motion.h2 className="mt-4 text-3xl md:text-5xl font-bold leading-tight" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            Conectado <span className="text-brand">nativamente</span> ao sistema que você já usa.
          </motion.h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Outras plataformas exigem alternar entre janelas, planilhas e CRMs. O MeChat consulta agenda,
            cria propostas e move oportunidades no MeEventos durante a conversa.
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

        <div className="relative space-y-6">
          <div className="absolute -inset-8 rounded-full bg-brand/20 blur-3xl" />
          <div className="relative rounded-2xl border border-border bg-card shadow-2xl overflow-hidden">
            <img src={mechatGif.url} alt="Demonstração de uma conversa no MeChat" className="w-full h-auto block" />
          </div>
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
          <motion.h2 className="mt-4 text-3xl md:text-5xl font-bold" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>Automação com toque humano.</motion.h2>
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
          <motion.h2 className="mt-4 text-3xl md:text-5xl font-bold" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>WhatsApp + Instagram, no mesmo lugar.</motion.h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Integre WhatsApp e Instagram Direct em uma única central de atendimento. Facilite a gestão das conversas, mantenha o histórico de cada cliente sempre acessível e proporcione uma experiência de atendimento mais ágil, organizada e profissional para sua equipe e seus clientes.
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
            <div className="rounded-xl border border-border bg-background p-5">
              <p className="font-semibold flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-brand" /> API Oficial
              </p>
            </div>
            <div className="rounded-xl border border-border bg-background p-5">
              <p className="font-semibold flex items-center gap-2">
                <PhoneCall className="h-4 w-4 text-foreground" /> API Não Oficial
              </p>
            </div>
          </div>
          <p className="mt-4 text-xs text-muted-foreground italic flex items-start gap-1.5">
            <Info className="h-3 w-3 mt-0.5 shrink-0" />
            Em caso de dúvidas sobre qual tipo de conexão escolher, nossa equipe pode orientar sobre as diferenças entre as duas opções.
          </p>
          <div className="mt-6 rounded-xl border border-border bg-background p-5 flex flex-col sm:flex-row items-center gap-5">
            <img
              src={metaPartnerBadge.url}
              alt="Meta Business Partner"
              className="h-20 w-auto shrink-0"
            />
            <p className="text-sm text-muted-foreground text-center sm:text-left">
              A <span className="font-semibold text-foreground">MeEventos</span> é parceira oficial da Meta por meio do programa{" "}
              <span className="font-semibold text-foreground">Meta Business Partner</span>, reforçando nosso compromisso em oferecer soluções alinhadas às melhores práticas e tecnologias do ecossistema Meta.
            </p>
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
        <motion.h2 className="mt-4 text-3xl md:text-5xl font-bold max-w-2xl mx-auto" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
          O que muda na sua operação a partir do dia um.
        </motion.h2>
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
          <motion.h2 className="mt-4 text-3xl md:text-5xl font-bold" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
            Para empresas que tratam atendimento como motor de vendas.
          </motion.h2>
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
  const features = [
    "1 canal (número)",
    "2 usuários",
    "Integração MeEventos",
    "Funil de Vendas",
    "Propostas",
  ];
  const addons = [
    "Canais adicionais",
    "Usuários adicionais",
    "Assistente de IA",
  ];
  return (
    <section id="planos" className="py-24">
      <div className="container-page">
        <div className="max-w-2xl">
          <span className="eyebrow">Planos</span>
          <motion.h2 className="mt-4 text-3xl md:text-5xl font-bold" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>Escolha o plano ideal para sua operação.</motion.h2>
          <p className="mt-4 text-lg text-muted-foreground">
            O MeChat acompanha o plano que você já utiliza na MeEventos. Comece com o essencial e adicione o que precisar conforme sua operação cresce.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6 max-w-6xl">
          {/* Plano padrão · Enterprise */}
          <div className="relative rounded-2xl p-8 bg-foreground text-background border border-foreground shadow-2xl">
            <span className="absolute -top-3 left-8 px-3 py-1 rounded-full bg-brand text-white text-[10px] font-bold uppercase tracking-wider">
              Plano padrão
            </span>
            <h3 className="text-xl font-semibold">MeChat</h3>
            <p className="mt-1 text-xs text-brand-soft font-semibold uppercase tracking-wider">
              Para clientes do plano Enterprise
            </p>
            <p className="mt-4 flex items-baseline gap-1">
              <span className="font-display text-5xl font-bold">R$89,90</span>
              <span className="text-sm text-background/70">/mês</span>
            </p>
            <p className="mt-2 text-sm text-background/70">
              Disponível para clientes que possuem o plano <span className="font-semibold text-background">Enterprise</span> do sistema MeEventos.
            </p>
            <ul className="mt-6 space-y-2.5">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 mt-0.5 shrink-0 text-brand-soft" />
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="#demo"
              className="mt-8 inline-flex w-full justify-center items-center gap-2 rounded-full px-5 py-3 font-semibold text-sm bg-brand text-white hover:bg-brand-deep transition-colors"
            >
              Solicitar demonstração <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Plano Experts · incluso */}
          <div className="relative rounded-2xl p-8 bg-card border-2 border-brand shadow-xl">
            <span className="absolute -top-3 left-8 px-3 py-1 rounded-full bg-brand text-white text-[10px] font-bold uppercase tracking-wider">
              Incluso · Experts
            </span>
            <h3 className="text-xl font-semibold">MeChat</h3>
            <p className="mt-1 text-xs text-brand-deep font-semibold uppercase tracking-wider">
              Para clientes do plano Experts
            </p>
            <p className="mt-4 flex items-baseline gap-1">
              <span className="font-display text-5xl font-bold text-brand">R$0,00</span>
              <span className="text-sm text-muted-foreground">/mês</span>
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              O MeChat já está <span className="font-semibold text-foreground">incluso</span> no plano <span className="font-semibold text-foreground">Experts</span> da MeEventos, sem custo adicional.
            </p>
            <ul className="mt-6 space-y-2.5">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 mt-0.5 shrink-0 text-brand" />
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="#demo"
              className="mt-8 inline-flex w-full justify-center items-center gap-2 rounded-full px-5 py-3 font-semibold text-sm bg-foreground text-background hover:bg-foreground/90 transition-colors"
            >
              Solicitar demonstração <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Adicionais opcionais */}
          <div className="relative rounded-2xl p-8 bg-muted/40 border border-border">
            <span className="inline-flex px-3 py-1 rounded-full bg-brand/10 text-brand-deep text-[10px] font-bold uppercase tracking-wider">
              Personalize
            </span>
            <h3 className="mt-2 text-lg font-semibold">Adicionais opcionais</h3>
            <ul className="mt-6 space-y-3">
              {addons.map((a) => (
                <li key={a} className="flex items-start gap-2 text-sm">
                  <Plus className="h-4 w-4 mt-0.5 shrink-0 text-brand" />
                  {a}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-muted-foreground italic">
              Fale com nosso time para personalizar o plano de acordo com sua necessidade.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ FAQ ------------------------------ */

function FAQ() {
  const faqs = [
    {
      q: "Preciso trocar meu número?",
      a: "Não. Você pode utilizar o número que já usa atualmente no WhatsApp, sem precisar trocar de linha ou informar um novo contato aos seus clientes.",
    },
    {
      q: "Posso utilizar mais de um número?",
      a: "Sim. O MeChat permite conectar mais de um número, possibilitando a organização dos atendimentos por equipe, unidade, setor ou operação.",
    },
    {
      q: "Posso ter vários atendentes?",
      a: "Sim. É possível cadastrar múltiplos atendentes para que sua equipe trabalhe de forma colaborativa em um único ambiente.",
    },
    {
      q: "Consigo acompanhar minha equipe?",
      a: "Sim. O MeChat oferece recursos para acompanhar os atendimentos, monitorar conversas, visualizar métricas e ter mais controle sobre a operação comercial e de atendimento.",
    },
    {
      q: "Posso testar antes de contratar?",
      a: "Como o MeChat exige uma configuração personalizada para cada operação, não disponibilizamos período de teste. Em contrapartida, oferecemos uma demonstração completa da plataforma, apresentando todos os recursos e fluxos disponíveis. Assim, você pode avaliar as funcionalidades, esclarecer suas dúvidas e entender como o MeChat se adapta às necessidades da sua empresa antes de contratar.",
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
        <motion.h2 className="mt-4 text-3xl md:text-5xl font-bold" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>Perguntas frequentes</motion.h2>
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
      <BrandWatermark />
      <BrandBubble className="absolute top-10 left-10 opacity-30 hidden md:block" size={72} />
      <BrandBubble className="absolute bottom-10 right-10 opacity-30 hidden md:block" size={56} delay={0.3} />
      <Reveal className="container-page relative text-center max-w-3xl">
        <motion.h2 className="text-4xl md:text-6xl font-bold leading-tight" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
          Solicite uma demonstração do MeChat.
        </motion.h2>
        <p className="mt-5 text-lg text-white/90">
          Veja na prática como centralizar conversas, organizar oportunidades e vender mais, sem sair do WhatsApp.
        </p>
        <div className="mt-8 flex justify-center">
          <motion.a
            href="#"
            className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-7 py-3.5 font-semibold hover:bg-foreground/90 transition-colors"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
          >
            Agendar demonstração <ArrowRight className="h-4 w-4" />
          </motion.a>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------ FOOTER ------------------------------ */

function Footer() {
  return (
    <footer className="bg-foreground text-background/70 py-12">
      <div className="container-page grid md:grid-cols-3 gap-8">
        <div>
          <img src={mechatLogo.url} alt="MeChat by meeventos" className="h-9 w-auto brightness-0 invert" />
          <p className="mt-4 text-sm">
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
