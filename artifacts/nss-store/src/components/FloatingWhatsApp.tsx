import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function FloatingWhatsApp() {
  const handleClick = () => {
    window.open('https://wa.me/919999999999?text=Hello%2C%20I%20would%20like%20to%20place%20an%20order%20from%20Nittala%20Satyanarayana%20%26%20Son', '_blank');
  };

  return (
    <motion.button
      data-testid="floating-whatsapp-btn"
      onClick={handleClick}
      animate={{ scale: [1, 1.08, 1] }}
      transition={{ repeat: Infinity, duration: 3 }}
      className="fixed bottom-6 right-6 z-[200] w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#1EBE5D] transition-colors"
      style={{ boxShadow: '0 4px 20px rgba(37,211,102,0.4)' }}
    >
      <MessageCircle color="white" size={28} />
    </motion.button>
  );
}
