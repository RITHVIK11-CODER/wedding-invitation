import { useState } from "react";
import { Menu, X } from "lucide-react";
import LanguageToggle from "./LanguageToggle";

export default function Navbar({ language, setLanguage, t, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: "hero", label: t.nav.hero },
    { id: "countdown", label: t.nav.countdown },
    { id: "gallery", label: t.nav.gallery },
    { id: "details", label: t.nav.details },
    { id: "events", label: t.nav.events },
    { id: "family", label: t.nav.family },
    { id: "venue", label: t.nav.venue },
  ];

  const handleLinkClick = (event, id) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#b4853b]/25 bg-[#fffaf2]/88 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, "hero")}
          className="flex items-center gap-2.5 text-[#6b1d33] no-underline"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#b4853b]/50 bg-[#f7ecdb] font-display text-xs font-semibold tracking-wider text-[#6b1d33]">
            {t.brandMonogram}
          </span>
          <span className="hidden sm:inline font-display text-base font-semibold tracking-wide text-[#4d172b]">
            {t.brandTitle}
          </span>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-5" aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleLinkClick(e, item.id)}
              className="text-sm font-medium text-[#54252c] transition-colors hover:text-[#6b1d33] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6b1d33]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle language={language} setLanguage={setLanguage} compact />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-[#b4853b]/35 bg-[#fffaf2] text-[#6b1d33] cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#b4853b]/20 bg-[#fffaf2]/98 px-4 py-3 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className="rounded-xl border border-[#b4853b]/20 bg-[#fbf3e6]/70 px-3 py-2 text-center text-sm font-medium text-[#4d172b] transition-colors hover:bg-[#f2e2ca]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
