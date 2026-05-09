import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#080300] pt-12 pb-8 border-t border-[rgba(245,215,142,0.12)]">
      <div className="max-w-[1100px] mx-auto px-6 grid gap-12 md:grid-cols-3 mb-12">
        <div>
          <h2 className="font-heading font-medium text-[#F5D78E] text-base">🕉 Nittala Satyanarayana & Son</h2>
          <p className="font-body font-light text-xs text-[rgba(245,215,142,0.45)] mt-2">
            Serving our community with devotion · Est. 1985
          </p>
          <div className="mt-6 flex flex-col gap-2">
            <button 
              onClick={() => window.open('https://wa.me/919999999999', '_blank')}
              className="text-left font-body text-[0.85rem] text-[rgba(245,215,142,0.7)] hover:text-[#F5D78E] transition-colors"
            >
              💬 WhatsApp Us
            </button>
            <a 
              href="tel:+919999999999"
              className="font-body text-[0.85rem] text-[rgba(245,215,142,0.7)] hover:text-[#F5D78E] transition-colors"
            >
              📞 +91 99999 99999
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-body font-medium text-xs text-[rgba(245,215,142,0.4)] tracking-[0.12em] uppercase mb-3">Navigation</h3>
          <nav className="flex flex-col gap-2">
            {[
              { to: '/', label: 'Home' },
              { to: '/shop', label: 'Shop' },
              { to: '/wholesale', label: 'Wholesale' },
              { to: '/order', label: 'Order' },
              { to: '/about', label: 'About' },
              { to: '/contact', label: 'Contact' },
            ].map(link => (
              <Link 
                key={link.to} 
                to={link.to}
                className="font-body font-light text-[0.85rem] text-[rgba(245,215,142,0.38)] hover:text-[rgba(245,215,142,0.7)] transition-colors w-fit"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <h3 className="font-body font-medium text-xs text-[rgba(245,215,142,0.4)] tracking-[0.12em] uppercase mb-3">Store Hours</h3>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[0.8rem] font-body text-[rgba(245,215,142,0.6)]">
            <span>Mon–Sat</span>
            <span>8am – 8pm</span>
            <span>Sun</span>
            <span>8am – 6pm</span>
          </div>
          <div className="mt-4">
            <span className="section-badge !text-[0.68rem] !mb-0">🪔 Festival Season? Pre-order now!</span>
          </div>
        </div>
      </div>

      <div className="max-w-[1100px] mx-auto px-6 pt-6 border-t border-[rgba(245,215,142,0.12)] flex justify-between flex-wrap gap-4 text-[0.72rem] text-[rgba(245,215,142,0.30)] font-body">
        <p>© 2024 Nittala Satyanarayana & Son</p>
        <p>Serving our community with devotion 🙏</p>
        <p>Made with ❤️ for our locality</p>
      </div>
    </footer>
  );
}
