import { Link } from "react-router-dom";
import { Menu, X, Sparkles } from "lucide-react";
import { useState } from "react";
import BrandLogo from "../BrandLogo";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [{ href: "#features", label: "Experience" }, { href: "#how-it-works", label: "How it works" }];
  return (
    <header className="fixed left-0 right-0 top-4 z-50 flex justify-center px-4">
      <div className="relative h-16 w-full max-w-7xl rounded-2xl border border-white/80 bg-white/75 shadow-[0_12px_35px_-15px_rgba(49,46,129,.25)] backdrop-blur-xl">
        <nav className="flex h-full items-center justify-between gap-4 px-5 md:px-6"><Link to="/" className="transition-transform hover:scale-[1.02]"><BrandLogo size="md" /></Link>
          <div className="hidden items-center rounded-xl bg-slate-100/80 p-1 md:flex">{links.map((link) => <a key={link.label} href={link.href} className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-500 transition-colors hover:bg-white hover:text-violet-700 hover:shadow-sm">{link.label}</a>)}</div>
          <div className="hidden items-center gap-3 md:flex"><Link to="/auth" className="text-sm font-semibold text-slate-600 transition-colors hover:text-violet-700">Sign in</Link><Link to="/auth" className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition-all hover:-translate-y-0.5 hover:bg-violet-700"><Sparkles className="h-3.5 w-3.5" /> Join now</Link></div>
          <button aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)} className="grid h-10 w-10 place-items-center rounded-xl bg-slate-100 text-slate-700 md:hidden">{menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
        </nav>
        {menuOpen && <div className="absolute left-0 right-0 top-20 space-y-2 rounded-2xl border border-violet-100 bg-white p-3 shadow-elevated md:hidden">{links.map((link) => <a onClick={() => setMenuOpen(false)} key={link.label} href={link.href} className="block rounded-xl px-3 py-3 text-sm font-semibold text-slate-600 hover:bg-violet-50">{link.label}</a>)}<Link onClick={() => setMenuOpen(false)} to="/auth" className="block rounded-xl bg-violet-600 px-3 py-3 text-center text-sm font-semibold text-white">Get started free</Link></div>}
      </div>
    </header>
  );
};

export default Navbar;
