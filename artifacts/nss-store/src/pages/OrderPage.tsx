import { useState } from 'react';
import Footer from '../components/Footer';

export default function OrderPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    orderType: 'retail',
    items: '',
    instructions: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `🛒 *Order from ${formData.name}*\nPhone: ${formData.phone}\nAddress: ${formData.address}\nOrder Type: ${formData.orderType}\n\n*Items:*\n${formData.items}\n\n*Instructions:* ${formData.instructions || 'None'}`;
    window.open(`https://wa.me/919999999999?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const inputClass = "w-full bg-[rgba(13,6,0,0.6)] border border-[rgba(245,215,142,0.2)] text-[#F5D78E] rounded-[0.75rem] px-[0.875rem] py-[0.625rem] font-body text-[0.875rem] outline-none focus:border-[#E8640A] transition-colors";

  return (
    <div className="min-h-screen bg-[#0D0600] pt-[120px] flex flex-col">
      <div className="flex-1">
        {/* Page Hero */}
        <div className="text-center mb-12 px-4">
          <h1 className="font-heading text-[#F5D78E] text-[clamp(2.5rem,5vw,4rem)]">🛒 Place Your Order</h1>
          <p className="font-body font-light text-[rgba(245,215,142,0.55)] mt-2">
            Fill the form — we confirm via WhatsApp in 30 minutes
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-center items-center gap-0 mb-12 max-w-[480px] mx-auto px-4">
          <div className="flex flex-col items-center relative">
            <div className="w-9 h-9 rounded-full bg-[#E8640A] text-white font-heading flex items-center justify-center text-sm z-10 relative">1</div>
            <span className="font-body font-light text-xs text-[#F5D78E] mt-2 absolute top-10 whitespace-nowrap">Your Details</span>
          </div>
          <div className="flex-1 h-[1px] bg-[rgba(245,215,142,0.2)] max-w-[80px]" />
          <div className="flex flex-col items-center relative">
            <div className="w-9 h-9 rounded-full temple-glass border border-[rgba(245,215,142,0.2)] text-[#F5D78E] font-heading flex items-center justify-center text-sm z-10 relative">2</div>
            <span className="font-body font-light text-xs text-[rgba(245,215,142,0.5)] mt-2 absolute top-10 whitespace-nowrap">Your Items</span>
          </div>
          <div className="flex-1 h-[1px] bg-[rgba(245,215,142,0.2)] max-w-[80px]" />
          <div className="flex flex-col items-center relative">
            <div className="w-9 h-9 rounded-full temple-glass border border-[rgba(245,215,142,0.2)] text-[#F5D78E] font-heading flex items-center justify-center text-sm z-10 relative">3</div>
            <span className="font-body font-light text-xs text-[rgba(245,215,142,0.5)] mt-2 absolute top-10 whitespace-nowrap">WhatsApp</span>
          </div>
        </div>

        {/* Order Form */}
        <form onSubmit={handleSubmit} className="max-w-[576px] mx-auto px-4 pb-32">
          
          {/* Section 1 */}
          <div className="temple-glass rounded-[1.5rem] p-6 mb-6 border border-[rgba(245,215,142,0.12)]">
            <h2 className="font-heading text-[#F5D78E] text-lg mb-4 flex items-center gap-2">👤 Your Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <input 
                type="text" placeholder="Full Name" required
                className={inputClass}
                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
              />
              <input 
                type="tel" placeholder="Phone / WhatsApp" required
                className={inputClass}
                value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
              />
            </div>
            <div className="mb-4">
              <textarea 
                placeholder="Full Address / Locality" required rows={2}
                className={`${inputClass} resize-none`}
                value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})}
              />
            </div>
            <div>
              <select 
                className={inputClass}
                value={formData.orderType} onChange={e => setFormData({...formData, orderType: e.target.value})}
              >
                <option value="retail" className="bg-[#1A0800]">Retail Order (For Home)</option>
                <option value="wholesale" className="bg-[#1A0800]">Wholesale Order (Bulk/Business)</option>
              </select>
            </div>
          </div>

          {/* Section 2 */}
          <div className="temple-glass rounded-[1.5rem] p-6 mb-8 border border-[rgba(245,215,142,0.12)]">
            <h2 className="font-heading text-[#F5D78E] text-lg mb-4 flex items-center gap-2">📝 Your Items</h2>
            <div className="mb-4">
              <textarea 
                placeholder="Example:&#10;- Sona Masoori Rice 5kg x2&#10;- Toor Dal 2kg&#10;- Agarbatti pack x3&#10;- Camphor 100g" 
                required rows={6}
                className={`${inputClass} resize-none leading-relaxed`}
                value={formData.items} onChange={e => setFormData({...formData, items: e.target.value})}
              />
            </div>
            <div>
              <input 
                type="text" placeholder="Special Instructions (Optional)"
                className={inputClass}
                value={formData.instructions} onChange={e => setFormData({...formData, instructions: e.target.value})}
              />
            </div>
          </div>

          {/* Submit */}
          <button 
            type="submit"
            className="w-full bg-[#E8640A] text-white font-heading text-base rounded-full py-3.5 hover:bg-[#c95305] transition-colors"
          >
            Send Order via WhatsApp 📱
          </button>
          
          <p className="font-body font-light text-xs text-[rgba(245,215,142,0.4)] mt-4 text-center">
            Your order details will be pre-filled in WhatsApp. We'll confirm within 30 minutes during store hours.
          </p>
        </form>
      </div>

      <Footer />
    </div>
  );
}
