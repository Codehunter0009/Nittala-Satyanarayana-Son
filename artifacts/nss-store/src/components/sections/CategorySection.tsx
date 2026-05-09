import { motion, type Variants } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const categories = [
  { emoji: "🪔", name: "Pooja Items", sub: "Agarbatti, Diyas & more" },
  { emoji: "🌾", name: "Rice & Grains", sub: "Sona Masoori & more" },
  { emoji: "🫘", name: "Pulses & Dal", sub: "Toor, Moong & more" },
  { emoji: "🧴", name: "Household", sub: "Cleaning & essentials" },
  { emoji: "🫙", name: "Oils & Ghee", sub: "Coconut, sesame & more" },
  { emoji: "🌺", name: "Flowers & Garlands", sub: "Puja decorations" }
];

const easing = [0.16, 1, 0.3, 1] as [number, number, number, number];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: easing }
  })
};

export default function CategorySection() {
  const navigate = useNavigate();

  return (
    <section className="bg-[#0D0600] px-6 py-[7rem] text-center">
      <div className="mb-12">
        <span className="section-badge">Browse by Category</span>
        <h2 className="font-heading text-[#F5D78E] text-[clamp(2rem,4vw,3rem)] mt-2">
          Everything Your Home Needs
        </h2>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-4 max-w-[896px] mx-auto">
        {categories.map((cat, i) => (
          <motion.div
            key={i}
            custom={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            whileHover={{ y: -6, scale: 1.02 }}
            onClick={() => navigate('/shop')}
            className="temple-glass rounded-[1.25rem] p-6 text-center border border-[rgba(245,215,142,0.12)] cursor-pointer relative group"
          >
            {/* Top Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-[3px] rounded-t-[1.25rem] bg-gradient-to-r from-[#E8640A] to-[#C9820A]" />
            
            {/* Hover Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(232,100,10,0.08),transparent_70%)] rounded-[1.25rem] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

            <span className="text-[2.8rem] mb-3 block relative z-10">{cat.emoji}</span>
            <h3 className="font-heading font-semibold text-[#F5D78E] text-[0.88rem] mb-1 relative z-10">{cat.name}</h3>
            <p className="font-body font-light text-[rgba(245,215,142,0.5)] text-[0.72rem] relative z-10">{cat.sub}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
