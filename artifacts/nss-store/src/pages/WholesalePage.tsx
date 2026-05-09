import { useState } from 'react';
import Footer from '../components/Footer';

export default function WholesalePage() {
  const [formData, setFormData] = useState({
    businessName: '',
    contactName: '',
    phone: '',
    location: '',
    requirements: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `📦 *Wholesale Enquiry*\n\nBusiness: ${formData.businessName}\nContact: ${formData.contactName}\nPhone: ${formData.phone}\nLocation: ${formData.location}\n\nRequirements:\n${formData.requirements}`;
    window.open(`https://wa.me/919999999999?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#0D0600] pt-[120px] flex flex-col">
      <div className="flex-1">
        {/* Page Hero */}
        <div className="text-center pb-16 px-4">
          <h1 className="font-heading text-[#F5D78E] text-[clamp(2.5rem,5vw,4rem)]">📦 Wholesale Enquiries</h1>
          <p className="font-body font-light text-[rgba(245,215,142,0.55)] mt-2 max-w-[600px] mx-auto">
            Bulk pricing for retailers, temples, and event organizers. Competitive rates on all categories.
          </p>
        </div>

        {/* Why Buy Wholesale */}
        <div className="max-w-[960px] mx-auto px-4 mb-16">
          <div className="text-center mb-8">
            <span className="section-badge">Why Wholesale</span>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
            {[
              { emoji:"💰", title:"Lowest Prices", desc:"Save 10-20% compared to retail prices on bulk orders across all product categories." },
              { emoji:"🚚", title:"Reliable Supply", desc:"Consistent stock availability. Place recurring orders and we'll prioritize your requirements." },
              { emoji:"🤝", title:"Personal Service", desc:"Dedicated WhatsApp support for wholesale customers. Quick responses and flexible ordering." }
            ].map((feature, i) => (
              <div key={i} className="temple-glass rounded-[1.25rem] p-6 border border-[rgba(245,215,142,0.12)]">
                <span className="text-3xl block mb-3">{feature.emoji}</span>
                <h3 className="font-body font-medium text-[#F5D78E] mb-2">{feature.title}</h3>
                <p className="font-body font-light text-[0.85rem] text-[rgba(245,215,142,0.6)] leading-[1.6]">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Minimum Orders */}
        <div className="max-w-[960px] mx-auto px-4 mb-16 text-center">
          <span className="section-badge mb-4">Minimum Orders</span>
          <h2 className="font-heading text-[#F5D78E] text-2xl mb-6">Wholesale Minimums</h2>
          
          <div className="temple-glass rounded-[1.25rem] overflow-hidden max-w-[700px] mx-auto border border-[rgba(245,215,142,0.12)]">
            <div className="grid grid-cols-3 p-4 bg-[rgba(245,215,142,0.05)] border-b border-[rgba(245,215,142,0.1)]">
              <div className="font-body font-medium text-[rgba(245,215,142,0.5)] text-sm text-left">Category</div>
              <div className="font-body font-medium text-[rgba(245,215,142,0.5)] text-sm text-left">Min. Quantity</div>
              <div className="font-body font-medium text-[rgba(245,215,142,0.5)] text-sm text-left">Approx. Value</div>
            </div>
            {[
              ['Rice', 'Min. 25 kg', '₹1,400+'],
              ['Pulses & Dal', 'Min. 10 kg', '₹800+'],
              ['Pooja Items', 'Min. ₹500 order', 'Various'],
              ['Oils & Ghee', 'Min. 6 bottles', '₹660+']
            ].map((row, i) => (
              <div key={i} className={`grid grid-cols-3 p-4 border-t border-[rgba(245,215,142,0.08)] ${i % 2 === 0 ? 'bg-[rgba(245,215,142,0.02)]' : ''}`}>
                <div className="font-body font-light text-[rgba(245,215,142,0.8)] text-sm text-left">{row[0]}</div>
                <div className="font-body font-light text-[rgba(245,215,142,0.8)] text-sm text-left">{row[1]}</div>
                <div className="font-body font-light text-[rgba(245,215,142,0.8)] text-sm text-left">{row[2]}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Enquiry Form */}
        <div className="max-w-[640px] mx-auto px-4 pb-24 text-center">
          <span className="section-badge mb-6">Enquire Now</span>
          
          <form onSubmit={handleSubmit} className="temple-glass rounded-[1.5rem] p-8 text-left border border-[rgba(245,215,142,0.12)]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block font-body text-xs text-[rgba(245,215,142,0.6)] mb-1">Business Name</label>
                <input 
                  type="text" required
                  className="w-full bg-[rgba(13,6,0,0.6)] border border-[rgba(245,215,142,0.2)] text-[#F5D78E] rounded-[0.75rem] px-3.5 py-2.5 font-body outline-none focus:border-[#E8640A] transition-colors"
                  value={formData.businessName} onChange={e => setFormData({...formData, businessName: e.target.value})}
                />
              </div>
              <div>
                <label className="block font-body text-xs text-[rgba(245,215,142,0.6)] mb-1">Contact Name</label>
                <input 
                  type="text" required
                  className="w-full bg-[rgba(13,6,0,0.6)] border border-[rgba(245,215,142,0.2)] text-[#F5D78E] rounded-[0.75rem] px-3.5 py-2.5 font-body outline-none focus:border-[#E8640A] transition-colors"
                  value={formData.contactName} onChange={e => setFormData({...formData, contactName: e.target.value})}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block font-body text-xs text-[rgba(245,215,142,0.6)] mb-1">Phone Number</label>
                <input 
                  type="tel" required
                  className="w-full bg-[rgba(13,6,0,0.6)] border border-[rgba(245,215,142,0.2)] text-[#F5D78E] rounded-[0.75rem] px-3.5 py-2.5 font-body outline-none focus:border-[#E8640A] transition-colors"
                  value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div>
                <label className="block font-body text-xs text-[rgba(245,215,142,0.6)] mb-1">Location / City</label>
                <input 
                  type="text" required
                  className="w-full bg-[rgba(13,6,0,0.6)] border border-[rgba(245,215,142,0.2)] text-[#F5D78E] rounded-[0.75rem] px-3.5 py-2.5 font-body outline-none focus:border-[#E8640A] transition-colors"
                  value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})}
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block font-body text-xs text-[rgba(245,215,142,0.6)] mb-1">Approximate Monthly Quantity / Requirements</label>
              <textarea 
                required rows={4}
                className="w-full bg-[rgba(13,6,0,0.6)] border border-[rgba(245,215,142,0.2)] text-[#F5D78E] rounded-[0.75rem] px-3.5 py-2.5 font-body outline-none focus:border-[#E8640A] transition-colors resize-none"
                placeholder="e.g., Looking for 50kg of Sona Masoori and regular supply of pooja items..."
                value={formData.requirements} onChange={e => setFormData({...formData, requirements: e.target.value})}
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-[#E8640A] text-white font-heading font-semibold rounded-full py-3.5 hover:bg-[#c95305] transition-colors"
            >
              Send Enquiry via WhatsApp
            </button>
          </form>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
