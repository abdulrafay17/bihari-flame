import { Link } from "react-router-dom";
import { Flame, MessageCircle, Phone, Clock } from "lucide-react";

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-char text-cream pt-16 pb-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-cream/10">
          <div>
            <div className="flex items-center gap-2 font-display font-bold text-2xl mb-4">
              <Flame size={22} className="text-flame" />
              Bihari Flame
            </div>
            <p className="text-cream/60 text-sm leading-relaxed max-w-xs">
              Authentic Bihari Kabab, marinated in tradition and grilled over
              open flame. Smoky, tender, unmistakably real.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 flex items-center justify-center rounded-full border border-cream/20 hover:border-flame hover:text-flame transition"
              >
                <InstagramIcon />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 flex items-center justify-center rounded-full border border-cream/20 hover:border-flame hover:text-flame transition"
              >
                <FacebookIcon />
              </a>
              <a
                href="https://wa.me/923202002329"
                aria-label="WhatsApp"
                className="w-9 h-9 flex items-center justify-center rounded-full border border-cream/20 hover:border-flame hover:text-flame transition"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-cream/60">
              <li><Link to="/" className="hover:text-flame-2 transition">Home</Link></li>
              <li><Link to="/menu" className="hover:text-flame-2 transition">Menu</Link></li>
              <li><Link to="/about" className="hover:text-flame-2 transition">About Us</Link></li>
              <li><Link to="/gallery" className="hover:text-flame-2 transition">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-flame-2 transition">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Menu</h4>
            <ul className="space-y-2.5 text-sm text-cream/60">
              <li>Bihari Kabab</li>
              <li>Chicken Boti</li>
              <li>Beef Kabab</li>
              <li>Platters</li>
              <li>Family BBQ Box</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Get In Touch</h4>
            <ul className="space-y-3 text-sm text-cream/60">
              <li className="flex items-center gap-2">
                <Phone size={15} className="text-flame shrink-0" />
                0320-2002329
              </li>
              <li className="flex items-center gap-2">
                <Clock size={15} className="text-flame shrink-0" />
                Mon - Sun, 12 PM - 12 AM
              </li>
            </ul>
            <a
              href="https://wa.me/923202002329"
              className="inline-flex items-center gap-2 mt-4 bg-flame/15 text-flame-2 border border-flame/30 text-xs font-semibold px-4 py-2.5 rounded-full hover:bg-flame hover:text-cream transition-colors duration-300"
            >
              <MessageCircle size={14} />
              WhatsApp Us
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-cream/40">
          <p>© 2026 Bihari Flame. All rights reserved.</p>
          <p>Crafted with fire, spice, and tradition.</p>
        </div>
      </div>
    </footer>
  );
}
