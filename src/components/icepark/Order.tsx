import { ArrowUpRight, Phone } from "lucide-react";

const partners = [
  { name: "Swiggy", desc: "Fast delivery in 30 mins", url: "https://www.swiggy.com", emoji: "🛵", accent: "hover:border-orange-500" },
  { name: "Zomato", desc: "Exclusive deals & combos", url: "https://www.zomato.com", emoji: "🍽️", accent: "hover:border-rose-500" },
  { name: "WhatsApp", desc: "Direct order, instant chat", url: "https://wa.me/919876543210", emoji: "💬", accent: "hover:border-emerald-500" },
];

export const Order = () => (
  <section id="order" className="py-24 md:py-32 bg-background">
    <div className="container-px mx-auto max-w-[1300px]">
      <div className="text-center max-w-2xl mx-auto">
        <p className="eyebrow justify-center">Order online</p>
        <h2 className="font-display text-4xl md:text-6xl mt-5">
          Hungry? <span className="italic text-primary">We deliver.</span>
        </h2>
        <p className="mt-5 text-muted-foreground text-lg">
          Choose your favourite platform — your meal is on its way.
        </p>
      </div>

      <div className="mt-14 grid md:grid-cols-3 gap-5">
        {partners.map((p) => (
          <a
            key={p.name}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`group relative bg-card rounded-2xl p-8 border border-border ${p.accent} hover:-translate-y-1.5 hover:shadow-elevate transition-smooth`}
          >
            <div className="text-4xl">{p.emoji}</div>
            <h3 className="font-display text-3xl mt-5">{p.name}</h3>
            <p className="mt-2 text-muted-foreground">{p.desc}</p>
            <div className="mt-6 flex items-center justify-between">
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-foreground group-hover:text-primary transition-smooth">
                Order Now
              </span>
              <span className="h-10 w-10 rounded-full border border-border grid place-items-center group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary group-hover:rotate-45 transition-smooth">
                <ArrowUpRight size={16} />
              </span>
            </div>
          </a>
        ))}
      </div>

      <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
        <span className="text-muted-foreground">Prefer to call?</span>
        <a
          href="tel:+919876543210"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink text-ink-foreground font-semibold hover:bg-primary transition-smooth"
        >
          <Phone size={16} /> +91 98765 43210
        </a>
      </div>
    </div>
  </section>
);
