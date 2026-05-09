import { motion, type Variants } from 'framer-motion';
import { ShieldCheck, Tag, MessageCircle, Star } from 'lucide-react';

const features = [
  { num: "01", icon: ShieldCheck, title: "100% Quality Assured", desc: "Every product — from the purest agarbatti to the finest rice — is handpicked and quality-checked before it reaches you." },
  { num: "02", icon: Tag, title: "Best Local Prices", desc: "Retail or wholesale, we offer the most competitive prices in the locality. Buy more, save more." },
  { num: "03", icon: MessageCircle, title: "Easy WhatsApp Ordering", desc: "Just message us your list. We confirm in 30 minutes and have it ready for pickup or local delivery." },
  { num: "04", icon: Star, title: "Devotional Specialists", desc: "From Diwali to daily puja, we stock every item you need for every occasion, festival, and ritual." }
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

export default function FeaturesSection() {

  return (
    <section className="bg-[#0D0600] px-6 py-[7rem] text-center">
      <div className="mb-12">
        <span className="section-badge">Why Choose Us</span>
        <h2 className="font-heading text-[#F5D78E] text-[clamp(2rem,4vw,3rem)] mt-2 leading-[1.2]">
          Quality assured,<br />prices you'll love.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-[720px] mx-auto mt-12">
        {features.map((feature, i) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              whileHover={{ y: -6 }}
              className="bg-[linear-gradient(145deg,rgba(232,100,10,0.06),rgba(201,130,10,0.02))] backdrop-blur-[40px] border border-[rgba(245,215,142,0.10)] rounded-[1.25rem] p-[1.75rem] relative overflow-hidden text-left shadow-[inset_0_1px_0_rgba(245,215,142,0.08),0_20px_60px_rgba(0,0,0,0.5)]"
            >
              {/* Top Shimmer */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-[linear-gradient(90deg,transparent,rgba(245,215,142,0.18),transparent)]" />
              
              {/* Number Badge */}
              <div className="absolute top-5 right-5 font-body font-light text-[rgba(245,215,142,0.20)] text-[2rem]">
                {feature.num}
              </div>

              {/* Icon Box */}
              <div className="w-[44px] h-[44px] rounded-[0.75rem] bg-[linear-gradient(135deg,rgba(232,100,10,0.20),rgba(201,130,10,0.08))] flex items-center justify-center mb-4 relative z-10">
                <Icon color="#C9820A" size={20} />
              </div>

              <h3 className="font-body font-medium text-[0.95rem] text-[#F5D78E] mb-2 relative z-10">
                {feature.title}
              </h3>
              <p className="font-body font-light text-[0.85rem] text-[rgba(245,215,142,0.45)] leading-[1.6] relative z-10">
                {feature.desc}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
