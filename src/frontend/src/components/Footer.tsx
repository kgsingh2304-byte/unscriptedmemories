import { SiInstagram, SiPinterest, SiX } from "react-icons/si";

interface FooterProps {
  onPlanSurprise: () => void;
}

const SOCIAL_LINKS = [
  { icon: SiInstagram, label: "Instagram", href: "#" },
  { icon: SiPinterest, label: "Pinterest", href: "#" },
  { icon: SiX, label: "Twitter", href: "#" },
];

const QUICK_LINKS = [
  { label: "About Us", href: "#about" },
  { label: "Our Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Gallery", href: "#gallery" },
];

const scrollTo = (href: string) => {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
};

export default function Footer({ onPlanSurprise }: FooterProps) {
  const year = new Date().getFullYear();
  const utm = encodeURIComponent(
    typeof window !== "undefined"
      ? window.location.hostname
      : "unscriptedmemories.blr",
  );

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 md:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand column */}
          <div className="space-y-4">
            <div>
              <p className="font-display text-lg text-foreground tracking-wide">
                unscriptedmemories.blr
              </p>
              <p className="text-primary text-xs tracking-[0.3em] uppercase mt-1 font-body">
                ◆ &nbsp;Bangalore&nbsp; ◆
              </p>
            </div>
            <p className="font-body text-sm text-muted-foreground leading-relaxed max-w-xs">
              We transform raw emotions into refined experiences — curating
              Bangalore's most cherished memories, one unscripted moment at a
              time.
            </p>
            <div className="flex gap-3 pt-2">
              {SOCIAL_LINKS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  data-ocid={`footer.${label.toLowerCase()}.link`}
                  className="w-9 h-9 rounded-full bg-muted hover:bg-primary/10 border border-border hover:border-primary/30 flex items-center justify-center text-muted-foreground hover:text-primary transition-smooth"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <p className="font-display text-sm text-foreground tracking-widest uppercase mb-5">
              Explore
            </p>
            <ul className="space-y-3">
              {QUICK_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(href);
                    }}
                    data-ocid={`footer-nav.${label.toLowerCase().replace(/\s+/g, "-")}.link`}
                    className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <p className="font-display text-sm text-foreground tracking-widest uppercase mb-5">
              Begin Your Story
            </p>
            <p className="font-body text-sm text-muted-foreground mb-5 leading-relaxed">
              Every extraordinary memory starts with a single conversation.
              Let's craft yours.
            </p>
            <button
              type="button"
              data-ocid="footer.plan_surprise.primary_button"
              onClick={onPlanSurprise}
              className="inline-flex items-center gap-2 font-body text-sm text-primary hover:text-accent border border-primary/40 hover:border-accent/60 px-5 py-2.5 rounded-full transition-smooth"
            >
              Plan Your Surprise ✦
            </button>
            <div className="mt-5 space-y-1">
              <p className="font-body text-xs text-muted-foreground">
                Bangalore, Karnataka
              </p>
              <p className="font-body text-xs text-muted-foreground">
                hello@unscriptedmemories.blr
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-muted-foreground">
            © {year} UnscriptedMemories.blr. All rights reserved.
          </p>
          <p className="font-body text-xs text-muted-foreground">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${utm}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-accent transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
