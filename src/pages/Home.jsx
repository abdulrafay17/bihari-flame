import { Flame, Leaf, ChefHat, Sparkles } from "lucide-react";
import Button from "../components/Button";
import SectionTitle from "../components/SectionTitle";
import FoodCard from "../components/FoodCard";
import Testimonials from "../components/Testimonials";
import SmokeWisp from "../components/SmokeWisp";
import { bestSellers } from "../data/menu";

const features = [
  {
    icon: ChefHat,
    title: "Authentic Bihari Recipe",
    text: "Passed down through generations, our marinade uses the true Bihari spice blend, not a shortcut version.",
  },
  {
    icon: Sparkles,
    title: "Freshly Prepared",
    text: "Every skewer is marinated and grilled to order. Nothing sits pre-made waiting for a customer.",
  },
  {
    icon: Leaf,
    title: "Premium Ingredients",
    text: "We source quality cuts and whole spices, ground fresh, for a flavor that can't be faked.",
  },
  {
    icon: Flame,
    title: "Perfect Smoky Flavor",
    text: "Grilled over real charcoal at the right distance and time, for that unmistakable smoky char.",
  },
];

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative bg-char text-cream overflow-hidden pt-32 pb-24 md:pt-44 md:pb-32">
        <div className="absolute inset-0 grain" />
        <div className="absolute right-[8%] top-0 hidden lg:block opacity-70">
          <SmokeWisp />
        </div>
        <div className="absolute right-[14%] top-10 hidden lg:block opacity-50">
          <SmokeWisp />
        </div>

        <div className="max-w-7xl mx-auto px-5 md:px-8 relative grid lg:grid-cols-2 gap-14 items-center">
          <div className="animate-fade-up">
            <p className="font-mono text-xs tracking-[0.3em] uppercase text-gold mb-5 flex items-center gap-2">
              <Flame size={14} /> Est. Karachi Kitchen
            </p>
            <h1 className="font-display font-semibold text-5xl sm:text-6xl md:text-7xl leading-[0.98] mb-6">
              Authentic
              <br />
              <span className="text-outline">Bihari</span> Kabab
            </h1>
            <p className="text-xl md:text-2xl font-display italic text-flame-2 mb-6">
              Smoky. Tender. Full of Tradition.
            </p>
            <p className="text-cream/65 text-base md:text-lg max-w-lg mb-9 leading-relaxed">
              Every skewer starts with hand-pounded spices and a proper
              marinade, rested for hours before it ever touches the flame.
              This is Bihari kabab the way it's meant to be made: smoky,
              tender, and true to tradition.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button to="/contact" variant="primary" pulse>
                Order Now
              </Button>
              <Button to="/menu" variant="ghost">
                Explore Menu
              </Button>
            </div>
          </div>

          <div className="relative animate-fade-up" style={{ animationDelay: "150ms" }}>
            <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5] shadow-2xl shadow-black/40">
              <img
                src="https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=1200&auto=format&fit=crop"
                alt="Freshly grilled Bihari Kabab skewers"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-char/70 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-cream text-char rounded-2xl px-6 py-4 shadow-xl hidden sm:block">
              <p className="font-display font-bold text-2xl">18-Hour</p>
              <p className="text-xs text-char/60">Traditional Marinade</p>
            </div>
          </div>
        </div>
      </section>

      <div className="skewer-divider" />

      {/* WHY CHOOSE US */}
      <section className="bg-cream py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <SectionTitle
            eyebrow="Why Bihari Flame"
            title="Why Choose Us"
            description="Four things we refuse to compromise on, every single order."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <div
                key={i}
                className="bg-white/60 border border-char/10 rounded-3xl p-7 hover:border-flame/40 hover:-translate-y-1.5 transition-all duration-400"
              >
                <div className="w-12 h-12 rounded-2xl bg-flame/10 flex items-center justify-center mb-5">
                  <f.icon size={22} className="text-flame" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-char/60 leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="bg-cream-2 py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-4">
            <SectionTitle
              eyebrow="Fan Favorites"
              title="Best Sellers"
              description="The skewers our regulars order again and again."
            />
            <Button to="/menu" variant="outlineChar" className="mb-12">
              View Full Menu
            </Button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {bestSellers.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="bg-char text-cream py-24 relative overflow-hidden">
        <div className="absolute inset-0 grain" />
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid lg:grid-cols-2 gap-14 items-center relative">
          <div className="rounded-[2rem] overflow-hidden aspect-[4/3] order-2 lg:order-1">
            <img
              src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop"
              alt="Traditional charcoal grill preparing kabab"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="order-1 lg:order-2">
            <SectionTitle
              eyebrow="Our Story"
              title="Rooted in Bihari Tradition"
              light
            />
            <p className="text-cream/65 leading-relaxed mb-4">
              Bihari kabab traces back to the Bihari migrant communities who
              brought their grilling traditions into Pakistan's street food
              culture, where charcoal, patience, and a precise spice blend
              turned simple cuts of meat into something unforgettable.
            </p>
            <p className="text-cream/65 leading-relaxed mb-8">
              Bihari Flame was started to keep that tradition intact, not
              reinvent it. We still hand-pound our spices, still marinate for
              hours instead of minutes, and still grill over real charcoal,
              because that's the only way this kabab has ever tasted right.
            </p>
            <Button to="/about" variant="ghost">
              Read Our Full Story
            </Button>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-char pb-24 pt-4">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <SectionTitle
            eyebrow="What People Say"
            title="Customer Reviews"
            light
          />
        </div>
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <Testimonials />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative bg-ember text-cream py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-20 grain" />
        <div className="max-w-4xl mx-auto px-5 md:px-8 text-center relative">
          <h2 className="font-display font-semibold text-4xl md:text-6xl leading-tight mb-5">
            Craving Real
            <br />
            Bihari Kabab?
          </h2>
          <p className="text-cream/80 text-lg mb-9 max-w-xl mx-auto">
            Bring the taste of authentic Bihari BBQ to your table, smoky,
            tender, and made the traditional way.
          </p>
          <Button to="/contact" variant="dark" pulse>
            Order Now
          </Button>
        </div>
      </section>
    </div>
  );
}
