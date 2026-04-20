// ============================================================
// PAPO'S CHUPETES — React App (all components)
// ============================================================

// ── Icons ────────────────────────────────────────────────────
const IcCartIcon = ({ size=24, cls='' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={cls}>
    <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
  </svg>
);
const IcX = ({ size=24, cls='' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className={cls}>
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);
const IcPlus = ({ size=18, cls='' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className={cls}>
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);
const IcMinus = ({ size=18, cls='' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className={cls}>
    <line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);
const IcWA = ({ size=22, cls='' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={cls}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);
const IcPin = ({ size=18, cls='' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={cls}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);
const IcClock = ({ size=18, cls='' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={cls}>
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
);
const IcChevron = ({ size=18, cls='' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={cls}>
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);
const IcStar = ({ size=15, cls='' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={cls}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);
const IcTruck = ({ size=22, cls='' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={cls}>
    <rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
    <circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
  </svg>
);
const IcIG = ({ size=20, cls='' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={cls}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

// ── Wave / Drip Divider ──────────────────────────────────────
const WaveDivider = ({ fill='#ffffff', bg='transparent', flip=false }) => (
  <div style={{ background: bg, lineHeight: 0, transform: flip ? 'scaleY(-1)' : 'none' }}>
    <svg viewBox="0 0 1440 70" preserveAspectRatio="none" style={{ width:'100%', display:'block', height:70 }}>
      <path d="M0,35 C120,70 240,0 360,35 C480,70 600,0 720,35 C840,70 960,0 1080,35 C1200,70 1350,10 1440,35 L1440,70 L0,70 Z" fill={fill}/>
    </svg>
  </div>
);

const DripTop = ({ color='#D81B60' }) => (
  <div style={{ lineHeight:0, pointerEvents:'none' }}>
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" style={{ width:'100%', display:'block', height:90 }}>
      <path fill={color} d="
        M0,0 L1440,0 L1440,18
        Q1415,18 1405,38 Q1395,58 1383,60 Q1371,60 1363,40 Q1355,20 1335,18
        Q1310,18 1300,45 Q1290,72 1277,72 Q1264,72 1256,45 Q1248,18 1228,18
        Q1205,18 1195,42 Q1185,66 1172,68 Q1159,68 1152,44 Q1145,20 1126,18
        Q1100,18 1090,48 Q1080,75 1067,75 Q1054,75 1047,48 Q1040,21 1020,18
        Q995,18 985,43 Q975,65 963,67 Q951,67 944,43 Q937,19 916,18
        Q890,18 880,48 Q870,75 857,75 Q844,75 837,48 Q830,21 810,18
        Q785,18 775,44 Q765,66 753,67 Q741,67 734,44 Q727,21 706,18
        Q680,18 670,47 Q660,73 648,73 Q636,73 629,47 Q622,21 602,18
        Q576,18 566,42 Q556,65 544,67 Q532,67 525,43 Q518,19 497,18
        Q472,18 462,48 Q452,75 440,75 Q428,75 421,48 Q414,21 393,18
        Q368,18 358,44 Q348,66 336,68 Q324,68 317,44 Q310,20 289,18
        Q264,18 254,47 Q244,73 232,73 Q220,73 213,47 Q206,21 185,18
        Q160,18 150,43 Q140,65 128,67 Q116,67 109,43 Q102,19 81,18
        Q56,18 46,48 Q36,75 24,75 Q12,75 5,48 Q-2,21 0,18 Z
      "/>
    </svg>
  </div>
);

// ── Promo Banner ─────────────────────────────────────────────
const PromoBanner = ({ location }) => {
  const [idx, setIdx] = React.useState(0);
  const [visible, setVisible] = React.useState(true);
  const promos = location === 'chiclayo'
    ? ['🎉 ¡Pide 6 chupetes y el 7mo es GRATIS!', '🚚 Delivery disponible todos los días', '🎂 Pedidos especiales para eventos y fiestas']
    : ['🎉 Buy 6 get the 7th FREE!', '🚚 Delivery from Kendall to Fort Lauderdale', '🎂 Event catering available — ask us!'];
  React.useEffect(() => {
    const t = setInterval(() => setIdx(i => (i+1) % promos.length), 3200);
    return () => clearInterval(t);
  }, [promos.length]);
  if (!visible) return null;
  return (
    <div className="relative flex items-center justify-center py-2 px-8 text-sm font-bold text-white" style={{background:'#D81B60'}}>
      <span className="text-center">{promos[idx]}</span>
      <button onClick={() => setVisible(false)} className="absolute right-3 opacity-70 hover:opacity-100 transition-opacity">
        <IcX size={14}/>
      </button>
    </div>
  );
};

// ── Header ───────────────────────────────────────────────────
const Header = ({ location, setLocation, cartCount, onCartOpen }) => (
  <header className="sticky top-0 z-40 bg-white shadow-md">
    <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
      {/* Logo */}
      <div className="flex items-center gap-3 shrink-0">
        <img src="uploads/Gemini_Generated_Image_1dojp11dojp11doj.png" alt="Papo's Chupetes" className="h-11 w-11 rounded-full object-cover ring-2" style={{ringColor:'#FFC107'}}/>
        <div className="hidden sm:block leading-tight">
          <div className="font-display text-lg" style={{color:'#D81B60'}}>Papo's Chupetes</div>
          <div className="text-xs text-gray-400 font-semibold tracking-wider">PASCUAL SACO</div>
        </div>
      </div>
      {/* Location toggle */}
      <div className="flex items-center bg-gray-100 rounded-full p-1 gap-0.5">
        {['chiclayo','miami'].map(l => (
          <button key={l} onClick={() => setLocation(l)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 ${
              location===l ? 'bg-white shadow text-gray-900' : 'text-gray-500 hover:text-gray-700'
            }`}>
            <span>{LOCATION_CONFIG[l].flag}</span>
            <span>{LOCATION_CONFIG[l].name}</span>
          </button>
        ))}
      </div>
      {/* Cart */}
      <button onClick={onCartOpen}
        className="relative flex items-center gap-2 px-4 py-2 rounded-full font-bold text-white text-sm shadow-md transition-transform hover:scale-105 active:scale-95"
        style={{background:'#D81B60'}}>
        <IcCartIcon size={19}/>
        <span className="hidden sm:inline">Carrito</span>
        {cartCount > 0 && (
          <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full flex items-center justify-center text-xs font-black text-gray-900" style={{background:'#FFC107'}}>
            {cartCount > 9 ? '9+' : cartCount}
          </span>
        )}
      </button>
    </div>
  </header>
);

// ── Hero ─────────────────────────────────────────────────────
const HeroSection = ({ location }) => {
  const loc = LOCATION_CONFIG[location];
  return (
    <section className="relative overflow-hidden" style={{minHeight:'92vh'}}>
      <div className="absolute inset-0 bg-cover bg-center" style={{backgroundImage:"url('uploads/pasted-1776661819991-0.png')"}}/>
      <div className="absolute inset-0" style={{background:'linear-gradient(135deg, rgba(216,27,96,0.88) 0%, rgba(242,101,34,0.78) 45%, rgba(0,0,0,0.45) 100%)'}}/>
      {/* Drip ceiling deco */}
      <div className="absolute top-0 left-0 right-0 opacity-30">
        <DripTop color="#FFC107"/>
      </div>
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 pt-20 pb-28" style={{minHeight:'92vh'}}>
        <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-black mb-6 text-gray-900 shadow-lg" style={{background:'#FFC107'}}>
          {loc.flag} {loc.name} &nbsp;·&nbsp; <IcClock size={14}/>&nbsp;{loc.hours}
        </div>
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl text-white mb-5 leading-tight" style={{textShadow:'0 3px 24px rgba(0,0,0,0.35)'}}>
          El Sabor que<br/>
          <span style={{color:'#FFC107'}}>Nunca Olvidas</span>
        </h1>
        <p className="text-white/90 text-base sm:text-lg md:text-xl max-w-xl mb-8 leading-relaxed" style={{textShadow:'0 1px 8px rgba(0,0,0,0.5)'}}>
          Más de 40 años refrescándote.<br/>
          <span className="font-extrabold">Mejor conocidos como "Chupetes de Pascual Saco".</span>
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <a href="#menu"
            className="px-8 py-3.5 rounded-full font-black text-base text-gray-900 shadow-xl transition-transform hover:scale-105 active:scale-95"
            style={{background:'#FFC107'}}>
            🍦 Ver Carta
          </a>
          <a href={`https://wa.me/${loc.whatsapp}`} target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-black text-base text-white border-2 border-white/40 bg-white/10 backdrop-blur-sm transition-transform hover:scale-105 active:scale-95">
            <IcWA size={20}/> Escríbenos
          </a>
        </div>
        <div className="mt-14 grid grid-cols-3 gap-8 text-white">
          {[['40+','Años de tradición'],['20+','Sabores únicos'],['2','Países']]
            .map(([n,l]) => (
            <div key={l} className="text-center">
              <div className="font-display text-3xl md:text-4xl" style={{color:'#FFC107'}}>{n}</div>
              <div className="text-xs sm:text-sm text-white/80 mt-0.5">{l}</div>
            </div>
          ))}
        </div>
      </div>
      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <WaveDivider fill="#ffffff" bg="transparent"/>
      </div>
    </section>
  );
};

// ── Product Card ─────────────────────────────────────────────
const ProductCard = ({ product, location, onAdd, qty }) => {
  const { currency } = LOCATION_CONFIG[location];
  const price = location === 'chiclayo' ? product.pc : product.pm;
  const [flash, setFlash] = React.useState(false);
  const handleAdd = () => {
    onAdd(product);
    setFlash(true);
    setTimeout(() => setFlash(false), 700);
  };
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col border border-gray-100">
      <div className="h-1.5 w-full" style={{background:`linear-gradient(90deg, ${product.color}, ${product.color}66)`}}/>
      <div className="p-4 flex flex-col flex-1 gap-2">
        <div className="flex items-start justify-between gap-1">
          <h3 className="font-bold text-gray-800 text-sm leading-snug flex-1">{product.name}</h3>
          {product.popular && (
            <span className="shrink-0 text-[10px] font-black px-1.5 py-0.5 rounded-full text-white leading-none" style={{background:'#F26522'}}>
              ★ Top
            </span>
          )}
        </div>
        <p className="text-gray-400 text-xs flex-1">{product.desc}</p>
        <div className="flex items-center justify-between pt-1">
          <span className="font-black text-base" style={{color:'#D81B60'}}>
            {currency}{price.toFixed(2)}
          </span>
          <button onClick={handleAdd}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold transition-all active:scale-90 ${flash ? 'scale-95' : 'hover:scale-105'}`}
            style={{background: flash ? '#22c55e' : '#D81B60', color:'white'}}>
            {flash ? <>✓ Listo</> : <><IcPlus size={13}/>Añadir</>}
          </button>
        </div>
        {qty > 0 && (
          <div className="text-center text-[11px] font-semibold rounded-full py-0.5" style={{background:'#FFF0F5', color:'#D81B60'}}>
            {qty} en carrito
          </div>
        )}
      </div>
    </div>
  );
};

// ── Menu Section ─────────────────────────────────────────────
const MenuSection = ({ location, cart, onAdd }) => {
  const [active, setActive] = React.useState('con-leche');
  const products = PRODUCTS.filter(p => p.cat === active);
  const getQty = id => (cart.find(i => i.product.id === id) || {qty:0}).qty;
  return (
    <section id="menu" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="font-display text-4xl md:text-5xl mb-2" style={{color:'#D81B60'}}>Nuestra Carta</h2>
          <p className="text-gray-500">Elaborados artesanalmente cada día con ingredientes naturales</p>
        </div>
        {/* Tabs */}
        <div className="flex overflow-x-auto gap-2 pb-3 mb-8 -mx-4 px-4" style={{scrollbarWidth:'none'}}>
          {CATEGORIES.map(cat => (
            <button key={cat.id} onClick={() => setActive(cat.id)}
              className={`shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-full font-bold text-sm transition-all duration-200 whitespace-nowrap ${
                active === cat.id
                  ? 'text-white shadow-md scale-105'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              style={active === cat.id ? {background:'#D81B60'} : {}}>
              <span>{cat.icon}</span><span>{cat.label}</span>
            </button>
          ))}
        </div>
        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {products.map(p => (
            <ProductCard key={p.id} product={p} location={location} onAdd={onAdd} qty={getQty(p.id)}/>
          ))}
        </div>
      </div>
    </section>
  );
};

// ── Cart Drawer ───────────────────────────────────────────────
const CartDrawer = ({ cart, location, isOpen, onClose, onUpdate }) => {
  const loc = LOCATION_CONFIG[location];
  const total = cart.reduce((s, i) => s + (location==='chiclayo' ? i.product.pc : i.product.pm) * i.qty, 0);

  const buildMsg = () => {
    let m = `🍦 *PEDIDO — Papo's Chupetes ${loc.flag}*\n\n`;
    m += `📍 *Sede:* ${loc.name}\n\n`;
    m += `*🛒 Productos:*\n`;
    cart.forEach(i => {
      const p = location==='chiclayo' ? i.product.pc : i.product.pm;
      m += `• ${i.product.name} × ${i.qty} = ${loc.currency}${(p*i.qty).toFixed(2)}\n`;
    });
    m += `\n💰 *Subtotal: ${loc.currency}${total.toFixed(2)}*`;
    m += `\n🚚 + costo de delivery según zona\n\n`;
    m += `Por favor confirmar disponibilidad y cotización de envío. ¡Gracias! 😊`;
    return encodeURIComponent(m);
  };

  // Cross-sell suggestion
  const hasLitro = cart.some(i => i.product.cat === 'litro');
  const crossSell = !hasLitro && cart.length >= 3;

  return (
    <>
      <div onClick={onClose}
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}/>
      <div className={`fixed right-0 top-0 bottom-0 w-full max-w-sm bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <h3 className="font-display text-xl" style={{color:'#D81B60'}}>Tu Carrito 🛒</h3>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 transition-colors"><IcX size={18}/></button>
        </div>
        {/* Items */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400 py-16">
              <div className="text-6xl mb-3">🍦</div>
              <p className="font-semibold text-base">Tu carrito está vacío</p>
              <p className="text-sm mt-1">¡Elige tus sabores favoritos!</p>
            </div>
          ) : cart.map(item => {
            const price = location==='chiclayo' ? item.product.pc : item.product.pm;
            return (
              <div key={item.product.id} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
                <div className="w-2 self-stretch rounded-full shrink-0" style={{background: item.product.color}}/>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-gray-800 leading-snug truncate">{item.product.name}</p>
                  <p className="text-xs text-gray-400">{loc.currency}{price.toFixed(2)} c/u</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button onClick={() => onUpdate(item.product.id, item.qty-1)}
                    className="w-7 h-7 rounded-full flex items-center justify-center text-white transition-colors"
                    style={{background:'#D81B60'}}>
                    <IcMinus size={13}/>
                  </button>
                  <span className="font-black text-sm w-4 text-center">{item.qty}</span>
                  <button onClick={() => onUpdate(item.product.id, item.qty+1)}
                    className="w-7 h-7 rounded-full flex items-center justify-center text-white transition-colors"
                    style={{background:'#D81B60'}}>
                    <IcPlus size={13}/>
                  </button>
                </div>
                <span className="font-bold text-sm shrink-0" style={{color:'#D81B60'}}>
                  {loc.currency}{(price*item.qty).toFixed(2)}
                </span>
              </div>
            );
          })}
        </div>
        {/* Footer */}
        {cart.length > 0 && (
          <div className="px-4 pb-5 pt-3 border-t space-y-3">
            {crossSell && (
              <div className="rounded-xl p-3 text-sm border" style={{background:'#FFFBEB', borderColor:'#FDE68A'}}>
                <p className="font-bold text-yellow-700 text-xs mb-0.5">💡 Sugerencia</p>
                <p className="text-yellow-600 text-xs">¡Agrega un <strong>helado por litro</strong> para fiestas o reuniones y ahorra!</p>
              </div>
            )}
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span className="font-black text-xl" style={{color:'#D81B60'}}>{loc.currency}{total.toFixed(2)}</span>
            </div>
            <p className="text-xs text-center text-gray-400">+ costo de delivery según zona</p>
            <a href={`https://wa.me/${loc.whatsapp}?text=${buildMsg()}`}
              target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full font-black text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
              style={{background:'#25D366'}}>
              <IcWA size={20}/> Hacer pedido por WhatsApp
            </a>
          </div>
        )}
      </div>
    </>
  );
};

// ── Delivery & FAQ ────────────────────────────────────────────
const DeliverySection = ({ location }) => {
  const loc = LOCATION_CONFIG[location];
  const [openFaq, setOpenFaq] = React.useState(null);
  return (
    <section id="delivery" className="py-16" style={{background:'#FFF5F8'}}>
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="font-display text-4xl md:text-5xl mb-2" style={{color:'#D81B60'}}>Delivery</h2>
          <p className="text-gray-500">Llevamos el sabor hasta tu puerta</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6 mb-14">
          {/* Coverage card */}
          <div className="bg-white rounded-2xl p-6 shadow-md">
            <h3 className="font-display text-xl mb-4 flex items-center gap-2" style={{color:'#F26522'}}>
              <IcTruck size={24}/> Zonas de cobertura — {loc.name} {loc.flag}
            </h3>
            <div className="flex flex-wrap gap-2 mb-5">
              {loc.delivery.zones.map(z => (
                <span key={z} className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold text-white" style={{background:'#D81B60'}}>
                  <IcPin size={10}/>{z}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {[['💰 Costo',loc.delivery.cost],['⏱ Tiempo',loc.delivery.time],['🛒 Mínimo',loc.delivery.minimum],['🕐 Horario',loc.hours]]
                .map(([k,v]) => (
                <div key={k} className="rounded-xl p-3" style={{background:'#FFF5F8'}}>
                  <p className="font-bold text-gray-600 text-xs mb-0.5">{k}</p>
                  <p className="text-gray-800 font-semibold text-xs">{v}</p>
                </div>
              ))}
            </div>
          </div>
          {/* WhatsApp CTA */}
          <div className="rounded-2xl p-7 text-white flex flex-col justify-between shadow-md" style={{background:'linear-gradient(135deg,#D81B60,#F26522)'}}>
            <div>
              <h3 className="font-display text-2xl mb-3">¿Listo para pedir?</h3>
              <p className="text-white/90 text-sm mb-2 leading-relaxed">
                {location==='chiclayo'
                  ? 'Escríbenos por WhatsApp y te atendemos al instante. También hacemos pedidos especiales para eventos, bodas y fiestas.'
                  : "Message us on WhatsApp and we'll get back to you right away. Special orders for events and quinceañeras available."}
              </p>
              <div className="flex items-center gap-2 text-sm text-white/80 mt-4">
                <IcPin size={16}/>
                <span>{loc.address}</span>
              </div>
            </div>
            <a href={`https://wa.me/${loc.whatsapp}`} target="_blank" rel="noopener noreferrer"
              className="mt-6 flex items-center justify-center gap-2 bg-white py-3 rounded-full font-black transition-transform hover:scale-105 active:scale-95"
              style={{color:'#D81B60'}}>
              <IcWA size={20}/> +{loc.whatsapp.replace(/(\d{2})(\d{3})(\d{3})(\d{4})/,'$1 $2 $3 $4')}
            </a>
          </div>
        </div>
        {/* FAQ */}
        <div className="max-w-2xl mx-auto">
          <h3 className="font-display text-3xl text-center mb-6" style={{color:'#D81B60'}}>Preguntas Frecuentes</h3>
          <div className="space-y-2">
            {loc.faqs.map((faq,i) => (
              <div key={i} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100">
                <button onClick={() => setOpenFaq(openFaq===i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left text-sm font-semibold text-gray-800 hover:bg-gray-50 transition-colors">
                  <span className="pr-4 leading-snug">{faq.q}</span>
                  <IcChevron size={18} cls={`shrink-0 transition-transform duration-200 ${openFaq===i ? 'rotate-180':''}`}/>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${openFaq===i ? 'max-h-40 opacity-100':'max-h-0 opacity-0'}`}>
                  <p className="px-5 pb-4 text-sm text-gray-600 border-t border-gray-100 pt-3">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ── Gallery ───────────────────────────────────────────────────
const GallerySection = () => {
  const imgs = [
    { src:'uploads/pasted-1776661819991-0.png', alt:'Amigos en Papo\'s Chiclayo' },
    { src:'uploads/pasted-1776661852231-0.png', alt:'Familia disfrutando chupetes' },
    { src:'uploads/pasted-1776661870670-0.png', alt:'Mamá con sus hijos en Papo\'s' },
    { src:'uploads/pasted-1776661852231-0.png', alt:'El sabor de 40 años' },
    { src:'uploads/pasted-1776661870670-0.png', alt:'Chupetes artesanales' },
    { src:'uploads/pasted-1776661819991-0.png', alt:'Momentos dulces en familia' },
  ];
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="font-display text-4xl md:text-5xl mb-2" style={{color:'#D81B60'}}>Galería</h2>
          <p className="text-gray-500">Momentos dulces que compartimos contigo</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {imgs.map((img,i) => (
            <div key={i} className="rounded-2xl overflow-hidden aspect-square group cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <a href="https://instagram.com/paposchupetes" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm border-2 transition-all duration-200 hover:text-white"
            style={{borderColor:'#D81B60', color:'#D81B60'}}
            onMouseEnter={e=>{e.currentTarget.style.background='#D81B60';e.currentTarget.style.color='white'}}
            onMouseLeave={e=>{e.currentTarget.style.background='transparent';e.currentTarget.style.color='#D81B60'}}>
            <IcIG size={18}/> @paposchupetes
          </a>
        </div>
      </div>
    </section>
  );
};

// ── Testimonials ──────────────────────────────────────────────
const TestimonialsSection = () => (
  <section className="py-16" style={{background:'linear-gradient(135deg,#D81B60 0%,#F26522 100%)'}}>
    <WaveDivider fill="#D81B60" bg="white" flip={true}/>
    <div className="max-w-6xl mx-auto px-4 pt-6">
      <div className="text-center mb-10">
        <h2 className="font-display text-4xl md:text-5xl text-white mb-2">Lo que dicen de nosotros</h2>
        <p className="text-white/80">Más de 40 años creando momentos dulces</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {TESTIMONIALS.map((t,i) => (
          <div key={i} className="bg-white rounded-2xl p-5 shadow-xl flex flex-col gap-3">
            <div className="flex gap-0.5">
              {[...Array(t.stars)].map((_,j) => <IcStar key={j} size={14} cls="text-yellow-400"/>)}
            </div>
            <p className="text-gray-600 text-sm italic flex-1">"{t.text}"</p>
            <div>
              <p className="font-bold text-gray-800 text-sm">{t.name}</p>
              <p className="text-xs text-gray-400">{t.loc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ── Footer ────────────────────────────────────────────────────
const FooterSection = ({ location }) => {
  const loc = LOCATION_CONFIG[location];
  return (
    <footer style={{background:'#1a1a1a', color:'#ccc'}}>
      <WaveDivider fill="#1a1a1a" bg="#F26522"/>
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <img src="uploads/Gemini_Generated_Image_1dojp11dojp11doj.png" alt="Logo" className="h-12 w-12 rounded-full object-cover"/>
              <div>
                <div className="font-display text-lg text-white">Papo's Chupetes</div>
                <div className="text-xs" style={{color:'#FFC107'}}>Pascual Saco · Desde 1980</div>
              </div>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">Más de 40 años elaborando chupetes artesanales. Una tradición familiar que une Chiclayo con Miami.</p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-3 text-sm uppercase tracking-wide">Contacto {loc.flag}</h4>
            <div className="space-y-2 text-sm">
              <a href={`https://wa.me/${loc.whatsapp}`} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors">
                <IcWA size={16} cls="text-green-400"/> +{loc.whatsapp}
              </a>
              <div className="flex items-center gap-2">
                <IcClock size={16} cls="" style={{color:'#FFC107'}}/> {loc.hours}
              </div>
              <div className="flex items-center gap-2">
                <IcPin size={16}/> {loc.address}
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-white mb-3 text-sm uppercase tracking-wide">Carta</h4>
            <div className="grid grid-cols-1 gap-1 text-sm">
              {CATEGORIES.map(c => (
                <a key={c.id} href="#menu" className="hover:text-white transition-colors">
                  {c.icon} {c.label}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-5 text-center text-xs text-gray-600">
          © 2025 Papo's Chupetes – Pascual Saco. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
};

// ── Tweaks Panel ──────────────────────────────────────────────
const TweaksPanel = ({ tweaks, onChange, visible }) => {
  if (!visible) return null;
  return (
    <div className="fixed bottom-6 right-6 z-50 bg-white rounded-2xl shadow-2xl border border-gray-200 p-5 w-64">
      <h4 className="font-bold text-sm text-gray-700 mb-4 flex items-center gap-2">🎨 Tweaks</h4>
      <div className="space-y-4">
        <div>
          <label className="text-xs font-semibold text-gray-500 block mb-1">Color Principal</label>
          <div className="flex gap-2">
            {['#D81B60','#7C3AED','#0284C7','#059669','#DC2626'].map(c => (
              <button key={c} onClick={() => onChange('primaryColor', c)}
                className={`w-7 h-7 rounded-full border-2 transition-all ${tweaks.primaryColor===c?'border-gray-900 scale-110':'border-transparent'}`}
                style={{background:c}}/>
            ))}
          </div>
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-500 block mb-1">Acento</label>
          <div className="flex gap-2">
            {['#F26522','#FFC107','#10B981','#8B5CF6','#F59E0B'].map(c => (
              <button key={c} onClick={() => onChange('accentColor', c)}
                className={`w-7 h-7 rounded-full border-2 transition-all ${tweaks.accentColor===c?'border-gray-900 scale-110':'border-transparent'}`}
                style={{background:c}}/>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between">
          <label className="text-xs font-semibold text-gray-500">Mostrar Testimonios</label>
          <button onClick={() => onChange('showTestimonials', !tweaks.showTestimonials)}
            className={`w-10 h-5 rounded-full transition-colors relative ${tweaks.showTestimonials ? 'bg-green-500' : 'bg-gray-300'}`}>
            <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${tweaks.showTestimonials ? 'right-0.5' : 'left-0.5'}`}/>
          </button>
        </div>
      </div>
    </div>
  );
};

// ── App ───────────────────────────────────────────────────────
const App = () => {
  const [location, setLocation] = React.useState(
    () => localStorage.getItem('papos_loc') || TWEAK_DEFAULTS.defaultLocation || 'chiclayo'
  );
  const [cart, setCart] = React.useState([]);
  const [cartOpen, setCartOpen] = React.useState(false);
  const [tweaksVisible, setTweaksVisible] = React.useState(false);
  const [tweaks, setTweaks] = React.useState(TWEAK_DEFAULTS);

  React.useEffect(() => { localStorage.setItem('papos_loc', location); }, [location]);

  // Listen for Tweaks toggle from host
  React.useEffect(() => {
    const handler = (e) => {
      if (e.data?.type === '__activate_edit_mode') setTweaksVisible(true);
      if (e.data?.type === '__deactivate_edit_mode') setTweaksVisible(false);
    };
    window.addEventListener('message', handler);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', handler);
  }, []);

  const changeTweak = (key, val) => {
    const next = {...tweaks, [key]:val};
    setTweaks(next);
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { [key]: val } }, '*');
  };

  const addToCart = (product) => {
    setCart(prev => {
      const ex = prev.find(i => i.product.id === product.id);
      return ex ? prev.map(i => i.product.id===product.id ? {...i, qty:i.qty+1} : i)
                : [...prev, {product, qty:1}];
    });
  };

  const updateCart = (productId, qty) => {
    setCart(prev => qty <= 0 ? prev.filter(i => i.product.id !== productId)
                              : prev.map(i => i.product.id===productId ? {...i, qty} : i));
  };

  const cartCount = cart.reduce((s,i) => s+i.qty, 0);

  // Apply primary color tweak via CSS variable
  React.useEffect(() => {
    document.documentElement.style.setProperty('--primary', tweaks.primaryColor);
    document.documentElement.style.setProperty('--accent', tweaks.accentColor);
  }, [tweaks.primaryColor, tweaks.accentColor]);

  return (
    <div style={{ fontFamily:"'Nunito', sans-serif", color:'#333333' }}>
      <PromoBanner location={location}/>
      <Header location={location} setLocation={setLocation} cartCount={cartCount} onCartOpen={() => setCartOpen(true)}/>
      <HeroSection location={location}/>
      <MenuSection location={location} cart={cart} onAdd={addToCart}/>
      <DeliverySection location={location}/>
      <GallerySection/>
      {tweaks.showTestimonials && <TestimonialsSection/>}
      <FooterSection location={location}/>
      <CartDrawer cart={cart} location={location} isOpen={cartOpen} onClose={() => setCartOpen(false)} onUpdate={updateCart}/>
      <TweaksPanel tweaks={tweaks} onChange={changeTweak} visible={tweaksVisible}/>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
