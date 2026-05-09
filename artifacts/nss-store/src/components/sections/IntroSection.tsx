import { motion, type Variants } from 'framer-motion';

const easing = [0.16, 1, 0.3, 1] as [number, number, number, number];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: easing }
  })
};

export default function IntroSection() {

  return (
    <section className="bg-[#0D0600] px-6 pt-[10rem] pb-[14rem] relative overflow-hidden text-center">
      {/* Ambient Orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,rgba(232,100,10,0.08)_0%,transparent_100%)] blur-[100px] pointer-events-none" />

      <div className="max-w-[768px] mx-auto relative z-10">
        <motion.span
          custom={0}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="section-badge"
        >
          Serving Our Community
        </motion.span>

        <motion.h2
          custom={1}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="font-heading text-[#F5D78E] text-[clamp(2.4rem,6vw,4.2rem)] tracking-[-0.02em] leading-[1.1] mt-4"
        >
          Blessed by Devotion,<br />Built on Trust.
        </motion.h2>

        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="font-body font-light text-[rgba(245,215,142,0.65)] text-[1.05rem] leading-[1.8] max-w-[600px] mx-auto mt-8"
        >
          From the finest pooja essentials to quality rice and pulses — every product at Nittala Satyanarayana & Son is chosen with care, priced fairly, and delivered with devotion.
        </motion.p>

        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="flex gap-[clamp(2rem,5vw,3rem)] justify-center flex-wrap mt-[2rem]"
        >
          {[
            { number: "500+", label: "Happy Customers" },
            { number: "200+", label: "Products" },
            { number: "B2B", label: "Wholesale Ready" },
            { number: "Est.", label: "1985" }
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-heading text-[#E8640A] text-[2.2rem] leading-none">{stat.number}</div>
              <div className="font-body font-light text-xs text-[rgba(245,215,142,0.5)] mt-2 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
