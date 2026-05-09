import { useScroll, useTransform, motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import MandalaCanvas from '../MandalaCanvas';
import IncenseParticles from '../IncenseParticles';
import ParticleTitle from '../ParticleTitle';

export default function HeroSection() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 0.6], [0, 45]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <div className="h-screen bg-[#0D0600] overflow-hidden relative">
      {/* Parallax Content */}
      <motion.div style={{ y, opacity }} className="h-full w-full absolute inset-0">
        <MandalaCanvas />
        
        {/* Ambient Orbs */}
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

        {/* Edge Vignette & Flat Overlay */}
        <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_80%_80%_at_50%_50%,transparent_30%,rgba(13,6,0,0.35)_65%,rgba(13,6,0,0.75)_100%)] pointer-events-none" />
        <div className="absolute inset-0 z-[1] bg-[rgba(13,6,0,0.25)] pointer-events-none" />

        {/* Text Halo */}
        <div className="absolute w-[50%] h-[32%] top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-[2] bg-[radial-gradient(ellipse_50%_32%_at_50%_42%,rgba(0,0,0,0.55)_0%,transparent_75%)] pointer-events-none" />

        <IncenseParticles />
        
        {/* Content */}
        <div className="relative z-10 pt-[160px] flex flex-col items-center gap-6 px-4">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
          >
            <span className="section-badge">🪔 Pooja Items · Rice · Pulses · Home Essentials</span>
          </motion.div>

          <div className="w-full max-w-[860px] mx-auto">
            <ParticleTitle />
          </div>

          <motion.p
            initial={{ filter: 'blur(8px)', opacity: 0 }}
            animate={{ filter: 'blur(0px)', opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="font-body font-light text-[rgba(245,215,142,0.70)] text-[clamp(0.95rem,2vw,1.1rem)] text-center max-w-[560px] leading-[1.7]"
          >
            Your blessed all-in-one home store. Wholesale & retail, serving our community with devotion.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.75, duration: 0.8 }}
            className="font-body font-light text-[rgba(245,215,142,0.45)] text-[0.85rem] text-center"
          >
            శ్రీ సత్యనారాయణ స్టోర్స్
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.9, duration: 0.8 }}
            className="flex gap-4 justify-center flex-wrap"
          >
            <Link
              to="/shop"
              className="temple-glass-strong rounded-full px-8 py-3.5 font-body font-medium text-[#F5D78E] flex items-center gap-2 hover:bg-[rgba(201,130,10,0.15)] transition-colors"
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

        {/* Bottom Fade Gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-[200px] z-[5] bg-[linear-gradient(to_bottom,transparent,rgba(13,6,0,0.5)_45%,rgba(13,6,0,0.9)_80%,#0D0600_100%)] pointer-events-none" />
      </motion.div>
    </div>
  );
}
