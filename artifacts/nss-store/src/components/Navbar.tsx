import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const links = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop' },
    { to: '/wholesale', label: 'Wholesale' },
    { to: '/order', label: 'Order' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.9, duration: 1.1 }}
      className="fixed top-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-[60rem] z-50"
    >
      <div className="temple-glass rounded-full h-[3.75rem] px-6 border border-[rgba(245,215,142,0.15)] flex items-center justify-between">
        <Link to="/" className="font-heading text-[#F5D78E] text-[1.1rem] font-semibold">
          🕉 NSS
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`font-body text-[0.85rem] transition-colors ${
                location.pathname === link.to
                  ? 'text-[rgba(245,215,142,1)] font-medium'
                  : 'text-[rgba(245,215,142,0.70)] hover:text-[rgba(245,215,142,1)] font-normal'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <button
            onClick={() => navigate('/order')}
            className="bg-[#E8640A] text-white rounded-full px-5 py-1.5 text-sm font-medium flex items-center gap-2 hover:bg-[#c95305] transition-colors"
          >
            <ShoppingBag size={16} />
            Order Now
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-[#F5D78E] p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden temple-glass rounded-2xl mt-2 absolute top-full left-0 right-0 p-4 border border-[rgba(245,215,142,0.15)]"
          >
            <nav className="flex flex-col gap-4">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className={`font-body text-base transition-colors ${
                    location.pathname === link.to
                      ? 'text-[rgba(245,215,142,1)] font-medium'
                      : 'text-[rgba(245,215,142,0.70)] font-normal'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <button
                onClick={() => {
                  setIsOpen(false);
                  navigate('/order');
                }}
                className="bg-[#E8640A] text-white rounded-full px-5 py-2 text-sm font-medium flex items-center justify-center gap-2 w-full mt-2"
              >
                <ShoppingBag size={16} />
                Order Now
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
