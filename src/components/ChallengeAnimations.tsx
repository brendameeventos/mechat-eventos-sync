import { motion } from "motion/react";
import { MessageCircle, Clock, User, FileText, TrendingDown, Layers, AlertCircle, DollarSign } from "lucide-react";

const cardBox = "relative h-32 rounded-lg bg-muted/40 border border-border overflow-hidden";

/* 1. Muitas mensagens chegando ao mesmo tempo */
export function ManyMessages() {
  const bubbles = [
    { top: "10%", left: "8%", delay: 0, w: 60 },
    { top: "28%", left: "55%", delay: 0.3, w: 48 },
    { top: "48%", left: "15%", delay: 0.6, w: 70 },
    { top: "62%", left: "60%", delay: 0.9, w: 52 },
    { top: "75%", left: "28%", delay: 1.2, w: 64 },
  ];
  return (
    <div className={cardBox}>
      {bubbles.map((b, i) => (
        <motion.div
          key={i}
          className="absolute flex items-center gap-1 rounded-full bg-brand text-white px-2 py-1 shadow-md"
          style={{ top: b.top, left: b.left, width: b.w }}
          initial={{ scale: 0, opacity: 0, y: 8 }}
          animate={{ scale: [0, 1, 1, 0], opacity: [0, 1, 1, 0], y: [8, 0, 0, -4] }}
          transition={{ duration: 2.6, delay: b.delay, repeat: Infinity, repeatDelay: 0.6, ease: "easeOut" }}
        >
          <MessageCircle className="h-2.5 w-2.5 shrink-0" />
          <span className="h-1 flex-1 rounded-full bg-white/60" />
        </motion.div>
      ))}
    </div>
  );
}

/* 2. Conversas perdidas ou esquecidas */
export function LostConversations() {
  return (
    <div className={cardBox + " flex items-center justify-center gap-3"}>
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="h-12 w-12 rounded-xl bg-brand/80 grid place-items-center text-white border border-dashed border-transparent"
          animate={{
            opacity: [1, 1, 0.15, 0.15, 1],
            scale: [1, 1, 0.85, 0.85, 1],
            borderColor: ["transparent", "transparent", "var(--border)", "var(--border)", "transparent"],
            backgroundColor: ["var(--brand)", "var(--brand)", "transparent", "transparent", "var(--brand)"],
          }}
          transition={{ duration: 4, delay: i * 0.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <MessageCircle className="h-5 w-5" />
        </motion.div>
      ))}
    </div>
  );
}

/* 3. Dependência de um único atendente */
export function SingleAgent() {
  return (
    <div className={cardBox + " flex items-center justify-center gap-4"}>
      <div className="h-10 w-10 rounded-full bg-muted grid place-items-center text-muted-foreground/50 border border-border">
        <User className="h-5 w-5" />
      </div>
      <motion.div
        className="relative h-14 w-14 rounded-full bg-brand grid place-items-center text-white shadow-lg"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <User className="h-6 w-6" />
        <motion.span
          className="absolute inset-0 rounded-full border-2 border-brand"
          animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
        />
      </motion.div>
      <div className="h-10 w-10 rounded-full bg-muted grid place-items-center text-muted-foreground/50 border border-border">
        <User className="h-5 w-5" />
      </div>
    </div>
  );
}

