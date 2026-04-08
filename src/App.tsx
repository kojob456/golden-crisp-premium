import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MessageCircle, 
  Plus, 
  Minus, 
  ChevronDown, 
  ShoppingBag, 
  Info,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

// Types
type ProductId = 'tofu' | 'taro' | 'corn';
type SetType = 'small' | 'large';

interface Product {
  id: ProductId;
  name: string;
  nameTh: string;
  description: string;
  image: string;
}

const PRODUCTS: Product[] = [
  {
    id: 'tofu',
    name: 'Fried Tofu',
    nameTh: 'เต้าหู้ทอดกรอบ',
    description: 'เต้าหู้ถั่วเหลืองคัดพิเศษ ทอดจนเหลืองทอง กรอบนอกนุ่มใน ไร้สารกันบูด',
    image: 'https://www.horapa.com/images/picture/deepfrytofu.jpg'
  },
  {
    id: 'taro',
    name: 'Fried Taro',
    nameTh: 'เผือกทอดกรอบ',
    description: 'เผือกหอมคัดเกรด หั่นเส้นพอดีคำ ทอดด้วยเทคนิคพิเศษให้ความกรอบที่ยาวนาน',
    image: 'https://s359.kapook.com/pagebuilder/24a81241-eef4-42c4-b348-a3b130d5d93a.jpg'
  },
  {
    id: 'corn',
    name: 'Fried Corn',
    nameTh: 'ข้าวโพดทอดทองคำ',
    description: 'ข้าวโพดหวานเมล็ดเต่ง ผสมแป้งสูตรลับเฉพาะของร้าน ให้สัมผัสที่กรุบกรอบและหวานธรรมชาติ',
    image: 'https://images.aws.nestle.recipes/original/99bb2bb8e320eaa524c59874c1a69738_08._%E0%B8%82%E0%B9%89%E0%B8%B2%E0%B8%A7%E0%B9%82%E0%B8%9E%E0%B8%94%E0%B8%97%E0%B8%AD%E0%B8%94.jpg'
  }
];

const SETS: Record<SetType, { name: string; nameTh: string; price: number; pieces: number }> = {
  small: { name: 'Small Set', nameTh: 'ชุดเล็ก', price: 40, pieces: 6 },
  large: { name: 'Large Set', nameTh: 'ชุดใหญ่', price: 100, pieces: 12 }
};

const DELIVERY_FEE = 60;
const PHONE_NUMBER = '080-234-9617';

