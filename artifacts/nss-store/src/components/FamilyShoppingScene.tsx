import { motion } from 'framer-motion';

const shelfRows = [
  ['🍚', '🧅', '🫙', '🧴'],
  ['🥬', '🍅', '🥥', '🫚'],
  ['🧂', '🫘', '🥛', '🍋'],
];

const sparklePositions = [
  { left: '10%', delay: 0 },
  { left: '20%', delay: 0.6 },
  { left: '33%', delay: 1.2 },
  { left: '42%', delay: 0.3 },
  { left: '52%', delay: 0.9 },
];

export default function FamilyShoppingScene() {
  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl border border-orange-100"
      style={{
        height: '230px',
        background: 'linear-gradient(135deg, #FFFBF0 0%, #FFF3E0 50%, #FFF8F0 100%)',
      }}
    >
      {/* Floor */}
      <div
        className="absolute bottom-0 left-0 right-0 h-10 rounded-b-2xl"
        style={{ background: 'linear-gradient(to bottom, #DEB887, #C8956C)' }}
      />
      {/* Floor texture lines */}
      <div className="absolute bottom-6 left-0 right-0 h-px bg-amber-400/30" />
      <div className="absolute bottom-3 left-0 right-0 h-px bg-amber-500/20" />

      {/* Decorative arch / ceiling */}
      <div
        className="absolute top-0 left-0 right-0 h-8"
        style={{ background: 'linear-gradient(to bottom, #FFF3E0, transparent)' }}
      />

      {/* Store sign */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-orange-500 text-white text-[0.65rem] font-bold px-3 py-1 rounded-full shadow-md tracking-widest z-10">
        🪔 NSS STORE 🪔
      </div>

      {/* Shelving unit — right side */}
      <div className="absolute right-3 top-8 w-[210px]" style={{ bottom: '40px' }}>
        <div className="absolute inset-0 bg-amber-50/80 rounded-lg border border-amber-200 shadow-inner" />
        <div className="absolute left-0 right-0 h-1.5 bg-amber-700/60 rounded top-[30%]" />
        <div className="absolute left-0 right-0 h-1.5 bg-amber-700/60 rounded top-[62%]" />
        <div className="absolute left-1.5 top-0 bottom-0 w-1.5 bg-amber-800/40 rounded" />
        <div className="absolute right-1.5 top-0 bottom-0 w-1.5 bg-amber-800/40 rounded" />
        {shelfRows.map((row, ri) => (
          <div
            key={ri}
            className="absolute left-2 right-2 flex justify-around items-end"
            style={{ top: `${ri * 33 + 2}%`, height: '28%' }}
          >
            {row.map((item, ji) => (
              <motion.span
                key={ji}
                className="text-xl leading-none"
                animate={{ y: [0, -3, 0] }}
                transition={{
                  duration: 2.2 + ji * 0.25,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: ji * 0.3 + ri * 0.15,
                }}
              >
                {item}
              </motion.span>
            ))}
          </div>
        ))}
      </div>

      {/* Shopping cart */}
      <motion.div
        className="absolute text-[3.2rem] leading-none"
        style={{ left: '46%', bottom: '10%' }}
        animate={{ x: [0, 4, -4, 0], rotate: [0, 1, -1, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        🛒
      </motion.div>

      {/* Basket with goodies */}
      <motion.div
        className="absolute text-2xl leading-none"
        style={{ left: '36%', bottom: '32%' }}
        animate={{ y: [0, -6, 0], rotate: [0, -8, 8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
      >
        🧺
      </motion.div>

      {/* Dad */}
      <motion.div
        className="absolute text-[3.2rem] leading-none"
        style={{ left: '6%', bottom: '10%' }}
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        👨
      </motion.div>

      {/* Mom */}
      <motion.div
        className="absolute text-[3.2rem] leading-none"
        style={{ left: '17%', bottom: '10%' }}
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.25 }}
      >
        👩
      </motion.div>

      {/* Boy — bouncy and excited */}
      <motion.div
        className="absolute text-[2.6rem] leading-none"
        style={{ left: '29%', bottom: '10%' }}
        animate={{ y: [0, -12, 0], rotate: [0, 6, -6, 0] }}
        transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
      >
        👦
      </motion.div>

      {/* Girl — jumpy and happy */}
      <motion.div
        className="absolute text-[2.4rem] leading-none"
        style={{ left: '38%', bottom: '10%' }}
        animate={{ y: [0, -14, 0], rotate: [0, -8, 8, 0] }}
        transition={{ duration: 0.95, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
      >
        👧
      </motion.div>

      {/* Floating sparkles */}
      {sparklePositions.map(({ left, delay }, i) => (
        <motion.div
          key={i}
          className="absolute text-base pointer-events-none"
          style={{ left, bottom: '42%' }}
          animate={{ y: [0, -25, -50], opacity: [0, 1, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut', delay }}
        >
          ✨
        </motion.div>
      ))}

      {/* Hearts */}
      {[{ left: '12%', delay: 0.8 }, { left: '23%', delay: 1.4 }].map(({ left, delay }, i) => (
        <motion.div
          key={i}
          className="absolute text-sm pointer-events-none"
          style={{ left, bottom: '50%' }}
          animate={{ y: [0, -20, -40], opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeOut', delay }}
        >
          💛
        </motion.div>
      ))}

      {/* Price tag floating */}
      <motion.div
        className="absolute text-sm bg-green-500 text-white px-2 py-0.5 rounded-full font-bold shadow"
        style={{ left: '52%', bottom: '35%' }}
        animate={{ y: [0, -8, 0], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      >
        Best Prices!
      </motion.div>
    </div>
  );
}
