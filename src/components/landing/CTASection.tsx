import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { APP_NAME } from "@/lib/branding";

const CTASection = () => {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="container">
        <motion.div
          className="relative overflow-hidden rounded-[2rem] bg-gradient-hero p-12 text-center shadow-[0_30px_70px_-25px_rgba(99,102,241,0.65)] md:p-20"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.2),transparent_40%)]" />
          <div className="absolute -right-20 -top-28 h-72 w-72 animate-spin rounded-full border-[40px] border-white/10 [animation-duration:24s]" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold font-display text-primary-foreground mb-4">
              Your next skill is one connection away.
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
              Join thousands of learners and teachers exchanging knowledge every day.
            </p>
            <Link to="/auth">
              <Button size="lg" className="bg-card text-foreground hover:bg-card/90 text-base px-8 py-6 font-semibold">
                Join {APP_NAME}
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
