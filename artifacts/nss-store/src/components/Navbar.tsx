import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isDark, toggle } = useTheme();

  const links = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop' },
    { to: '/wholesale', label: 'Wholesale' },
    { to: '/order', label: 'Order' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  const navBg = isDark
    ? 'rgba(13,6,0,0.72)'
    : 'rgba(255,255,255,0.90)';
  const borderColor = isDark
    ? 'rgba(245,215,142,0.12)'
    : 'rgba(232,100,10,0.18)';
  const logoColor = isDark ? '#F5D78E' : '#7C2D12';
  const linkActive = isDark ? '#F5D78E' : '#7C2D12';
  const linkInactive = isDark ? 'rgba(245,215,142,0.65)' : '#B45309';

  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.9, duration: 1.1 }}
      className="fixed top-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-[64rem] z-50"
    >
      <div
        className="rounded-full h-[3.75rem] px-5 flex items-center justify-between shadow-lg"
        style={{
          background: navBg,
          border: `1px solid ${borderColor}`,
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          transition: 'background 0.3s ease, border-color 0.3s ease',
        }}
      >
        {/* Logo */}
        <Link to="/" className="flex flex-col leading-tight">
          <span className="font-heading text-[0.95rem] font-bold" style={{ color: '#E8640A' }}>
            🪔 NITTALA SATYANARAYANA
          </span>
          <span className="font-heading text-[0.72rem] font-semibold tracking-widest" style={{ color: logoColor }}>
            & SON — Departmental Store
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-5">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="font-body text-[0.82rem] font-medium transition-colors"
              style={{
                color: location.pathname === link.to ? linkActive : linkInactive,
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right controls */}
        <div className="hidden md:flex items-center gap-2">
          {/* Dark/Light toggle */}
          <motion.button
            onClick={toggle}
            whileTap={{ scale: 0.9 }}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
            style={{
              background: isDark ? 'rgba(245,215,142,0.10)' : 'rgba(232,100,10,0.08)',
              color: isDark ? '#F5D78E' : '#C2410C',
            }}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </motion.button>

          <button
            onClick={() => navigate('/order')}
            className="bg-[#E8640A] hover:bg-[#c95305] text-white rounded-full px-4 py-1.5 text-sm font-semibold flex items-center gap-2 transition-colors shadow-md"
          >
            <ShoppingBag size={15} />
            Order Now
          </button>
        </div>

        {/* Mobile: toggle + menu */}
        <div className="md:hidden flex items-center gap-2">
          <motion.button
            onClick={toggle}
            whileTap={{ scale: 0.9 }}
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{
              background: isDark ? 'rgba(245,215,142,0.10)' : 'rgba(232,100,10,0.08)',
              color: isDark ? '#F5D78E' : '#C2410C',
            }}
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
          </motion.button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ color: isDark ? '#F5D78E' : '#7C2D12' }}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="mt-2 rounded-2xl p-4 shadow-xl"
            style={{
              background: isDark ? 'rgba(20,8,0,0.95)' : 'rgba(255,255,255,0.97)',
              border: `1px solid ${borderColor}`,
              backdropFilter: 'blur(16px)',
            }}
          >
            <nav className="flex flex-col gap-1">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className="font-body text-[0.9rem] font-medium px-4 py-2.5 rounded-xl transition-colors"
                  style={{
                    color: location.pathname === link.to ? '#E8640A' : (isDark ? 'rgba(245,215,142,0.75)' : '#7C3500'),
                    background: location.pathname === link.to
                      ? (isDark ? 'rgba(232,100,10,0.12)' : 'rgba(232,100,10,0.08)')
                      : 'transparent',
                  }}
                >
                  {link.label}
                </Link>
              ))}
              <button
                onClick={() => { navigate('/order'); setIsOpen(false); }}
                className="mt-2 bg-[#E8640A] text-white rounded-xl px-4 py-2.5 text-sm font-semibold flex items-center gap-2 justify-center"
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
