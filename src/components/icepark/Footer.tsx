import { Instagram, Facebook, Youtube, Twitter, MapPin, Phone } from "lucide-react";

export const Footer = () => (
  <footer className="bg-ink text-ink-foreground pt-20 pb-8">
    <div className="container-px mx-auto max-w-[1400px] grid md:grid-cols-12 gap-10">
      <div className="md:col-span-5">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-full gradient-gold grid place-items-center text-primary-foreground font-display text-lg">IP</div>
          <div className="font-display text-2xl">Ice Park</div>
        </div>
        <p className="mt-5 text-ink-foreground/65 max-w-sm leading-relaxed">
          Multi-cuisine restaurant in Brodipet, Guntur. Pizza, burgers, shakes,
          desserts and ice creams — crafted fresh, every day.
        </p>
        <div className="flex gap-2 mt-6">
          {[Instagram, Facebook, Youtube, Twitter].map((Icon, i) => (
            <a
              key={i}
              href="#"
              aria-label="Social"
              className="h-10 w-10 grid place-items-center rounded-full border border-ink-foreground/15 text-ink-foreground/80 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-smooth"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>

      <div className="md:col-span-2">
        <h4 className="font-display text-lg mb-5">Explore</h4>
        <ul className="space-y-2.5 text-sm text-ink-foreground/70">
          <li><a href="#about" className="hover:text-primary transition-smooth">About</a></li>
          <li><a href="#menu" className="hover:text-primary transition-smooth">Menu</a></li>
          <li><a href="#why" className="hover:text-primary transition-smooth">Why Us</a></li>
          <li><a href="#contact" className="hover:text-primary transition-smooth">Contact</a></li>
        </ul>
      </div>

      <div className="md:col-span-2">
        <h4 className="font-display text-lg mb-5">Order</h4>
        <ul className="space-y-2.5 text-sm text-ink-foreground/70">
          <li><a href="https://www.swiggy.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-smooth">Swiggy</a></li>
          <li><a href="https://www.zomato.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-smooth">Zomato</a></li>
          <li><a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-smooth">WhatsApp</a></li>
        </ul>
      </div>

      <div className="md:col-span-3">
        <h4 className="font-display text-lg mb-5">Visit</h4>
        <p className="flex items-start gap-2 text-sm text-ink-foreground/70">
          <MapPin size={16} className="mt-0.5 text-primary shrink-0" />
          Brodipet, Guntur, AP — 522002
        </p>
        <p className="flex items-center gap-2 text-sm text-ink-foreground/70 mt-3">
          <Phone size={16} className="text-primary shrink-0" />
          +91 98765 43210
        </p>
        <p className="text-sm text-ink-foreground/70 mt-3 pl-6">11 AM – 11 PM, Daily</p>
      </div>
    </div>

    <div className="container-px mx-auto max-w-[1400px] mt-14 pt-6 border-t border-ink-foreground/10 text-xs text-ink-foreground/50 flex flex-col md:flex-row items-center justify-between gap-2">
      <p>© {new Date().getFullYear()} Ice Park Restaurant. All rights reserved.</p>
      <p>Crafted with care in Guntur.</p>
    </div>
  </footer>
);
