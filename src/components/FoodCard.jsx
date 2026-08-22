import { Plus, Minus } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useState } from "react";

export default function FoodCard({ item }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);

  return (
    <div className="group bg-cream rounded-3xl overflow-hidden border border-char/10 hover:border-flame/30 hover:shadow-xl hover:shadow-char/10 transition-all duration-500">
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {item.tag && (
          <span className="absolute top-3 left-3 bg-ember text-cream text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full">
            {item.tag}
          </span>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-char/40 via-transparent to-transparent" />
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display font-semibold text-xl text-char leading-tight">
            {item.name}
          </h3>
          <div className="text-right shrink-0">
            <p className="font-mono text-flame font-bold text-lg">
              Rs {item.price}
            </p>
            <p className="text-[11px] text-char/50">{item.unit}</p>
          </div>
        </div>
        <p className="text-sm text-char/60 mt-2 leading-relaxed line-clamp-3">
          {item.description}
        </p>

        <div className="mt-5 flex items-center justify-between">
          <div className="flex items-center gap-3 bg-char/5 rounded-full px-1 py-1">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-char/10 transition"
              aria-label="Decrease quantity"
            >
              <Minus size={14} />
            </button>
            <span className="w-5 text-center font-mono text-sm">{qty}</span>
            <button
              onClick={() => setQty((q) => q + 1)}
              className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-char/10 transition"
              aria-label="Increase quantity"
            >
              <Plus size={14} />
            </button>
          </div>

          <button
            onClick={() => {
              addItem(item, qty);
              setQty(1);
            }}
            className="text-sm font-semibold bg-char text-cream px-4 py-2.5 rounded-full hover:bg-flame transition-colors duration-300"
          >
            Add to Order
          </button>
        </div>
      </div>
    </div>
  );
}
