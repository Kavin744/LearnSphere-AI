import { motion } from "framer-motion";
import { Users, Brain, Video, Award, MessageSquare, Zap, ArrowUpRight } from "lucide-react";

const features = [
  { icon: Users, title: "Smart matching", description: "Find people whose learning goals and teaching strengths naturally fit yours.", accent: "from-cyan-400 to-blue-500" },
  { icon: Video, title: "Live sessions", description: "Turn a match into a focused session without switching between platforms.", accent: "from-violet-400 to-fuchsia-500" },
  { icon: Brain, title: "AI learning coach", description: "Get clear roadmaps, practice prompts, and helpful next steps when you need them.", accent: "from-amber-300 to-orange-500" },
  { icon: Award, title: "Verified progress", description: "Celebrate completed work with portable certificates that show your progress.", accent: "from-emerald-300 to-teal-500" },
  { icon: MessageSquare, title: "Feedback that helps", description: "Share work, receive useful feedback, and keep every goal moving forward.", accent: "from-pink-400 to-rose-500" },
  { icon: Zap, title: "Learn and teach", description: "Give what you know while discovering the skills you want to master next.", accent: "from-indigo-400 to-violet-500" },
];

const FeaturesSection = () => (
  <section className="relative overflow-hidden bg-[#0c1022] py-24 text-white">
    <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_15%_20%,rgba(99,102,241,.35),transparent_25%),radial-gradient(circle_at_85%_75%,rgba(6,182,212,.22),transparent_28%)]" />
    <div className="container relative">
      <motion.div className="mb-16 max-w-2xl" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">Built for real momentum</p>
        <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">More than a course.<br /><span className="text-violet-300">A learning circle.</span></h2>
        <p className="mt-5 text-lg leading-relaxed text-slate-300">Everything you need to trade knowledge, stay accountable, and build skills with people who care.</p>
      </motion.div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, i) => <motion.article key={feature.title} className="group relative min-h-[230px] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.08]" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
          <div className={`absolute right-0 top-0 h-28 w-28 rounded-full bg-gradient-to-br ${feature.accent} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30`} />
          <div className={`mb-7 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${feature.accent} shadow-lg`}><feature.icon className="h-5 w-5" /></div>
          <h3 className="font-display text-xl font-bold">{feature.title}</h3><p className="mt-3 max-w-[27ch] text-sm leading-relaxed text-slate-300">{feature.description}</p>
          <ArrowUpRight className="absolute bottom-7 right-7 h-5 w-5 text-slate-500 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
        </motion.article>)}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
