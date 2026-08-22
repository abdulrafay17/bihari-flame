import SectionTitle from "../components/SectionTitle";
import { Leaf, Sparkles, Flame, ShieldCheck } from "lucide-react";

const steps = [
  {
    title: "Select Fresh Ingredients",
    text: "We start with quality cuts and whole spices sourced fresh, never pre-ground or held for weeks.",
  },
  {
    title: "Traditional Spice Marinade",
    text: "Spices are hand-pounded into a proper Bihari blend, mixed with papaya and mustard oil for tenderness.",
  },
  {
    title: "Slow Marination",
    text: "Meat rests in the marinade for up to 18 hours, letting the spices work all the way through.",
  },
  {
    title: "Flame-Grilled Perfection",
    text: "Skewers go over real charcoal, turned by hand until the outside is charred and the inside stays juicy.",
  },
];

const philosophy = [
  { icon: ShieldCheck, title: "Quality", text: "We don't cut corners on the cut of meat, ever." },
  { icon: Flame, title: "Authenticity", text: "The Bihari recipe, kept exactly as it should be." },
  { icon: Sparkles, title: "Freshness", text: "Marinated and grilled in small batches, to order." },
  { icon: Leaf, title: "Traditional Flavors", text: "No shortcuts, no artificial smoke flavoring." },
];

const stats = [
  { value: "10+", label: "Years of Tradition" },
  { value: "50,000+", label: "Orders Served" },
  { value: "100%", label: "Fresh Ingredients" },
  { value: "4.9/5", label: "Customer Rating" },
];

export default function About() {
  return (
    <div className="bg-cream">
      <section className="bg-char text-cream pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <SectionTitle
            eyebrow="About Bihari Flame"
            title="Our Story"
            light
          />
        </div>
      </section>

      {/* OUR STORY */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-20 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <p className="text-char/70 leading-relaxed mb-4">
            Bihari kabab carries the story of migration itself. When Bihari
            families settled across Pakistan's cities, they brought with them
            a grilling tradition built on patience: thin cuts of meat,
            hand-pounded spices, and hours of marination before the meat ever
            touched charcoal.
          </p>
          <p className="text-char/70 leading-relaxed mb-4">
            That tradition became a fixture of Pakistan's street food
            culture, smoky stalls lit by charcoal, the smell of grilling meat
            pulling people in from down the block. Bihari Flame was built to
            bring that exact experience to your table, without watering down
            the recipe to make it faster or cheaper.
          </p>
          <p className="text-char/70 leading-relaxed">
            We still do it the slow way: real charcoal, real marination time,
            real Bihari spice. It takes longer, and we're fine with that.
          </p>
        </div>
        <div className="rounded-[2rem] overflow-hidden aspect-[4/3]">
          <img
            src="https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=1200&auto=format&fit=crop"
            alt="Traditional Pakistani BBQ preparation"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="bg-cream-2 py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <SectionTitle
            eyebrow="What Guides Us"
            title="Our Philosophy"
            align="center"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {philosophy.map((p, i) => (
              <div
                key={i}
                className="text-center bg-white/60 border border-char/10 rounded-3xl p-8 hover:border-flame/40 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-flame/10 flex items-center justify-center mb-5 mx-auto">
                  <p.icon size={22} className="text-flame" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">
                  {p.title}
                </h3>
                <p className="text-sm text-char/60">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-cream py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <SectionTitle
            eyebrow="Behind the Grill"
            title="How We Prepare Our Kabab"
            description="Four steps, none of them rushed."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <div key={i} className="relative pl-6 border-l-2 border-gold/40">
                <span className="font-mono text-xs text-gold tracking-widest">
                  STEP {i + 1}
                </span>
                <h3 className="font-display font-semibold text-xl mt-2 mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-char/60 leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUALITY PROMISE */}
      <section className="bg-char text-cream py-20 relative overflow-hidden">
        <div className="absolute inset-0 grain" />
        <div className="max-w-4xl mx-auto px-5 md:px-8 text-center relative">
          <SectionTitle
            eyebrow="Our Promise"
            title="Quality You Can Taste, Every Time"
            align="center"
            light
          />
          <p className="text-cream/65 leading-relaxed max-w-2xl mx-auto -mt-6">
            If a batch doesn't meet our standard, marination time, char, and
            tenderness, it doesn't leave the kitchen. That's the whole
            promise, and it's why people keep coming back.
          </p>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-ember text-cream py-16">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((s, i) => (
            <div key={i}>
              <p className="font-display font-bold text-4xl md:text-5xl mb-1">
                {s.value}
              </p>
              <p className="text-cream/70 text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
