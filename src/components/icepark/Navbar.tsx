import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#menu", label: "Menu" },
  { href: "#why", label: "Why Us" },
  { href: "#contact", label: "Contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-soft py-3 border-b border-border"
          : "bg-transparent py-5"
      }`}
    >
      <nav className="container-px mx-auto flex items-center justify-between max-w-[1400px]">
        <a href="#home" className="flex items-center gap-2.5">
          <div className="h-10 w-10 rounded-full gradient-gold grid place-items-center text-primary-foreground font-display text-lg shadow-glow">
            IP
          </div>
          <div className="leading-none">
            <div className="font-display text-xl tracking-tight">Ice Park</div>
            <div className="text-[10px] font-sans-tight uppercase text-muted-foreground">Restaurant · Guntur</div>
          </div>
        </a>

        <ul className="hidden lg:flex items-center gap-9">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium uppercase tracking-[0.18em] text-foreground/80 hover:text-primary transition-smooth relative group"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#order"
          className="hidden lg:inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-ink text-ink-foreground font-medium tracking-wide text-sm hover:bg-primary hover:text-primary-foreground transition-smooth"
        >
          <Phone size={15} /> Order Now
        </a>

        <button
          className="lg:hidden p-2 rounded-full bg-ink text-ink-foreground"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden bg-background mx-4 mt-3 rounded-xl p-4 shadow-elevate border border-border animate-fade-up">
          <ul className="flex flex-col gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 px-4 rounded-lg hover:bg-secondary font-medium uppercase text-sm tracking-wider"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <a
              href="#order"
              onClick={() => setOpen(false)}
              className="text-center mt-2 px-5 py-3 rounded-full bg-ink text-ink-foreground font-medium uppercase tracking-wider text-sm"
            >
              Order Now
            </a>
          </ul>
        </div>
      )}
    </header>
  );
};
