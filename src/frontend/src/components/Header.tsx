import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

interface HeaderProps {
  onPlanSurprise: () => void;
}

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

function Logo() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="flex flex-col items-start group"
      aria-label="UnscriptedMemories.blr — Home"
    >
      <span className="font-display text-foreground text-lg md:text-xl tracking-wide leading-tight group-hover:text-primary transition-colors duration-300">
        unscriptedmemories.blr
      </span>
      <span className="text-primary text-xs tracking-[0.35em] uppercase mt-0.5 font-body">
        ◆ &nbsp;Bangalore&nbsp; ◆
      </span>
    </button>
  );
}

export default function Header({ onPlanSurprise }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-card/95 backdrop-blur-md shadow-luxury border-b border-border"
          : "bg-card border-b border-border/60"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between h-16 md:h-20 px-4 md:px-8">
        <Logo />

        {/* Desktop nav */}
        <nav
          className="hidden lg:flex items-center gap-8"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-ocid={`nav.${link.label.toLowerCase().replace(/\s+/g, "-")}.link`}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(link.href);
              }}
              className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 tracking-wide"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center">
          <Button
            data-ocid="header.plan_surprise.primary_button"
            onClick={onPlanSurprise}
            className="bg-primary text-primary-foreground hover:bg-accent font-body tracking-wider text-sm px-6 py-2 rounded-full transition-smooth shadow-luxury hover:shadow-luxury-hover"
          >
            Plan Your Surprise
          </Button>
        </div>

        {/* Mobile hamburger */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label="Open navigation menu"
              data-ocid="header.mobile_menu.toggle"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-card w-72 pt-12">
            <nav
              className="flex flex-col gap-6 px-4"
              aria-label="Mobile navigation"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-ocid={`mobile-nav.${link.label.toLowerCase().replace(/\s+/g, "-")}.link`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                  className="font-body text-base text-foreground hover:text-primary transition-colors duration-200 tracking-wide border-b border-border pb-4"
                >
                  {link.label}
                </a>
              ))}
              <Button
                data-ocid="mobile-nav.plan_surprise.primary_button"
                onClick={() => {
                  setMobileOpen(false);
                  onPlanSurprise();
                }}
                className="mt-2 bg-primary text-primary-foreground hover:bg-accent font-body tracking-wider rounded-full"
              >
                Plan Your Surprise
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