/* 4. Falta de histórico dos atendimentos */
export function NoHistory() {
  const lines = [70, 50, 60, 40];
  return (
    <div className={cardBox + " p-3 flex flex-col gap-2 justify-center"}>
      {lines.map((w, i) => (
        <motion.div
          key={i}
          className="h-2 rounded-full bg-muted-foreground/30"
          style={{ width: `${w}%` }}
          animate={{ opacity: [0.6, 0.15, 0.6] }}
          transition={{ duration: 2, delay: i * 0.2, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <motion.div
        className="absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-card border border-border grid place-items-center text-brand-deep font-bold"
        animate={{ scale: [0.9, 1.1, 0.9], rotate: [0, 8, -8, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      >
        ?
      </motion.div>
    </div>
  );
}

/* 5. Dificuldade para acompanhar negociações */
export function PipelineMess() {
  const cards = [
    { x: -38, y: -14, r: -8, d: 0 },
    { x: 0, y: 6, r: 4, d: 0.2 },
    { x: 38, y: -10, r: 10, d: 0.4 },
  ];
  return (
    <div className={cardBox + " grid place-items-center"}>
      <div className="relative h-20 w-40">
        {cards.map((c, i) => (
          <motion.div
            key={i}
            className="absolute left-1/2 top-1/2 h-14 w-20 -ml-10 -mt-7 rounded-md border border-border bg-card shadow-sm p-1.5 flex flex-col gap-1"
            initial={{ x: c.x, y: c.y, rotate: c.r }}
            animate={{ x: [c.x, c.x + 8, c.x - 4, c.x], y: [c.y, c.y - 4, c.y + 4, c.y], rotate: [c.r, c.r + 4, c.r - 4, c.r] }}
            transition={{ duration: 4, delay: c.d, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="h-1.5 w-3/4 rounded-full bg-brand/60" />
            <span className="h-1.5 w-1/2 rounded-full bg-muted-foreground/30" />
            <TrendingDown className="h-3 w-3 text-destructive mt-auto" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* 6. Tempo de resposta elevado */
export function SlowClock() {
  return (
    <div className={cardBox + " grid place-items-center"}>
      <div className="relative h-20 w-20">
        <div className="absolute inset-0 rounded-full border-2 border-border" />
        <motion.div
          className="absolute left-1/2 top-1/2 h-7 w-0.5 -ml-px origin-bottom bg-brand-deep"
          style={{ transformOrigin: "bottom center", marginTop: -28 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute left-1/2 top-1/2 h-5 w-0.5 -ml-px bg-foreground"
          style={{ transformOrigin: "bottom center", marginTop: -20 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        />
        <div className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -ml-0.75 -mt-0.75 rounded-full bg-foreground" />
      </div>
      <motion.div
        className="absolute right-3 top-3 flex items-center gap-1 text-destructive text-[10px] font-semibold"
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <AlertCircle className="h-3 w-3" /> atrasado
      </motion.div>
      <Clock className="absolute left-3 bottom-3 h-4 w-4 text-muted-foreground/60" />
    </div>
  );
}

/* 7. Informações espalhadas em diferentes sistemas */
export function ScatteredData() {
  const items = [
    { icon: FileText, top: "12%", left: "10%", d: 0 },
    { icon: MessageCircle, top: "20%", left: "65%", d: 0.3 },
    { icon: Layers, top: "55%", left: "25%", d: 0.6 },
    { icon: DollarSign, top: "60%", left: "70%", d: 0.9 },
  ];
  return (
    <div className={cardBox}>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 200 130" preserveAspectRatio="none">
        <motion.path
          d="M30 25 Q 100 80 140 30 T 60 80"
          stroke="var(--brand)"
          strokeWidth="1"
          strokeDasharray="3 4"
          fill="none"
          opacity="0.4"
          animate={{ strokeDashoffset: [0, -28] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
      </svg>
      {items.map((it, i) => {
        const Icon = it.icon;
        return (
          <motion.div
            key={i}
            className="absolute h-8 w-8 rounded-md bg-card border border-border grid place-items-center text-brand-deep shadow-sm"
            style={{ top: it.top, left: it.left }}
            animate={{ x: [0, 6, -6, 0], y: [0, -4, 4, 0] }}
            transition={{ duration: 3.5, delay: it.d, repeat: Infinity, ease: "easeInOut" }}
          >
            <Icon className="h-4 w-4" />
          </motion.div>
        );
      })}
    </div>
  );
}

/* 8. Perda de oportunidades comerciais */
export function LostOpportunities() {
  return (
    <div className={cardBox + " grid place-items-center overflow-hidden"}>
      {/* funnel */}
      <svg viewBox="0 0 100 60" className="absolute inset-x-6 top-3 h-12 w-auto">
        <path d="M5 5 L95 5 L60 35 L60 55 L40 55 L40 35 Z" fill="none" stroke="var(--border)" strokeWidth="2" />
      </svg>
      {[0, 0.6, 1.2].map((d, i) => (
        <motion.div
          key={i}
          className="absolute left-1/2 -ml-2.5 h-5 w-5 rounded-full bg-brand grid place-items-center text-white"
          initial={{ top: 6, opacity: 0 }}
          animate={{
            top: ["6%", "55%", "110%"],
            opacity: [0, 1, 1, 0],
            x: [0, 0, i % 2 === 0 ? -32 : 32],
          }}
          transition={{ duration: 3, delay: d, repeat: Infinity, ease: "easeIn" }}
        >
          <DollarSign className="h-3 w-3" />
        </motion.div>
      ))}
    </div>
  );
}
