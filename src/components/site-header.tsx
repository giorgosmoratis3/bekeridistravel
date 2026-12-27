import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import logo from "@/assets/logo.png";
import { useLanguage } from "@/i18n";
import { LanguageToggle } from "@/components/language-toggle";

const NAV = [
  { to: "/", label: "ΑΡΧΙΚΗ", hash: undefined },
  { to: "/about", label: "Η ΕΤΑΙΡΕΙΑ ΜΑΣ", hash: undefined },
  { to: "/services", label: "ΥΠΗΡΕΣΙΕΣ", hash: undefined },
  { to: "/excursions", label: "ΕΚΔΡΟΜΕΣ", hash: undefined },
  { to: "/", label: "ΑΞΙΟΛΟΓΗΣΕΙΣ", hash: "reviews" },
  { to: "/contact", label: "ΕΠΙΚΟΙΝΩΝΙΑ", hash: undefined },
] as const;

const PHONE = "+306977651811";
const PHONE_DISPLAY = "6977 651 811";

export function SiteHeader() {
  const { t, lang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // `open` can only become true via the burger button (md:hidden), so it only affects mobile/tablet.
  // When the menu is open we use a Liquid Glass effect (semi-transparent dark/grey + heavy blur).
  // When scrolled (any breakpoint), we use the solid white background.
  const solid = scrolled || open;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        open
          ? "bg-ink/40 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/10"
          : scrolled
            ? "bg-white/95 backdrop-blur-md"
            : "bg-transparent"
      }`}
    >
      {!scrolled && (
        <div className="bg-[#741f2c] px-4 py-2 text-center text-[11px] leading-snug text-white sm:px-6 sm:text-xs">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-0.5 sm:flex-row sm:gap-3">
            <span className="font-semibold text-[#f6d89a]">
              {lang === "en"
                ? "✦ Merry Christmas & Happy 2027 ✦"
                : "✦ Καλά Χριστούγεννα & Ευτυχισμένο το 2027 ✦"}
            </span>
            <span>
              {lang === "en"
                ? "Bekeridis Travel wishes you health, love and a new year filled with beautiful journeys!"
                : "Το τουριστικό γραφείο Bekeridis Travel σας εύχεται υγεία, αγάπη και μια νέα χρονιά γεμάτη όμορφα ταξίδια!"}
            </span>
          </div>
        </div>
      )}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 lg:gap-8 h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <img
              src={logo}
              alt="Bekeridis Travel"
              className="h-9 md:h-10 lg:h-11 w-auto transition-transform group-hover:scale-110"
            />
            <div className="leading-none">
              <div
                className={`font-display font-bold text-sm md:text-base lg:text-lg tracking-widest transition-colors duration-500 ${
                  scrolled && !open ? "text-ink" : "text-white"
                }`}
              >
                BEKERIDIS
              </div>
              <div
                className={`font-display text-[8px] md:text-[9px] lg:text-[10px] tracking-[0.3em] transition-colors duration-500 ${
                  scrolled && !open ? "text-muted-foreground" : "text-white/80"
                }`}
              >
                TRAVEL
              </div>
            </div>
          </Link>

          {/* Nav (centered, takes remaining space) */}
          <nav className="hidden lg:flex flex-1 items-center justify-center gap-4 lg:gap-5 xl:gap-8 min-w-0">
            {NAV.map((item) => {
              const currentHash = location.hash.replace("#", "") || undefined;
              const active =
                location.pathname === item.to && currentHash === item.hash;
              return (
                <Link
                  key={`${item.to}#${item.hash ?? ""}`}
                  to={item.to}
                  hash={item.hash}
                  className={`hover-bar font-display text-[11px] lg:text-[12px] xl:text-[13px] tracking-[0.1em] xl:tracking-[0.16em] transition-colors duration-500 pb-1 whitespace-nowrap ${
                    active
                      ? "text-brand"
                      : scrolled
                        ? "text-ink hover:text-brand"
                        : "text-white hover:text-brand"
                  }`}
                >
                  {t(item.label)}
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3 lg:gap-4 shrink-0">
            <a
              href={`tel:${PHONE}`}
              className={`hidden sm:inline-flex items-center gap-2 px-3 lg:px-5 py-2 font-display text-[11px] lg:text-sm tracking-[0.18em] whitespace-nowrap transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 ${
                scrolled
                  ? "bg-brand text-brand-foreground hover:bg-brand/90"
                  : "bg-white text-ink hover:bg-brand hover:text-brand-foreground"
              }`}
            >
              <Phone size={14} />
              <span className="hidden xl:inline">{t("ΚΑΛΕΣΤΕ ΜΑΣ")}</span>
              <span className="xl:hidden">{PHONE_DISPLAY}</span>
            </a>
            <LanguageToggle dark={scrolled && !open} />


            <button
              onClick={() => setOpen((v) => !v)}
              className={`lg:hidden p-2 -mr-1 transition-colors duration-500 ${
                scrolled && !open ? "text-ink" : "text-white"
              }`}
              aria-label="Menu"
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden pb-5 animate-in fade-in slide-in-from-top-2 duration-300">
            <nav className="flex flex-col gap-1 pt-3 border-t border-white/15">
              {NAV.map((item) => {
                const currentHash = location.hash.replace("#", "") || undefined;
                const active =
                  location.pathname === item.to && currentHash === item.hash;
                return (
                  <Link
                    key={`${item.to}#${item.hash ?? ""}`}
                    to={item.to}
                    hash={item.hash}
                    className={`font-display text-sm tracking-[0.18em] py-3 px-1 border-b border-white/10 ${
                      active ? "text-brand" : "text-white/90 hover:text-brand"
                    }`}
                  >
                    {t(item.label)}
                  </Link>
                );
              })}
              <a
                href={`tel:${PHONE}`}
                className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-3 bg-brand text-brand-foreground font-display text-xs tracking-[0.2em]"
              >
                <Phone size={14} /> {PHONE_DISPLAY}
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