export default function App() {
  const [selectedSet, setSelectedSet] = useState<SetType | null>(null);
  const [counts, setCounts] = useState<Record<ProductId, number>>({
    tofu: 0,
    taro: 0,
    corn: 0
  });

  const totalPieces = useMemo(() => 
    Object.values(counts).reduce((sum: number, count: number) => sum + count, 0)
  , [counts]);

  const remainingPieces = useMemo(() => {
    if (!selectedSet) return 0;
    return SETS[selectedSet].pieces - totalPieces;
  }, [selectedSet, totalPieces]);

  const isSetComplete = selectedSet && totalPieces === SETS[selectedSet].pieces;

  const updateCount = (id: ProductId, delta: number) => {
    if (!selectedSet) return;
    
    const currentCount = counts[id];
    const newCount = Math.max(0, currentCount + delta);
    
    // Check if adding more would exceed set limit
    if (delta > 0 && totalPieces >= SETS[selectedSet].pieces) return;

    setCounts(prev => ({ ...prev, [id]: newCount }));
  };

  const handleSetChange = (set: SetType) => {
    setSelectedSet(set);
    setCounts({ tofu: 0, taro: 0, corn: 0 }); // Reset counts when changing set
  };

  const generateLineMessage = () => {
    if (!selectedSet) return '';
    const setInfo = SETS[selectedSet];
    const items = Object.entries(counts)
      .filter(([_, count]) => (count as number) > 0)
      .map(([id, count]) => {
        const p = PRODUCTS.find(prod => prod.id === id);
        return `- ${p?.nameTh}: ${count} ชิ้น`;
      })
      .join('\n');
    
    const text = `สั่งซื้อของทอดพรีเมียม\n\n${setInfo.nameTh} (${setInfo.price} บาท)\n${items}\n\nค่าส่ง: ${DELIVERY_FEE} บาท\nยอดรวมสุทธิ: ${setInfo.price + DELIVERY_FEE} บาท`;
    return encodeURIComponent(text);
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-accent selection:text-black">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.6 }}
          transition={{ duration: 2 }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.pexels.com/photos/417125/pexels-photo-417125.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black" />
        </motion.div>

        <div className="relative z-10 text-center px-4 max-w-4xl">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            <span className="text-accent tracking-[0.3em] text-xs font-semibold uppercase mb-4 block">
              The Art of Frying
            </span>
            <h1 className="font-serif text-6xl md:text-8xl font-light tracking-tight mb-6">
              Burakorn  <span className="italic">Tofu</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed mb-10">
              ของทอดที่เป็นของกินเจ ไร้ปราศจากสารกันบูด และใช้วัตถุดิบคุณภาพสูง เพื่อความอร่อยที่คุณคู่ควร
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-10 py-4 border border-accent text-accent hover:bg-accent hover:text-black transition-all duration-500 rounded-full text-sm tracking-widest uppercase font-medium"
            >
              Order Now
            </motion.button>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500"
        >
          <ChevronDown size={24} />
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-24 px-4 bg-black">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-2xl luxury-border">
              <img 
                src="https://i.ytimg.com/vi/spIbVak5AN8/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGHIgTyguMA8=&rs=AOn4CLDOdeFlnlHBVN3wEXGff_oGnkBUGg" 
                alt="Craftsmanship" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-accent text-black p-8 rounded-2xl hidden md:block luxury-shadow">
              <p className="font-serif text-2xl italic">""</p>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl mb-8">ตำนานความอร่อย 30 ปี จากครอบครัว</h2>
            <div className="space-y-6 text-gray-400 font-light leading-relaxed">
              <p>
               กว่า 3 ทศวรรษที่ "ของทอด" ไม่ใช่แค่อาชีพ แต่คือความใส่ใจที่ถูกส่งต่อจากรุ่นสู่รุ่น จุดเริ่มต้นเล็กๆ จากรสมือของคุณพ่อคุณแม่ ที่พิถีพิถันในทุกขั้นตอน จนได้เต้าหู้ เผือก และข้าวโพดที่กรอบนอกนุ่มในอย่างสมบูรณ์แบบ
              </p>
              <p>
                แต่สิ่งที่ทำให้ลูกค้าผูกพันและกลับมาหาเราเสมอมา คือ "น้ำจิ้มสูตรลับเฉพาะ" ที่เคี่ยวอย่างตั้งใจ รสชาติเข้มข้นกลมกล่อมลงตัว นี่คือหัวใจสำคัญที่ยกระดับของทอดสูตรดั้งเดิม ให้กลายเป็นความอร่อยที่ใครได้ลิ้มลองก็ยากจะลืมเลือน
              </p>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-accent font-serif text-3xl mb-2">100%</div>
                <div className="text-[10px] uppercase tracking-widest text-gray-500">Natural</div>
              </div>
              <div className="text-center">
                <div className="text-accent font-serif text-3xl mb-2">Fresh</div>
                <div className="text-[10px] uppercase tracking-widest text-gray-500">Daily Made</div>
              </div>
              <div className="text-center">
                <div className="text-accent font-serif text-3xl mb-2">Good</div>
                <div className="text-[10px] uppercase tracking-widest text-gray-500">Ingredients</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Menu & Order Section */}
      <section id="order" className="py-24 px-4 bg-[#050505]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-serif text-5xl mb-4">Our Menu</h2>
            <p className="text-gray-500 font-light">เลือกความอร่อยที่คุณต้องการ</p>
          </div>

          {/* Product Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-24">
            {PRODUCTS.map((product) => (
              <motion.div 
                key={product.id}
                whileHover={{ y: -10 }}
                className="group luxury-border bg-black/40 rounded-3xl overflow-hidden transition-all duration-500"
              >
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8">
                  <h3 className="font-serif text-2xl mb-2">{product.nameTh}</h3>
                  <p className="text-accent text-xs tracking-widest uppercase mb-4">{product.name}</p>
                  <p className="text-gray-500 text-sm font-light leading-relaxed">
                    {product.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Ordering System */}
          <div className="max-w-4xl mx-auto luxury-border rounded-[2rem] p-8 md:p-12 bg-black luxury-shadow">
            <div className="flex items-center gap-3 mb-10">
              <ShoppingBag className="text-accent" size={24} />
              <h3 className="text-2xl font-serif">ระบบสั่งซื้อออนไลน์</h3>
            </div>

            {/* Step 1: Select Set */}
            <div className="mb-12">
              <label className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-6 block">
                Step 1: เลือกขนาดชุด
              </label>
              <div className="grid grid-cols-2 gap-4">
                {(Object.entries(SETS) as [SetType, typeof SETS.small][]).map(([key, set]) => (
                  <button
                    key={key}
                    onClick={() => handleSetChange(key)}
                    className={`p-6 rounded-2xl border transition-all duration-500 text-left relative overflow-hidden group ${
                      selectedSet === key 
                        ? 'border-accent bg-accent/5' 
                        : 'border-white/10 hover:border-white/30 bg-white/5'
                    }`}
                  >
                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-serif text-xl">{set.nameTh}</span>
                        {selectedSet === key && <CheckCircle2 size={18} className="text-accent" />}
                      </div>
                      <div className="text-accent font-medium mb-1">{set.price} THB</div>
                      <div className="text-gray-500 text-xs">{set.pieces} ชิ้น</div>
                    </div>
                    {selectedSet === key && (
                      <motion.div 
                        layoutId="activeSet"
                        className="absolute inset-0 bg-accent/5 z-0"
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Mix & Match */}
            <AnimatePresence>
              {selectedSet && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <label className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-6 block">
                    Step 2: คละชนิดของทอด ({remainingPieces > 0 ? `เหลืออีก ${remainingPieces} ชิ้น` : 'ครบจำนวนแล้ว'})
                  </label>
                  
                  <div className="space-y-4 mb-12">
                    {PRODUCTS.map((product) => (
                      <div 
                        key={product.id}
                        className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                            <img src={product.image} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </div>
                          <div>
                            <div className="text-sm font-medium">{product.nameTh}</div>
                            <div className="text-[10px] text-gray-500 uppercase tracking-wider">{product.name}</div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-4">
                          <button 
                            onClick={() => updateCount(product.id, -1)}
                            disabled={counts[product.id] === 0}
                            className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 disabled:opacity-20 transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-6 text-center font-serif text-lg">{counts[product.id]}</span>
                          <button 
                            onClick={() => updateCount(product.id, 1)}
                            disabled={totalPieces >= SETS[selectedSet].pieces}
                            className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 disabled:opacity-20 transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Summary & Checkout */}
                  <div className="border-t border-white/10 pt-8">
                    <div className="flex justify-between mb-2 text-gray-400 text-sm">
                      <span>ค่าอาหาร ({SETS[selectedSet].nameTh})</span>
                      <span>{SETS[selectedSet].price} THB</span>
                    </div>
                    <div className="flex justify-between mb-6 text-gray-400 text-sm">
                      <span>ค่าจัดส่ง (Fixed Rate)</span>
                      <span>{DELIVERY_FEE} THB</span>
                    </div>
                    <div className="flex justify-between items-end mb-10">
                      <span className="text-lg font-serif">ยอดชำระสุทธิ</span>
                      <span className="text-3xl font-serif text-accent">
                        {SETS[selectedSet].price + DELIVERY_FEE} THB
                      </span>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <a
                        href={isSetComplete ? `https://line.me/R/oaMessage/@yourstore/?${generateLineMessage()}` : '#'}
                        onClick={(e) => !isSetComplete && e.preventDefault()}
                        className={`flex items-center justify-center gap-3 py-4 rounded-full transition-all duration-500 font-medium tracking-wider uppercase text-xs ${
                          isSetComplete 
                            ? 'bg-[#06C755] text-white hover:shadow-[0_0_20px_rgba(6,199,85,0.4)]' 
                            : 'bg-gray-800 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        <MessageCircle size={18} />
                        Order via LINE
                      </a>
                      <a
                        href={`tel:${PHONE_NUMBER}`}
                        className="flex items-center justify-center gap-3 py-4 rounded-full border border-white/20 hover:bg-white hover:text-black transition-all duration-500 font-medium tracking-wider uppercase text-xs"
                      >
                        <Phone size={18} />
                        Call Now
                      </a>
                    </div>
                    
                    {!isSetComplete && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-6 flex items-center justify-center gap-2 text-accent text-[10px] uppercase tracking-widest"
                      >
                        <Info size={12} />
                        กรุณาเลือกจำนวนชิ้นให้ครบ {SETS[selectedSet].pieces} ชิ้น เพื่อทำการสั่งซื้อ
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-white/5 text-center">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-2xl mb-4 italic">Golden Crisp</h2>
          <p className="text-gray-600 text-xs tracking-[0.3em] uppercase mb-8">Premium Fried Delicacies</p>
          <div className="flex justify-center gap-8 text-gray-500 mb-8">
            <a href="#" className="hover:text-accent transition-colors">Instagram</a>
            <a href="#" className="hover:text-accent transition-colors">Facebook</a>
            <a href="#" className="hover:text-accent transition-colors">TikTok</a>
          </div>
          <p className="text-gray-700 text-[10px] uppercase tracking-widest">
            &copy; 2026 Golden Crisp Premium. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
