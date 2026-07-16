import BrandLogo from "@/components/BrandLogo";
import { APP_NAME } from "@/lib/branding";

const Footer = () => (
  <footer className="bg-[#0c1022] py-12 text-white">
    <div className="container flex flex-col items-center justify-between gap-5 md:flex-row"><BrandLogo size="sm" className="[&>span]:text-white" /><p className="text-center text-sm text-slate-400">© {new Date().getFullYear()} {APP_NAME}. Built for people who never stop learning.</p><div className="rounded-full border border-white/10 px-3 py-1 text-xs font-medium text-slate-400">Learn · Share · Grow</div></div>
  </footer>
);

export default Footer;
