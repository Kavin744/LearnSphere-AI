import { motion } from "framer-motion";
import { UserRoundPlus, WandSparkles, CalendarCheck, Trophy } from "lucide-react";

const steps = [
  { number: "01", icon: UserRoundPlus, title: "Make it yours", description: "Add what you know, what you want to learn, and the time you have." },
  { number: "02", icon: WandSparkles, title: "Meet your match", description: "Our matching engine surfaces people with a shared learning win." },
  { number: "03", icon: CalendarCheck, title: "Start a session", description: "Choose a time, connect live, and make the most of your momentum." },
  { number: "04", icon: Trophy, title: "Show your growth", description: "Complete goals, collect feedback, and earn proof of your progress." },
];

const HowItWorksSection = () => (
  <section className="relative overflow-hidden bg-[#f7f8ff] py-24">
    <div className="container">
      <motion.div className="mx-auto mb-16 max-w-2xl text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-violet-600">Simple by design</p>
        <h2 className="font-display text-4xl font-bold md:text-5xl">From curiosity to<br /><span className="text-gradient-primary">real capability.</span></h2>
      </motion.div>
      <div className="relative mx-auto max-w-6xl"><div className="absolute left-[12.5%] right-[12.5%] top-12 hidden h-px bg-gradient-to-r from-violet-200 via-fuchsia-300 to-cyan-200 lg:block" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{steps.map((step, i) => <motion.div key={step.number} className="relative rounded-3xl border border-violet-100 bg-white p-7 shadow-[0_12px_35px_-25px_rgba(67,56,202,.45)] transition-transform hover:-translate-y-1" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
          <span className="absolute right-6 top-5 font-display text-4xl font-bold text-violet-100">{step.number}</span><div className="mb-8 grid h-12 w-12 place-items-center rounded-2xl bg-violet-100 text-violet-600"><step.icon className="h-5 w-5" /></div><h3 className="font-display text-lg font-bold text-slate-900">{step.title}</h3><p className="mt-3 text-sm leading-relaxed text-slate-500">{step.description}</p>
        </motion.div>)}</div>
      </div>
    </div>
  </section>
);

export default HowItWorksSection;
