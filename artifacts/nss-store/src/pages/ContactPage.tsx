import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import Footer from '../components/Footer';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#0D0600] pt-[120px] flex flex-col">
      <div className="flex-1">
        {/* Page Hero */}
        <div className="text-center mb-16 px-4">
          <h1 className="font-heading text-[#F5D78E] text-[clamp(2.5rem,5vw,4rem)]">Get in Touch</h1>
          <p className="font-body font-light text-[rgba(245,215,142,0.65)] mt-2">
            We're here to help. Reach out via WhatsApp for the fastest response.
          </p>
        </div>

        {/* 2 Col Layout */}
        <div className="max-w-[960px] mx-auto px-4 grid md:grid-cols-2 gap-8">
          
          {/* Contact Details */}
          <div className="temple-glass rounded-[1.5rem] p-8 border border-[rgba(245,215,142,0.12)]">
            <h3 className="font-heading text-[#F5D78E] text-xl mb-6">Contact Details</h3>
            
            <div className="flex gap-4 mb-6">
              <MapPin color="#E8640A" className="shrink-0" />
              <p className="font-body font-light text-[rgba(245,215,142,0.7)] whitespace-pre-line leading-relaxed">
                Main Market, [Locality], Andhra Pradesh — 530001
                Near [Landmark]
              </p>
            </div>
            
            <div className="flex gap-4 mb-6">
              <Phone color="#E8640A" className="shrink-0" />
              <a href="tel:+919999999999" className="font-body font-light text-[rgba(245,215,142,0.7)] hover:text-[#F5D78E] transition-colors">
                +91 99999 99999
              </a>
            </div>

            <div className="flex gap-4 mb-8">
              <Mail color="#E8640A" className="shrink-0" />
              <a href="mailto:nittala.store@gmail.com" className="font-body font-light text-[rgba(245,215,142,0.7)] hover:text-[#F5D78E] transition-colors">
                nittala.store@gmail.com
              </a>
            </div>

            <div className="pt-6 border-t border-[rgba(245,215,142,0.12)]">
              <button 
                onClick={() => window.open('https://wa.me/919999999999', '_blank')}
                className="flex items-center justify-center gap-2 w-full bg-[rgba(37,211,102,0.15)] border border-[rgba(37,211,102,0.3)] text-[#E8FFE8] rounded-full py-3 font-heading hover:bg-[rgba(37,211,102,0.25)] transition-colors"
              >
                <MessageCircle size={20} /> Chat on WhatsApp
              </button>
              <p className="text-center font-body font-light text-xs text-[rgba(245,215,142,0.4)] mt-3">
                Fastest way to reach us
              </p>
            </div>
          </div>

          {/* Hours */}
          <div className="temple-glass rounded-[1.5rem] p-8 border border-[rgba(245,215,142,0.12)]">
            <h3 className="font-heading text-[#F5D78E] text-xl mb-6">Store Hours</h3>
            
            <div className="grid grid-cols-2 gap-y-3 font-body font-light text-[rgba(245,215,142,0.7)]">
              <div>Monday – Saturday</div>
              <div className="text-right">8:00 AM – 8:00 PM</div>
              
              <div>Sunday</div>
              <div className="text-right">8:00 AM – 6:00 PM</div>
              
              <div className="text-[#E8640A]">Festival Days</div>
              <div className="text-right text-[#E8640A]">Extended Hours</div>
            </div>

            <div className="mt-8 temple-glass border border-[rgba(232,100,10,0.3)] rounded-[1rem] p-5">
              <h4 className="font-heading text-[#F5D78E] mb-2 text-sm">🪔 Planning for a festival?</h4>
              <p className="font-body font-light text-[rgba(245,215,142,0.6)] text-sm leading-relaxed">
                Place your pre-order at least 3 days in advance to ensure availability of all items. Message us on WhatsApp to pre-order.
              </p>
            </div>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="max-w-[960px] mx-auto px-4 mt-12 pb-24">
          <div className="temple-glass rounded-[1.5rem] overflow-hidden border border-[rgba(245,215,142,0.12)] h-[300px] flex flex-col items-center justify-center text-center p-6 relative group">
            <MapPin size={48} color="#E8640A" className="mb-4 opacity-50 group-hover:opacity-100 transition-opacity" />
            <h3 className="font-heading text-[#F5D78E] text-lg mb-2">Find us on Google Maps</h3>
            <p className="font-body font-light text-[rgba(245,215,142,0.6)] mb-4">Main Market, [Locality]</p>
            <p className="font-body font-light text-xs text-[rgba(245,215,142,0.4)] max-w-[300px]">
              Google Maps will be embedded here once the store page is set up
            </p>
          </div>
        </div>

      </div>
      <Footer />
    </div>
  );
}
