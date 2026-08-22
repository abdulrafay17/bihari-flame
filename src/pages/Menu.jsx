import { useState, useMemo } from "react";
import FoodCard from "../components/FoodCard";
import SectionTitle from "../components/SectionTitle";
import { categories, menuItems } from "../data/menu";

export default function Menu() {
  const [active, setActive] = useState("All");

  const filtered = useMemo(() => {
    if (active === "All") return menuItems;
    return menuItems.filter((item) => item.category === active);
  }, [active]);

  return (
    <div className="bg-cream min-h-screen">
      <section className="bg-char text-cream pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <SectionTitle
            eyebrow="Full Menu"
            title="Every Skewer, Every Flavor"
            description="From our signature Bihari kabab to family-sized boxes built for the whole table."
            light
          />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 md:px-8 py-14">
        <div className="flex gap-3 overflow-x-auto pb-3 mb-10 scrollbar-hide -mx-5 px-5 md:mx-0 md:px-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`shrink-0 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 border ${
                active === cat
                  ? "bg-flame text-cream border-flame"
                  : "bg-transparent text-char/60 border-char/15 hover:border-flame/40 hover:text-char"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="text-char/50 text-center py-20">
            No items in this category yet.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
