import { useScroll, useTransform, motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '@/context/ThemeContext';
import MandalaCanvas from '../MandalaCanvas';
import IncenseParticles from '../IncenseParticles';
import FamilyShoppingScene from '../FamilyShoppingScene';

export default function HeroSection() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 0.6], [0, 45]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const { isDark } = useTheme();

  if (!isDark) {
    return (
      <div
        className="min-h-screen overflow-hidden relative"
        style={{
          background: 'linear-gradient(160deg, #FF6B00 0%, #FF9A3C 18%, #FFD080 38%, #FFF8F0 65%, #FFFAF5 100%)',
        }}
      >
        {/* Decorative circles */}
        <motion.div
          animate={{ scale: [1, 1.05, 1], opacity: [0.18, 0.28, 0.18] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[-8%] right-[-5%] w-[480px] h-[480px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(232,100,10,0.25) 0%, transparent 70%)' }}
        />
        <motion.div
          animate={{ scale: [1, 1.04, 1], opacity: [0.12, 0.2, 0.12] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-[5%] left-[-6%] w-[420px] h-[420px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(201,130,10,0.22) 0%, transparent 70%)' }}
        />
        {/* Dotted pattern overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.035]"
          style={{
            backgroundImage: 'radial-gradient(circle, #7C2D12 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        {/* Content */}
        <div className="relative z-10 pt-[140px] pb-20 flex flex-col items-center gap-5 px-4">
          {/* Badge */}
          <motion.div
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            <span className="section-badge">🪔 Pooja Items · Rice · Pulses · Home Essentials</span>
          </motion.div>

          {/* Business Name — BIG and CLEAR */}
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="text-center"
          >
            <h1
              className="font-heading font-bold leading-tight name-shimmer"
              style={{ fontSize: 'clamp(2rem, 5.5vw, 4rem)', letterSpacing: '0.04em' }}
            >
              NITTALA SATYANARAYANA
            </h1>
            <h2
              className="font-heading font-semibold leading-tight mt-1 name-shimmer"
              style={{ fontSize: 'clamp(1.4rem, 4vw, 2.8rem)', letterSpacing: '0.08em' }}
            >
              &amp; SON
            </h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="font-body mt-2 text-sm tracking-widest"
              style={{ color: '#9A4400' }}
            >
              శ్రీ సత్యనారాయణ స్టోర్స్ — Departmental Store, Andhra Pradesh
            </motion.p>
          </motion.div>

          {/* Family Shopping Scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="w-full max-w-[800px] mx-auto px-2"
          >
            <FamilyShoppingScene />
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="font-body font-normal text-center max-w-[540px] leading-[1.75]"
            style={{ color: '#7C3500', fontSize: 'clamp(0.92rem, 2vw, 1.08rem)' }}
          >
            Your trusted all-in-one home store — wholesale &amp; retail, serving our
            community with love and devotion since decades.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.6 }}
            className="flex gap-3 justify-center flex-wrap"
          >
            <Link
              to="/shop"
              className="rounded-full px-8 py-3.5 font-body font-semibold text-white flex items-center gap-2 shadow-lg transition-transform hover:scale-[1.03]"
              style={{ background: 'linear-gradient(135deg, #E8640A, #C9820A)' }}
            >
              Browse Products <ArrowRight size={18} />
            </Link>
            <button
              onClick={() => window.open('https://wa.me/919999999999?text=Hello%2C%20I%20would%20like%20to%20place%20an%20order%20from%20Nittala%20Satyanarayana%20%26%20Son', '_blank')}
              className="border-2 rounded-full px-7 py-3.5 font-body font-semibold flex items-center gap-2 transition-transform hover:scale-[1.03]"
              style={{ borderColor: '#E8640A', color: '#7C2D12', background: 'rgba(255,255,255,0.7)' }}
            >
              <MessageCircle size={18} />
              Order on WhatsApp
            </button>
          </motion.div>
        </div>
      </div>
    );
  }

  /* ======= DARK MODE (original cinematic look) ======= */
  return (
    <div className="h-screen overflow-hidden relative" style={{ background: '#0D0600' }}>
      <motion.div style={{ y, opacity }} className="h-full w-full absolute inset-0">
        <MandalaCanvas />

        <motion.div
          animate={{ x: [0, -15, 10, -20, 0], y: [0, 20, -10, 15, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          className="absolute top-[-10%] right-[2%] w-[500px] h-[500px] rounded-full blur-[70px] mix-blend-screen pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(232,100,10,0.35) 0%, rgba(255,150,30,0.12) 50%, transparent 100%)' }}
        />
        <motion.div
          animate={{ x: [0, 20, -10, 15, 0], y: [0, -15, 10, -20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
          className="absolute top-[5%] left-[20%] w-[700px] h-[300px] rounded-full blur-[60px] mix-blend-screen pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(201,130,10,0.20) 0%, transparent 100%)' }}
        />
        <motion.div
          animate={{ x: [0, -10, 15, -20, 0], y: [0, 15, -10, 20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-[-10%] left-[10%] w-[600px] h-[400px] rounded-full blur-[65px] mix-blend-screen pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(255,154,60,0.18) 0%, transparent 100%)' }}
        />

        <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_80%_80%_at_50%_50%,transparent_30%,rgba(13,6,0,0.35)_65%,rgba(13,6,0,0.75)_100%)] pointer-events-none" />
        <div className="absolute inset-0 z-[1] bg-[rgba(13,6,0,0.20)] pointer-events-none" />
        <IncenseParticles />

        {/* Content */}
        <div className="relative z-10 pt-[140px] flex flex-col items-center gap-5 px-4">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.7 }}
          >
            <span className="section-badge">🪔 Pooja Items · Rice · Pulses · Home Essentials</span>
          </motion.div>

          {/* Business Name — clearly visible in dark mode too */}
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="text-center"
          >
            <h1
              className="font-heading font-bold leading-tight name-shimmer"
              style={{ fontSize: 'clamp(1.8rem, 5vw, 3.6rem)', letterSpacing: '0.04em' }}
            >
              NITTALA SATYANARAYANA
            </h1>
            <h2
              className="font-heading font-semibold leading-tight mt-1 name-shimmer"
              style={{ fontSize: 'clamp(1.3rem, 3.5vw, 2.5rem)', letterSpacing: '0.08em' }}
            >
              &amp; SON
            </h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="font-body mt-2 text-[0.82rem] tracking-widest"
              style={{ color: 'rgba(245,215,142,0.50)' }}
            >
              శ్రీ సత్యనారాయణ స్టోర్స్ — Departmental Store, Andhra Pradesh
            </motion.p>
          </motion.div>

          {/* Family Scene */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="w-full max-w-[760px] mx-auto px-2"
          >
            <FamilyShoppingScene />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="font-body font-light text-center max-w-[540px] leading-[1.75]"
            style={{ color: 'rgba(245,215,142,0.65)', fontSize: 'clamp(0.92rem, 2vw, 1.05rem)' }}
          >
            Your blessed all-in-one home store. Wholesale &amp; retail, serving our community with devotion.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.7 }}
            className="flex gap-4 justify-center flex-wrap"
          >
            <Link
              to="/shop"
              className="temple-glass-strong rounded-full px-8 py-3.5 font-body font-semibold text-[#F5D78E] flex items-center gap-2 hover:bg-[rgba(201,130,10,0.15)] transition-colors"
            >
              Browse Products <ArrowRight size={18} />
            </Link>
            <button
              onClick={() => window.open('https://wa.me/919999999999?text=Hello%2C%20I%20would%20like%20to%20place%20an%20order%20from%20Nittala%20Satyanarayana%20%26%20Son', '_blank')}
              className="border border-[rgba(201,130,10,0.3)] rounded-full px-7 py-3.5 font-body font-light text-[rgba(245,215,142,0.80)] flex items-center gap-2 hover:bg-[rgba(201,130,10,0.1)] transition-colors"
            >
              <MessageCircle size={18} />
              Order on WhatsApp
            </button>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[200px] z-[5] bg-[linear-gradient(to_bottom,transparent,rgba(13,6,0,0.5)_45%,rgba(13,6,0,0.9)_80%,#0D0600_100%)] pointer-events-none" />
      </motion.div>
    </div>
  );
}
