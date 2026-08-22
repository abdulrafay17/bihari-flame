import { Star } from "lucide-react";

const reviews = [
  {
    name: "Ahmed Raza",
    location: "DHA, Karachi",
    text: "Genuinely the closest I've had to Bihari kabab back home. The smoke flavor is real, not just seasoning. Ordered twice this month already.",
    rating: 5,
  },
  {
    name: "Sana Malik",
    location: "Gulshan, Karachi",
    text: "The family BBQ box fed six of us with room to spare. Everything was hot, fresh, and the seekh kabab in particular was outstanding.",
    rating: 5,
  },
  {
    name: "Bilal Hussain",
    location: "Clifton, Karachi",
    text: "You can tell the meat is marinated properly, not just grilled with sauce on top. This is how Bihari kabab is supposed to taste.",
    rating: 5,
  },
  {
    name: "Fatima Sheikh",
    location: "North Nazimabad, Karachi",
    text: "Ordered the platter for a small get-together. Presentation was great and the chutney really made the whole thing come together.",
    rating: 4,
  },
  {
    name: "Usman Tariq",
    location: "Bahadurabad, Karachi",
    text: "Delivery was quick and the kabab was still smoking hot when it arrived. My go-to order whenever I don't feel like cooking.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide -mx-5 px-5 md:mx-0 md:px-0">
      {reviews.map((r, i) => (
        <div
          key={i}
          className="snap-start shrink-0 w-[300px] md:w-[340px] bg-char-2 rounded-3xl p-7 border border-cream/5"
        >
          <div className="flex gap-1 mb-4">
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star
                key={idx}
                size={15}
                className={idx < r.rating ? "fill-gold text-gold" : "text-cream/15"}
              />
            ))}
          </div>
          <p className="text-cream/75 text-sm leading-relaxed mb-6">
            "{r.text}"
          </p>
          <div>
            <p className="text-cream font-semibold text-sm">{r.name}</p>
            <p className="text-cream/40 text-xs">{r.location}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
