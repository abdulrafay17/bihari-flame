import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Menu, X, ShoppingBag, Flame } from "lucide-react";
import { useCart } from "../context/CartContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { itemCount, setIsOpen } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-char/95 backdrop-blur-md shadow-lg shadow-char/20"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-5 md:px-8 h-20 flex items-center justify-between">
          <NavLink
            to="/"
            className="flex items-center gap-2 font-display font-bold text-xl text-cream"
          >
            <Flame size={22} className="text-flame" />
            Bihari Flame
          </NavLink>

          <div className="hidden md:flex items-center gap-9">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `font-body text-sm tracking-wide transition-colors duration-300 relative py-1 ${
                    isActive
                      ? "text-flame-2"
                      : "text-cream/80 hover:text-cream"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsOpen(true)}
              className="relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-cream/10 transition text-cream"
              aria-label="Open cart"
            >
              <ShoppingBag size={19} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-flame text-cream text-[10px] font-bold w-4.5 h-4.5 min-w-[18px] min-h-[18px] rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>

            <button
              onClick={() => navigate("/menu")}
              className="hidden md:inline-flex bg-flame text-cream text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-flame-2 hover:scale-105 transition-all duration-300"
            >
              Order Now
            </button>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-full hover:bg-cream/10 transition text-cream"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      <div
        className={`fixed inset-0 z-40 md:hidden bg-char transition-transform duration-500 ease-out ${
          mobileOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 pb-16">
          {links.map((link, i) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `font-display text-3xl transition-colors duration-300 ${
                  isActive ? "text-flame-2" : "text-cream/80"
                }`
              }
              style={{ animationDelay: `${i * 60}ms` }}
            >
              {link.label}
            </NavLink>
          ))}
          <button
            onClick={() => {
              setMobileOpen(false);
              navigate("/menu");
            }}
            className="mt-4 bg-flame text-cream font-semibold px-8 py-3.5 rounded-full"
          >
            Order Now
          </button>
        </div>
      </div>
    </>
  );
}
