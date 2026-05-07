import { MapPin, Phone, Clock, Mail } from "lucide-react";

const PHONE = "+919876543210";

export const Contact = () => {
  return (
    <section id="contact" className="py-24 md:py-32 bg-background">
      <div className="container-px mx-auto max-w-[1400px]">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="eyebrow justify-center">Visit us</p>
          <h2 className="font-display text-4xl md:text-6xl mt-5">
            Find your seat at <span className="italic text-primary">Ice Park.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-10">
          {/* Info + form */}
          <div className="lg:col-span-5 space-y-4">
            {[
              { icon: MapPin, title: "Address", desc: "Brodipet, Guntur, Andhra Pradesh — 522002" },
              { icon: Phone, title: "Reservations", desc: PHONE, link: `tel:${PHONE}` },
              { icon: Clock, title: "Open Hours", desc: "Mon – Sun · 11:00 AM – 11:00 PM" },
              { icon: Mail, title: "Email", desc: "hello@icepark.in", link: "mailto:hello@icepark.in" },
            ].map((c) => (
              <a
                key={c.title}
                href={c.link || "#"}
                className="flex items-start gap-4 p-5 rounded-xl bg-card border border-border hover:border-primary/40 hover:shadow-soft transition-smooth"
              >
                <div className="h-11 w-11 rounded-full gradient-gold text-primary-foreground grid place-items-center shrink-0 shadow-soft">
                  <c.icon size={18} />
                </div>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.25em] text-primary">{c.title}</div>
                  <div className="font-medium text-foreground mt-1">{c.desc}</div>
                </div>
              </a>
            ))}

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-8 bg-card rounded-2xl p-6 border border-border space-y-3"
            >
              <h3 className="font-display text-2xl">Send us a message</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                <input placeholder="Your name" className="w-full px-4 py-3 rounded-lg bg-secondary/60 border border-transparent focus:border-primary focus:outline-none" />
                <input type="email" placeholder="Email" className="w-full px-4 py-3 rounded-lg bg-secondary/60 border border-transparent focus:border-primary focus:outline-none" />
              </div>
              <textarea rows={4} placeholder="Your message" className="w-full px-4 py-3 rounded-lg bg-secondary/60 border border-transparent focus:border-primary focus:outline-none resize-none" />
              <button className="w-full px-6 py-3 rounded-full bg-ink text-ink-foreground font-semibold hover:bg-primary transition-smooth">
                Send Message
              </button>
            </form>
          </div>

          {/* Map */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden shadow-elevate min-h-[500px] border border-border">
            <iframe
              title="Ice Park location"
              src="https://www.google.com/maps?q=Brodipet,+Guntur,+Andhra+Pradesh&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 600 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
};
