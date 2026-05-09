import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppCTA() {
  return (
    <section className="bg-[linear-gradient(135deg,#0D1A0D,#0A2A10,#0D1A0D)] px-6 pt-[7rem] pb-[10rem] relative overflow-hidden">
      {/* Ambient Green Orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[radial-gradient(circle_at_center,rgba(37,211,102,0.12)_0%,transparent_100%)] blur-[80px] pointer-events-none" />

      <div className="max-w-[672px] mx-auto text-center relative z-10">
        <span className="section-badge !border-[rgba(37,211,102,0.3)] !bg-[rgba(37,211,102,0.08)] !text-[#90EE90]">
          Order Now
        </span>
        
        <h2 className="font-heading text-[#E8FFE8] text-[clamp(2.4rem,6vw,4rem)] tracking-[-0.02em] leading-[1.15] mt-4 mb-6">
          Your next order is<br />one message away.
        </h2>

        <p className="font-body font-light text-[rgba(232,255,232,0.65)] text-[1.05rem] leading-[1.8] max-w-[500px] mx-auto mb-10">
          Share your list on WhatsApp — we confirm in 30 minutes during store hours. Wholesale and retail welcome.
        </p>

        <motion.button
          whileHover={{ scale: 1.03, boxShadow: "0 0 50px rgba(37,211,102,0.25)" }}
          onClick={() => window.open('https://wa.me/919999999999?text=Hello%2C%20I%20would%20like%20to%20place%20an%20order%20from%20Nittala%20Satyanarayana%20%26%20Son', '_blank')}
          className="inline-flex items-center justify-center gap-3 bg-[rgba(37,211,102,0.15)] border border-[rgba(37,211,102,0.3)] rounded-full px-[3rem] py-[1rem] font-heading text-[1.1rem] text-[#E8FFE8] backdrop-blur-[20px] shadow-[0_0_30px_rgba(37,211,102,0.15)] cursor-pointer"
        >
          <MessageCircle size={22} />
          Message Us on WhatsApp
        </motion.button>

        <p className="font-body font-light text-[0.8rem] text-[rgba(232,255,232,0.45)] mt-6">
          Mon–Sat 8am–8pm · Sun 8am–6pm · Festival days: Extended hours 🪔
        </p>
      </div>
    </section>
  );
}
