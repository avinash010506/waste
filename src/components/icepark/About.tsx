import interior from "@/assets/gallery-interior.jpg";
import { IceCream, Users, Leaf, Heart } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div className="container-px mx-auto max-w-[1300px]">
        
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="order-1 animate-fade-up">
            <h2 className="font-display text-5xl md:text-6xl font-bold tracking-tight">About Us</h2>
            <h3 className="font-display text-3xl md:text-4xl mt-4 text-primary">
              Ice Park – A Treat<br />Beyond Ordinary
            </h3>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed max-w-xl">
              <strong className="text-primary font-medium">Ice Park</strong> is more than just an ice cream
              parlor – it's a place where happiness melts in every bite. From creamy
              scoops to delightful snacks, we bring together quality, taste, and a cozy
              ambience to create moments worth sharing.
            </p>
            <div className="mt-8">
              <p className="font-display text-3xl md:text-4xl text-primary italic">
                Good Food. Good Mood.<br />Every Time.
              </p>
            </div>
          </div>
          
          <div className="relative order-2">
            <img
              src={interior}
              alt="Ice Park restaurant"
              loading="lazy"
              className="rounded-2xl shadow-elevate w-full aspect-video lg:aspect-[4/3] object-cover border border-border/20"
            />
          </div>
        </div>

        {/* Features Row */}
        <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border border border-border rounded-2xl bg-card overflow-hidden shadow-soft">
          {[
            { icon: IceCream, title: "Delicious Treats", desc: "A wide range of ice creams and snacks made to satisfy every craving." },
            { icon: Users, title: "Cozy Ambience", desc: "A comfortable space perfect for friends, family, and every special moment." },
            { icon: Leaf, title: "Quality You Trust", desc: "We use quality ingredients to serve you the best, every single time." },
            { icon: Heart, title: "Made with Love", desc: "Every scoop and every dish is prepared with passion and care." },
          ].map((feature) => (
            <div key={feature.title} className="p-6 md:p-8 flex items-start gap-4 hover:bg-white/5 transition-smooth">
              <div className="shrink-0 h-14 w-14 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <feature.icon size={28} />
              </div>
              <div>
                <h4 className="font-display text-lg text-primary">{feature.title}</h4>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
