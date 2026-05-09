import { useState } from 'react';
import { motion } from 'framer-motion';
import Footer from '../components/Footer';

const products = [
  { id:1, name:"Agarbatti Pack (100 sticks)", category:"pooja", emoji:"🕯️", weight:"100 sticks", price:"₹45", wholesale:"₹38", badge:"Wholesale" },
  { id:2, name:"Sona Masoori Rice 5kg", category:"rice", emoji:"🌾", weight:"5 kg bag", price:"₹280", wholesale:"₹240", badge:"Popular" },
  { id:3, name:"Toor Dal", category:"pulses", emoji:"🫘", weight:"1 kg", price:"₹120", wholesale:"₹105", badge:"Wholesale" },
  { id:4, name:"Clay Diya Set", category:"pooja", emoji:"🪔", weight:"Set of 12", price:"₹60", wholesale:"₹50", badge:"Festive" },
  { id:5, name:"Kumkum", category:"pooja", emoji:"🔴", weight:"50 g", price:"₹25", wholesale:"₹20", badge:"Daily Use" },
  { id:6, name:"Coconut Oil", category:"oils", emoji:"🥥", weight:"1 L", price:"₹180", wholesale:"₹155", badge:"Premium" },
  { id:7, name:"Moong Dal", category:"pulses", emoji:"🫘", weight:"500 g", price:"₹65", wholesale:"₹55", badge:"Wholesale" },
  { id:8, name:"Camphor Tablets", category:"pooja", emoji:"⬜", weight:"100 g", price:"₹40", wholesale:"₹32", badge:"Pooja" },
  { id:9, name:"Basmati Rice", category:"rice", emoji:"🍚", weight:"1 kg", price:"₹85", wholesale:"₹72", badge:"Premium" },
  { id:10, name:"Chana Dal", category:"pulses", emoji:"🟡", weight:"1 kg", price:"₹95", wholesale:"₹82", badge:"Wholesale" },
  { id:11, name:"Puja Thali Set", category:"pooja", emoji:"🛕", weight:"Complete set", price:"₹150", wholesale:"₹125", badge:"Festive" },
  { id:12, name:"Sesame Oil", category:"oils", emoji:"🫙", weight:"500 ml", price:"₹110", wholesale:"₹95", badge:"Premium" },
];

const filters = [
  { id: 'all', label: 'All' },
  { id: 'pooja', label: '🪔 Pooja' },
  { id: 'rice', label: '🌾 Rice' },
  { id: 'pulses', label: '🫘 Pulses' },
  { id: 'household', label: '🧴 Household' },
  { id: 'oils', label: '🫙 Oils' }
];

export default function ShopPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProducts = activeFilter === 'all' 
    ? products 
    : products.filter(p => p.category === activeFilter);

  return (
    <div className="min-h-screen bg-[#0D0600] pt-[120px] flex flex-col">
      <div className="flex-1">
        {/* Page Hero */}
        <div className="text-center pb-12 px-4">
          <h1 className="font-heading text-[#F5D78E] text-[clamp(2.5rem,5vw,4rem)]">Our Products</h1>
          <p className="font-body font-light text-[rgba(245,215,142,0.55)] mt-2">
            Retail & wholesale pricing displayed. All products quality-checked.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-2 justify-center mb-8 px-4 max-w-[800px] mx-auto">
          {filters.map(f => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`px-4 py-1.5 rounded-full font-body text-sm transition-colors ${
                activeFilter === f.id
                  ? 'bg-[#E8640A] text-white border-transparent'
                  : 'temple-glass text-[rgba(245,215,142,0.8)] border border-[rgba(245,215,142,0.2)] hover:border-[rgba(245,215,142,0.4)]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4 max-w-[1100px] mx-auto px-4 pb-20">
          {filteredProducts.map(product => (
            <motion.div
              key={product.id}
              whileHover={{ y: -4 }}
              className="temple-glass rounded-[1.25rem] overflow-hidden border border-[rgba(245,215,142,0.12)] relative"
            >
              <div className="absolute top-2 right-2 font-body font-medium text-[0.65rem] px-2 py-0.5 rounded-full bg-[rgba(37,211,102,0.2)] text-[#90EE90] border border-[rgba(37,211,102,0.3)] z-10">
                {product.badge}
              </div>
              
              <div className="h-[100px] bg-gradient-to-br from-[rgba(232,100,10,0.15)] to-[rgba(201,130,10,0.08)] flex items-center justify-center">
                <span className="text-[3rem]">{product.emoji}</span>
              </div>
              
              <div className="p-4">
                <h3 className="font-body font-medium text-[#F5D78E] text-[0.88rem] mb-1">{product.name}</h3>
                <p className="font-body font-light text-[rgba(245,215,142,0.50)] text-[0.72rem]">{product.weight}</p>
                
                <div className="flex justify-between items-center mt-3">
                  <span className="font-heading text-[#E8640A] text-[1.1rem]">{product.price}</span>
                  <span className="font-body font-light text-[0.75rem] text-[#90EE90]">Wholesale: {product.wholesale}</span>
                </div>
                
                <button
                  onClick={() => window.open(`https://wa.me/919999999999?text=Hello%2C%20I%20want%20to%20enquire%20about%20${encodeURIComponent(product.name)}`, '_blank')}
                  className="w-full mt-3 temple-glass border border-[rgba(232,100,10,0.3)] rounded-full py-1.5 text-[0.75rem] font-body font-medium text-[#F5D78E] hover:bg-[rgba(232,100,10,0.15)] transition-colors"
                >
                  Enquire on WhatsApp
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
