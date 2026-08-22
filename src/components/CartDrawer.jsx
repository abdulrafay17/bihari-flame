import { X, Plus, Minus, Trash2, Flame } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function CartDrawer() {
  const {
    items,
    increment,
    decrement,
    removeItem,
    subtotal,
    isOpen,
    setIsOpen,
  } = useCart();
  const navigate = useNavigate();

  return (
    <>
      <div
        className={`fixed inset-0 bg-char/60 backdrop-blur-sm z-[60] transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
      />

      <aside
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-cream z-[70] shadow-2xl transition-transform duration-500 ease-out flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-char/10">
          <div className="flex items-center gap-2">
            <Flame size={18} className="text-flame" />
            <h3 className="font-display font-semibold text-xl">Your Order</h3>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-char/10 transition"
            aria-label="Close cart"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-20">
              <Flame size={36} className="text-char/20 mb-4" />
              <p className="text-char/50 text-sm">
                Your order is empty. Add something smoky from the menu.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-3 items-center border-b border-char/10 pb-4"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm truncate">{item.name}</p>
                    <p className="font-mono text-flame text-sm">
                      Rs {item.price * item.qty}
                    </p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <button
                        onClick={() => decrement(item.id)}
                        className="w-6 h-6 flex items-center justify-center rounded-full bg-char/5 hover:bg-char/10"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-4 text-center font-mono text-xs">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => increment(item.id)}
                        className="w-6 h-6 flex items-center justify-center rounded-full bg-char/5 hover:bg-char/10"
                        aria-label="Increase quantity"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-char/30 hover:text-ember transition shrink-0"
                    aria-label="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-char/10 px-6 py-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-char/60 text-sm">Subtotal</span>
              <span className="font-mono font-bold text-lg">Rs {subtotal}</span>
            </div>
            <button
              onClick={() => {
                setIsOpen(false);
                navigate("/contact");
              }}
              className="w-full bg-flame text-cream font-semibold py-3.5 rounded-full hover:bg-flame-2 transition-colors duration-300"
            >
              Proceed to Order
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
