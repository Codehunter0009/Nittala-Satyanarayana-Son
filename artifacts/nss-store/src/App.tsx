import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ThemeProvider } from '@/context/ThemeContext'
import Navbar from '@/components/Navbar'
import PageLoader from '@/components/PageLoader'
import FloatingWhatsApp from '@/components/FloatingWhatsApp'
import HomePage from '@/pages/HomePage'
import ShopPage from '@/pages/ShopPage'
import WholesalePage from '@/pages/WholesalePage'
import OrderPage from '@/pages/OrderPage'
import AboutPage from '@/pages/AboutPage'
import ContactPage from '@/pages/ContactPage'

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.4 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/wholesale" element={<WholesalePage />} />
          <Route path="/order" element={<OrderPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  const base = import.meta.env.BASE_URL?.replace(/\/$/, '') || ''
  return (
    <ThemeProvider>
      <BrowserRouter basename={base}>
        <div className="grain-overlay" />
        <PageLoader />
        <Navbar />
        <AnimatedRoutes />
        <FloatingWhatsApp />
      </BrowserRouter>
    </ThemeProvider>
  )
}
