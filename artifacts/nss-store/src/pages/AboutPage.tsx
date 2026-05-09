import MandalaCanvas from '../components/MandalaCanvas';
import Footer from '../components/Footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0D0600] pt-[120px] flex flex-col relative">
      <div className="absolute inset-0 opacity-25 z-0">
        <MandalaCanvas />
      </div>

      <div className="flex-1 relative z-10">
        {/* Page Hero */}
        <div className="text-center mb-16 px-4">
          <h1 className="font-heading text-[#F5D78E] text-[clamp(2.5rem,5vw,4rem)]">Our Story</h1>
          <p className="font-body font-light text-[rgba(245,215,142,0.65)] mt-2">
            Serving our community with devotion since 1985
          </p>
        </div>

        {/* Our Story Grid */}
        <div className="max-w-[960px] mx-auto px-4 grid md:grid-cols-2 gap-8 mb-16">
          <div className="temple-glass rounded-[1.5rem] p-8 text-center border border-[rgba(245,215,142,0.12)]">
            <div className="text-[4rem] mb-4">🛕</div>
            <h2 className="font-heading text-[#F5D78E] text-[1.2rem]">Nittala Satyanarayana & Son</h2>
            <div className="font-body font-light text-[rgba(245,215,142,0.5)] text-sm mt-1">Est. 1985</div>
            <div className="font-body italic text-[rgba(245,215,142,0.6)] text-[0.9rem] mt-3">"Where every purchase is a blessing"</div>
            
            <div className="h-[1px] w-full bg-[rgba(245,215,142,0.12)] my-6" />
            
            <div className="grid grid-cols-2 gap-4 font-body font-light text-[rgba(245,215,142,0.7)] text-sm">
              <div>500+ Customers</div>
              <div>200+ Products</div>
              <div>35+ Years</div>
              <div>B2B & B2C</div>
            </div>
          </div>

          <div className="temple-glass rounded-[1.5rem] p-8 border border-[rgba(245,215,142,0.12)]">
            <span className="section-badge mb-4">About Us</span>
            <h3 className="font-heading text-[#F5D78E] text-[1.3rem] mb-4">A family store built on trust</h3>
            
            <div className="space-y-4 font-body font-light text-[rgba(245,215,142,0.65)] leading-[1.8]">
              <p>Nittala Satyanarayana & Son has been a cornerstone of our local community in Andhra Pradesh for decades. Founded on the principles of quality, trust, and devotion, we've grown from a small neighborhood shop to a trusted name for both retail and wholesale customers.</p>
              <p>We specialize in everything your home needs — from the purest agarbatti for your morning puja to the finest Sona Masoori rice for your family's meals. Every product we stock is personally selected with care.</p>
              <p>Today, we serve hundreds of families, temples, and local businesses across our region. We believe that commerce done with integrity is itself an act of devotion. 🙏</p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="max-w-[960px] mx-auto px-4 mb-16 text-center">
          <span className="section-badge mb-4">Our Values</span>
          <h2 className="font-heading text-[#F5D78E] text-[2rem] mb-8">What we stand for</h2>
          
          <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4 text-left">
            {[
              { emoji:"✨", value:"Quality", desc:"Every product is handpicked and quality-checked before it reaches you." },
              { emoji:"🙏", value:"Integrity", desc:"Fair prices, honest dealing, and transparent service — always." },
              { emoji:"🏘️", value:"Community", desc:"We're your neighbors. Your success is our success." },
              { emoji:"🪔", value:"Devotion", desc:"We approach every aspect of our business with devotion and care." }
            ].map((v, i) => (
              <div key={i} className="temple-glass rounded-[1.25rem] p-6 border border-[rgba(245,215,142,0.12)]">
                <span className="text-2xl block mb-3">{v.emoji}</span>
                <h4 className="font-body font-medium text-[#F5D78E] mb-2">{v.value}</h4>
                <p className="font-body font-light text-[rgba(245,215,142,0.6)] text-[0.85rem] leading-[1.6]">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="max-w-[960px] mx-auto px-4 pb-24 text-center">
          <span className="section-badge mb-8">What Customers Say</span>
          
          <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4 text-left">
            {[
              { name:"Venkata Rao", location:"Local Retailer", review:"Best quality rice and pulses in the area. Been buying wholesale from them for 10+ years. Always reliable, always fresh.", stars:5 },
              { name:"Lakshmi Devi", location:"Regular Customer", review:"Their pooja items are the finest I've found locally. The diyas and agarbatti quality is exceptional. Shopping here feels like a blessing.", stars:5 },
              { name:"Suresh Babu", location:"Temple Committee", review:"We order all our festival supplies from here. Large orders handled with care and professionalism. Highly recommended for bulk purchases.", stars:5 }
            ].map((t, i) => (
              <div key={i} className="temple-glass rounded-[1.25rem] p-6 border border-[rgba(245,215,142,0.12)]">
                <div className="text-[#C9820A] text-[0.85rem] mb-3">{'⭐'.repeat(t.stars)}</div>
                <p className="font-body font-light italic text-[rgba(245,215,142,0.70)] leading-[1.7] mb-4 text-[0.9rem]">"{t.review}"</p>
                <div className="font-body font-medium text-[#F5D78E] text-[0.88rem]">{t.name}</div>
                <div className="font-body font-light text-[rgba(245,215,142,0.45)] text-[0.75rem]">{t.location}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
