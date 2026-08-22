import { useState } from "react";
import { Phone, MessageCircle, Clock, MapPin, CheckCircle2, X, Plus, Minus } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import { useCart } from "../context/CartContext";
import { menuItems } from "../data/menu";

export default function Contact() {
  const { items, addItem, increment, decrement, removeItem, subtotal, clearCart } = useCart();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    notes: "",
  });
  const [selectedItem, setSelectedItem] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleAddSelected() {
    if (!selectedItem) return;
    const product = menuItems.find((m) => m.id === selectedItem);
    if (product) addItem(product, 1);
    setSelectedItem("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address) {
      setError("Please fill in your name, phone number, and delivery address.");
      return;
    }
    if (items.length === 0) {
      setError("Please add at least one item to your order.");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  function closeSuccess() {
    setSubmitted(false);
    clearCart();
    setForm({ name: "", phone: "", address: "", notes: "" });
  }

  return (
    <div className="bg-cream min-h-screen">
      <section className="bg-char text-cream pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <SectionTitle
            eyebrow="Order & Contact"
            title="Let's Get You Fed"
            description="Place your order below, or reach us directly by phone or WhatsApp."
            light
          />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 md:px-8 py-16 grid lg:grid-cols-[1.3fr_1fr] gap-12">
        {/* ORDER FORM */}
        <div>
          <h2 className="font-display font-semibold text-2xl mb-6">Order Now</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="text-sm font-semibold text-char/70 block mb-1.5">
                  Full Name
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full bg-white border border-char/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-flame transition"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-char/70 block mb-1.5">
                  Phone Number
                </label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="03XX-XXXXXXX"
                  className="w-full bg-white border border-char/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-flame transition"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-char/70 block mb-1.5">
                Delivery Address
              </label>
              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                rows={3}
                placeholder="House / street / area / city"
                className="w-full bg-white border border-char/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-flame transition resize-none"
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-char/70 block mb-1.5">
                Add Items to Your Order
              </label>
              <div className="flex gap-3">
                <select
                  value={selectedItem}
                  onChange={(e) => setSelectedItem(e.target.value)}
                  className="flex-1 bg-white border border-char/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-flame transition"
                >
                  <option value="">Select an item...</option>
                  {menuItems.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} - Rs {m.price}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleAddSelected}
                  className="bg-char text-cream px-5 rounded-xl text-sm font-semibold hover:bg-flame transition-colors"
                >
                  Add
                </button>
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-char/70 block mb-1.5">
                Special Instructions
              </label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                rows={2}
                placeholder="Less spicy, extra chutney, ring the bell, etc."
                className="w-full bg-white border border-char/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-flame transition resize-none"
              />
            </div>

            {error && (
              <p className="text-ember text-sm bg-ember/10 border border-ember/20 rounded-xl px-4 py-3">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-flame text-cream font-semibold py-4 rounded-full hover:bg-flame-2 transition-colors duration-300"
            >
              Place Order
            </button>
          </form>
        </div>

        {/* ORDER SUMMARY + CONTACT INFO */}
        <div className="space-y-8">
          <div className="bg-white border border-char/10 rounded-3xl p-6">
            <h3 className="font-display font-semibold text-xl mb-5">Order Summary</h3>
            {items.length === 0 ? (
              <p className="text-char/50 text-sm">No items added yet.</p>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 border-b border-char/10 pb-3">
                    <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate">{item.name}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <button
                          type="button"
                          onClick={() => decrement(item.id)}
                          className="w-5 h-5 flex items-center justify-center rounded-full bg-char/5"
                        >
                          <Minus size={10} />
                        </button>
                        <span className="text-xs font-mono w-4 text-center">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => increment(item.id)}
                          className="w-5 h-5 flex items-center justify-center rounded-full bg-char/5"
                        >
                          <Plus size={10} />
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm text-flame">Rs {item.price * item.qty}</span>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-char/30 hover:text-ember"
                        aria-label="Remove item"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  </div>
                ))}
                <div className="flex items-center justify-between pt-2">
                  <span className="text-sm font-semibold text-char/70">Total</span>
                  <span className="font-mono font-bold text-lg">Rs {subtotal}</span>
                </div>
              </div>
            )}
          </div>

          <div className="bg-char text-cream rounded-3xl p-6">
            <h3 className="font-display font-semibold text-xl mb-5">Contact Information</h3>
            <div className="space-y-3 text-sm text-cream/70 mb-6">
              <p className="flex items-center gap-2"><Phone size={15} className="text-flame" /> 0320-2002329</p>
              <p className="flex items-center gap-2"><MessageCircle size={15} className="text-flame" /> 0320-2002329 (WhatsApp)</p>
              <p className="flex items-center gap-2"><Clock size={15} className="text-flame" /> Mon - Sun, 12 PM - 12 AM</p>
            </div>
            <div className="flex gap-3">
              <a
                href="tel:03202002329"
                className="flex-1 text-center bg-flame text-cream text-sm font-semibold py-3 rounded-full hover:bg-flame-2 transition"
              >
                Call Now
              </a>
              <a
                href="https://wa.me/923202002329"
                className="flex-1 text-center border border-cream/30 text-cream text-sm font-semibold py-3 rounded-full hover:border-gold hover:text-gold transition"
              >
                WhatsApp Us
              </a>
            </div>
          </div>

          <div className="bg-white border border-char/10 rounded-3xl p-6">
            <h3 className="font-display font-semibold text-xl mb-4 flex items-center gap-2">
              <MapPin size={18} className="text-flame" /> Find Us
            </h3>
            <div className="aspect-video rounded-2xl bg-cream-2 border border-char/10 flex items-center justify-center">
              <p className="text-char/40 text-sm">Map preview</p>
            </div>
          </div>
        </div>
      </section>

      {submitted && (
        <div className="fixed inset-0 z-[100] bg-char/70 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="bg-cream rounded-3xl p-9 max-w-md w-full text-center relative animate-fade-up">
            <button
              onClick={closeSuccess}
              className="absolute top-5 right-5 text-char/40 hover:text-char"
              aria-label="Close"
            >
              <X size={18} />
            </button>
            <div className="w-16 h-16 bg-flame/10 rounded-full flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 size={32} className="text-flame" />
            </div>
            <h3 className="font-display font-semibold text-2xl mb-2">
              Your order has been received!
            </h3>
            <p className="text-char/60 text-sm mb-7">
              We'll contact you shortly to confirm your order.
            </p>
            <button
              onClick={closeSuccess}
              className="bg-char text-cream font-semibold px-8 py-3 rounded-full hover:bg-flame transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
