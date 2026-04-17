export default function AboutSection() {
  return (
    <section id="about" data-ocid="about.section" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="font-body text-xs tracking-[0.4em] uppercase text-primary mb-4 flex items-center justify-center gap-3">
            <span className="inline-block w-8 h-px bg-primary" />
            Our Story
            <span className="inline-block w-8 h-px bg-primary" />
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-foreground leading-tight mb-6 text-balance">
            Exceptional Events,
            <br />
            Effortlessly Executed.
          </h2>
          <p className="font-body text-lg text-muted-foreground leading-relaxed">
            We believe luxury isn't just about the price tag — it's about the
            depth of personalisation and the seamlessness of the execution.
            Every surprise we create is a reflection of your unique story.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            {
              icon: "✦",
              title: "Our Purpose",
              body: "To transform raw emotions into refined experiences — bridging meticulous high-end planning with the magic of the unexpected.",
            },
            {
              icon: "◆",
              title: "Our Mission",
              body: "Creating Bangalore's most cherished memories by handling every detail, so our clients can be fully present in the moment they deserve.",
            },
            {
              icon: "❋",
              title: "Our Philosophy",
              body: "We handle the script so the client can live the moment. Every celebration is a bespoke composition — never templated, always deeply personal.",
            },
          ].map(({ icon, title, body }) => (
            <div
              key={title}
              data-ocid={`about.${title.toLowerCase().replace(/\s+/g, "-")}.card`}
              className="bg-card rounded-2xl p-8 shadow-luxury hover:shadow-luxury-hover transition-smooth border border-border/60 text-center group"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-5 text-primary text-lg group-hover:bg-primary/20 transition-smooth">
                {icon}
              </div>
              <h3 className="font-display text-xl text-foreground mb-3">
                {title}
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
