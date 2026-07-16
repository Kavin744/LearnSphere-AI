import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Star, BrainCircuit, Code2, Palette, Check, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { APP_NAME } from "@/lib/branding";

const stats = [
  { value: "10K+", label: "Active learners", color: "from-blue-600 to-indigo-600" },
  { value: "500+", label: "Skills to explore", color: "from-teal-600 to-emerald-600" },
  { value: "2K+", label: "Certificates", color: "from-violet-600 to-purple-600" },
];

const HeroSection = () => (
  <section className="relative min-h-[94vh] overflow-hidden bg-[#f7f8ff] flex items-center">
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -right-48 -top-48 h-[600px] w-[600px] rounded-full bg-violet-500/20 blur-3xl animate-pulse-glow" />
      <div className="absolute -bottom-48 -left-48 h-[500px] w-[500px] rounded-full bg-cyan-400/20 blur-3xl animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
      <div className="absolute left-1/2 top-1/2 h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-400/10 blur-3xl" />
      <div className="absolute inset-0 grid-overlay" />
    </div>
    <div className="container relative z-10 py-24 lg:py-28">
      <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr]">
        <div className="max-w-3xl text-center lg:text-left">
          <motion.div className="mb-6 flex justify-center lg:justify-start" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}><div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-4 py-2 text-sm font-semibold text-violet-700 shadow-sm"><Sparkles className="h-3.5 w-3.5" /> AI-powered skill exchange</div></motion.div>
          <motion.h1 className="mb-6 font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>Learn together.<br />Grow <span className="text-gradient-primary">without limits.</span></motion.h1>
          <motion.p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-muted-foreground lg:mx-0 md:text-xl" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>{APP_NAME} connects curious learners with people who can help them grow. Match, meet, and turn every learning goal into a real skill.</motion.p>
          <motion.div className="mb-10 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
            <Link to="/auth" className="inline-flex"><button className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-primary px-7 py-3.5 text-base font-semibold text-white shadow-glow transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">Get started free <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></button></Link>
            <Link to="/auth" className="inline-flex"><button className="inline-flex items-center gap-2 rounded-xl border border-violet-100 bg-white/75 px-7 py-3.5 text-base font-semibold text-foreground shadow-sm transition-all duration-200 hover:bg-white"><Play className="h-4 w-4 fill-current" /> Explore skills</button></Link>
          </motion.div>
          <motion.div className="mx-auto grid max-w-xl grid-cols-3 gap-3 lg:mx-0" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }}>{stats.map((stat) => <motion.div key={stat.label} className="group relative overflow-hidden rounded-2xl border border-white bg-white/60 p-4 text-center shadow-card backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated" whileHover={{ scale: 1.03 }}><div className={`mb-1 bg-gradient-to-r ${stat.color} bg-clip-text font-display text-2xl font-bold text-transparent md:text-3xl`}>{stat.value}</div><div className="text-xs font-semibold text-foreground md:text-sm">{stat.label}</div></motion.div>)}</motion.div>
          <motion.div className="mt-6 flex items-center justify-center gap-3 lg:justify-start" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.7 }}><div className="flex -space-x-2">{["bg-violet-200", "bg-cyan-200", "bg-amber-200", "bg-rose-200", "bg-emerald-200"].map((color, i) => <div key={color} className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-white ${color} text-xs font-bold text-slate-700`}>{String.fromCharCode(65 + i)}</div>)}</div><div className="flex items-center gap-1 text-sm text-muted-foreground"><Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" /><strong className="text-foreground">4.9/5</strong> from 2,000+ learners</div></motion.div>
        </div>
        <motion.div className="relative mx-auto w-full max-w-[500px]" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.25 }}>
          <div className="absolute inset-8 rounded-full bg-gradient-primary opacity-25 blur-3xl animate-pulse-glow" />
          <div className="relative rounded-[2rem] border border-white/80 bg-white/80 p-4 shadow-[0_30px_80px_-25px_rgba(79,70,229,0.35)] backdrop-blur-xl"><div className="flex items-center justify-between border-b border-slate-100 pb-4"><div><p className="text-xs font-medium text-slate-400">YOUR NEXT CONNECTION</p><p className="font-display text-lg font-bold">Perfect skill match</p></div><div className="grid h-10 w-10 place-items-center rounded-xl bg-violet-100 text-violet-600"><BrainCircuit className="h-5 w-5" /></div></div><div className="mt-4 rounded-2xl bg-gradient-to-br from-violet-600 via-indigo-600 to-cyan-500 p-5 text-white"><div className="flex items-center justify-between"><span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">92% match</span><Sparkles className="h-5 w-5 text-amber-200" /></div><div className="mt-8 flex items-end justify-between"><div><p className="text-2xl font-bold">Maya & you</p><p className="mt-1 text-sm text-white/75">Design for React mentoring</p></div><div className="flex -space-x-2"><div className="grid h-11 w-11 place-items-center rounded-full border-2 border-violet-500 bg-rose-200 text-rose-800"><Palette className="h-5 w-5" /></div><div className="grid h-11 w-11 place-items-center rounded-full border-2 border-violet-500 bg-cyan-200 text-cyan-800"><Code2 className="h-5 w-5" /></div></div></div></div><div className="mt-4 space-y-3">{["React fundamentals", "Design systems", "Portfolio feedback"].map((skill) => <div key={skill} className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-sm"><span className="font-medium text-slate-700">{skill}</span><span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-100 text-emerald-600"><Check className="h-3 w-3" /></span></div>)}</div></div>
          <div className="absolute -bottom-6 -left-8 hidden items-center gap-2 rounded-2xl border border-white bg-white/90 p-3 shadow-lg backdrop-blur sm:flex animate-float"><div className="grid h-9 w-9 place-items-center rounded-xl bg-amber-100 text-lg">🏆</div><div><p className="text-xs text-slate-400">Milestone reached</p><p className="text-sm font-bold text-slate-800">First session booked!</p></div></div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default HeroSection;
