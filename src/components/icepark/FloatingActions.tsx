import { MessageCircle, ShoppingBag } from "lucide-react";

const PHONE = "919876543210";
const MSG = encodeURIComponent("Hi Ice Park! I'd like to place an order.");

export const FloatingActions = () => {
  return (
    <>
      <a
        href={`https://wa.me/${PHONE}?text=${MSG}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full grid place-items-center text-white shadow-elevate animate-pulse-ring hover:scale-110 transition-smooth"
        style={{ backgroundColor: "#25D366" }}
      >
        <MessageCircle size={26} fill="white" />
      </a>

      <a
        href="#order"
        className="fixed bottom-6 left-6 z-50 md:hidden inline-flex items-center gap-2 px-5 py-3 rounded-full bg-ink text-ink-foreground font-semibold shadow-elevate"
      >
        <ShoppingBag size={16} />
        Order Now
      </a>
    </>
  );
};
