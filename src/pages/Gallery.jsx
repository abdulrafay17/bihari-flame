import { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import SectionTitle from "../components/SectionTitle";

const images = [
  { src: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=900&auto=format&fit=crop", alt: "Bihari kabab skewers close-up", span: "row-span-2" },
  { src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=900&auto=format&fit=crop", alt: "Charcoal BBQ grill" },
  { src: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?q=80&w=900&auto=format&fit=crop", alt: "Chicken boti kabab close-up" },
  { src: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=900&auto=format&fit=crop", alt: "Seekh kabab preparation", span: "row-span-2" },
  { src: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=900&auto=format&fit=crop", alt: "Kabab platter" },
  { src: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=900&auto=format&fit=crop", alt: "Spice preparation for marinade" },
  { src: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=900&auto=format&fit=crop", alt: "Beef Bihari kabab on skewer" },
  { src: "https://images.unsplash.com/photo-1547424797-6c8d5a760d2b?q=80&w=900&auto=format&fit=crop", alt: "Family BBQ box spread", span: "row-span-2" },
  { src: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?q=80&w=900&auto=format&fit=crop", alt: "Chicken malai boti" },
  { src: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=900&auto=format&fit=crop", alt: "Mint raita serving" },
  { src: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?q=80&w=900&auto=format&fit=crop", alt: "Kashmiri chai served alongside grill" },
  { src: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=900&auto=format&fit=crop", alt: "Drinks served with BBQ" },
];

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(
    () => setActiveIndex((i) => (i - 1 + images.length) % images.length),
    []
  );
  const next = useCallback(
    () => setActiveIndex((i) => (i + 1) % images.length),
    []
  );

  useEffect(() => {
    if (activeIndex === null) return;
    function onKey(e) {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, close, prev, next]);

  return (
    <div className="bg-cream min-h-screen">
      <section className="bg-char text-cream pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <SectionTitle
            eyebrow="Gallery"
            title="The Grill, The Smoke, The Spread"
            description="A look at how Bihari Flame comes together, from spice to skewer."
            light
          />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 md:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[160px] md:auto-rows-[200px] gap-4">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`group relative rounded-2xl overflow-hidden ${img.span || ""}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-char/0 group-hover:bg-char/30 transition-colors duration-400" />
            </button>
          ))}
        </div>
      </section>

      {activeIndex !== null && (
        <div className="fixed inset-0 z-[100] bg-char/95 backdrop-blur-md flex items-center justify-center px-4">
          <button
            onClick={close}
            className="absolute top-6 right-6 w-11 h-11 flex items-center justify-center rounded-full bg-cream/10 text-cream hover:bg-cream/20 transition"
            aria-label="Close gallery"
          >
            <X size={20} />
          </button>
          <button
            onClick={prev}
            className="absolute left-3 md:left-8 w-11 h-11 flex items-center justify-center rounded-full bg-cream/10 text-cream hover:bg-cream/20 transition"
            aria-label="Previous image"
          >
            <ChevronLeft size={22} />
          </button>
          <img
            src={images[activeIndex].src}
            alt={images[activeIndex].alt}
            className="max-h-[80vh] max-w-[88vw] rounded-2xl object-contain shadow-2xl"
          />
          <button
            onClick={next}
            className="absolute right-3 md:right-8 w-11 h-11 flex items-center justify-center rounded-full bg-cream/10 text-cream hover:bg-cream/20 transition"
            aria-label="Next image"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </div>
  );
}
