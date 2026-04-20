// ============================================================
// PAPO'S CHUPETES — Data Layer
// ============================================================

const LOCATION_CONFIG = {
  chiclayo: {
    id: 'chiclayo',
    name: 'Chiclayo',
    currency: 'S/.',
    whatsapp: '51964952602',
    flag: '🇵🇪',
    delivery: {
      zones: ['Chiclayo Centro', 'J. Leonardo Ortiz', 'La Victoria', 'Pimentel', 'Monsefú', 'Reque', 'Eten'],
      cost: 'S/.3 – S/.8 según zona',
      time: '30 – 45 minutos',
      minimum: 'S/.10',
    },
    hours: 'Lun–Dom: 10:00am – 10:00pm',
    address: 'Chiclayo, Lambayeque, Perú',
    faqs: [
      { q: '¿Hacen delivery a domicilio?', a: 'Sí, hacemos delivery a Chiclayo Centro, J.L.O., La Victoria, Pimentel, Monsefú y más zonas. El costo varía entre S/.3 y S/.8 según la distancia.' },
      { q: '¿Cuál es el pedido mínimo?', a: 'El pedido mínimo para delivery es de S/.10. Para recojo en tienda no hay mínimo.' },
      { q: '¿Cómo realizo mi pedido?', a: 'Agrega tus productos al carrito y presiona "Hacer pedido por WhatsApp". También puedes escribirnos directamente al +51 964 952 602.' },
      { q: '¿Tienen opciones sin azúcar?', a: 'Sí, contamos con nuestra línea especial "Con Stevia" endulzada naturalmente, ideal para diabéticos y personas que cuidan su alimentación.' },
      { q: '¿Aceptan pedidos para eventos y fiestas?', a: '¡Por supuesto! Atendemos cumpleaños, matrimonios, bautizos y eventos corporativos. Contáctanos por WhatsApp para precios especiales y pedidos al por mayor.' },
      { q: '¿Los chupetes son artesanales?', a: 'Todos nuestros productos son 100% artesanales, elaborados diariamente con ingredientes naturales y la receta original de más de 40 años de Pascual Saco.' },
    ],
  },
  miami: {
    id: 'miami',
    name: 'Miami',
    currency: '$',
    whatsapp: '13057536593',
    flag: '🇺🇸',
    delivery: {
      zones: ['Kendall', 'Doral', 'Hialeah', 'Miami Lakes', 'Coral Gables', 'Brickell', 'Wynwood', 'Aventura', 'Fort Lauderdale'],
      cost: 'Additional cost by zone',
      time: '45 – 60 minutes',
      minimum: '$15',
    },
    hours: 'Mon–Sun: 11:00am – 9:00pm',
    address: 'Miami, Florida — Pickup by appointment',
    faqs: [
      { q: 'Do you deliver in Miami?', a: 'Yes! We deliver from Kendall to Fort Lauderdale. Delivery cost varies by zone. Message us on WhatsApp for a quote.' },
      { q: "What's the minimum order for delivery?", a: 'The minimum order for delivery is $15. There is no minimum for pickup orders.' },
      { q: 'How do I place an order?', a: 'Add products to your cart and click "Order via WhatsApp". You can also contact us directly at +1 (305) 753-6593.' },
      { q: 'Do you have sugar-free options?', a: 'Yes! Our "Con Stevia" line is naturally sweetened with stevia — perfect for diabetics and health-conscious customers.' },
      { q: 'Do you cater events?', a: 'Absolutely! We cater quinceañeras, birthdays, weddings and corporate events. Message us on WhatsApp for bulk pricing and availability.' },
      { q: 'Are the chupetes homemade?', a: "All our products are 100% handmade daily using natural ingredients and Pascual Saco's original 40+ year recipe." },
    ],
  },
};

const CATEGORIES = [
  { id: 'con-leche',  label: 'Con Leche',       icon: '🥛' },
  { id: 'sin-leche',  label: 'Sin Leche',        icon: '🌿' },
  { id: 'combinados', label: 'Combinados',        icon: '🌈' },
  { id: 'con-stevia', label: 'Con Stevia',        icon: '💚' },
  { id: 'litro',      label: 'Helados x Litro',  icon: '🍦' },
];

// pc = precio Chiclayo, pm = precio Miami
const PRODUCTS = [
  // ── Con Leche ──────────────────────────────────────────
  { id:1,  cat:'con-leche',  name:'Chupete de Chocolate',     desc:'Cremoso, intenso y delicioso',          pc:3.00, pm:2.50, popular:true,  color:'#5D3A1A' },
  { id:2,  cat:'con-leche',  name:'Chupete de Vainilla',      desc:'Clásico suave y aromático',             pc:3.00, pm:2.50, popular:false, color:'#F5E6CA' },
  { id:3,  cat:'con-leche',  name:'Chupete de Lúcuma',        desc:'Sabor peruano inigualable',             pc:3.50, pm:3.00, popular:true,  color:'#E8A020' },
  { id:4,  cat:'con-leche',  name:'Chupete de Chirimoya',     desc:'Fruta tropical con leche fresca',       pc:3.50, pm:3.00, popular:false, color:'#7CB342' },
  { id:5,  cat:'con-leche',  name:'Chupete de Fresa',         desc:'Fresa natural con leche entera',        pc:3.00, pm:2.50, popular:false, color:'#E91E63' },
  { id:6,  cat:'con-leche',  name:'Chupete de Mango',         desc:'Mango tropical cremoso',                pc:3.00, pm:2.50, popular:false, color:'#FB8C00' },
  { id:7,  cat:'con-leche',  name:'Chupete de Coco',          desc:'Coco rallado con leche condensada',     pc:3.50, pm:3.00, popular:false, color:'#8D6E63' },
  { id:8,  cat:'con-leche',  name:'Chupete de Guindón',       desc:'Guindón peruano, sabor único',          pc:3.50, pm:3.00, popular:false, color:'#6A1B9A' },

  // ── Sin Leche ──────────────────────────────────────────
  { id:9,  cat:'sin-leche',  name:'Chupete de Maracuyá',      desc:'Frutal y refrescante, sin lácteos',     pc:2.50, pm:2.00, popular:true,  color:'#FFC107' },
  { id:10, cat:'sin-leche',  name:'Chupete de Limón',         desc:'Limón natural, fresco e intenso',       pc:2.50, pm:2.00, popular:false, color:'#C0CA33' },
  { id:11, cat:'sin-leche',  name:'Chupete de Tamarindo',     desc:'Dulce y ácido, sabor único',            pc:2.50, pm:2.00, popular:false, color:'#795548' },
  { id:12, cat:'sin-leche',  name:'Chupete de Guanábana',     desc:'Tropical y suave, sin leche',           pc:3.00, pm:2.50, popular:false, color:'#43A047' },
  { id:13, cat:'sin-leche',  name:'Chupete de Piña',          desc:'Piña natural, tropical y refrescante',  pc:2.50, pm:2.00, popular:false, color:'#FDD835' },
  { id:14, cat:'sin-leche',  name:'Chupete de Chicha Morada', desc:'Sabor peruano auténtico, sin leche',    pc:3.00, pm:2.50, popular:true,  color:'#7B1FA2' },

  // ── Combinados ─────────────────────────────────────────
  { id:15, cat:'combinados', name:'Mixto (2 sabores)',         desc:'Elige tus dos sabores favoritos',       pc:4.00, pm:3.50, popular:false, color:'#AB47BC' },
  { id:16, cat:'combinados', name:'Especial Choco-Lúcuma',    desc:'La combinación más pedida',             pc:4.50, pm:4.00, popular:true,  color:'#5D3A1A' },
  { id:17, cat:'combinados', name:'Tricolor',                  desc:'3 sabores en un solo chupete',          pc:5.00, pm:4.50, popular:false, color:'#F26522' },
  { id:18, cat:'combinados', name:'Especial Fresa-Vainilla',  desc:'Clásico de todos los tiempos',          pc:4.50, pm:4.00, popular:false, color:'#E91E63' },
  { id:19, cat:'combinados', name:'Especial Mango-Maracuyá',  desc:'Frutal tropical imprescindible',        pc:4.50, pm:4.00, popular:false, color:'#FB8C00' },

  // ── Con Stevia ─────────────────────────────────────────
  { id:20, cat:'con-stevia', name:'Diet Chocolate',            desc:'Chocolate sin azúcar con stevia',       pc:3.50, pm:3.00, popular:false, color:'#4E342E' },
  { id:21, cat:'con-stevia', name:'Diet Fresa',                desc:'Fresa natural con stevia pura',         pc:3.50, pm:3.00, popular:false, color:'#D81B60' },
  { id:22, cat:'con-stevia', name:'Diet Vainilla',             desc:'Vainilla suave, 0% azúcar añadida',     pc:3.50, pm:3.00, popular:false, color:'#F9A825' },
  { id:23, cat:'con-stevia', name:'Diet Maracuyá',             desc:'Frutal sin azúcar, 100% natural',       pc:3.50, pm:3.00, popular:false, color:'#FBC02D' },
  { id:24, cat:'con-stevia', name:'Diet Lúcuma',               desc:'El sabor peruano más saludable',        pc:3.50, pm:3.00, popular:true,  color:'#E8A020' },

  // ── Helados x Litro ────────────────────────────────────
  { id:25, cat:'litro',      name:'Chocolate x Litro',         desc:'Ideal para reuniones y fiestas',        pc:25.00, pm:18.00, popular:false, color:'#4E342E' },
  { id:26, cat:'litro',      name:'Vainilla x Litro',          desc:'Cremoso y suave para compartir',        pc:25.00, pm:18.00, popular:false, color:'#F9A825' },
  { id:27, cat:'litro',      name:'Lúcuma x Litro',            desc:'Sabor peruano en abundancia',           pc:28.00, pm:20.00, popular:true,  color:'#E8A020' },
  { id:28, cat:'litro',      name:'Fresa x Litro',             desc:'Fresa natural, litros de alegría',      pc:25.00, pm:18.00, popular:false, color:'#E91E63' },
  { id:29, cat:'litro',      name:'Maracuyá x Litro',          desc:'Tropical y refrescante por litros',     pc:25.00, pm:18.00, popular:false, color:'#FFC107' },
];

const TESTIMONIALS = [
  { name: 'María García',    loc: 'Chiclayo',   stars: 5, text: 'Los mejores chupetes que he probado. Mi familia entera es fanática, ¡especialmente el de lúcuma!' },
  { name: 'Carlos Mendoza',  loc: 'Miami, FL',  stars: 5, text: 'Un pedacito del Perú aquí en Miami. El de maracuyá me transporta directo a mi infancia.' },
  { name: 'Ana Quispe',      loc: 'Chiclayo',   stars: 5, text: '40 años de tradición que se nota en cada mordida. Los combinados son una experiencia única.' },
  { name: 'Roberto Lima',    loc: 'Miami, FL',  stars: 5, text: 'Increíble calidad. El delivery llegó puntual y los chupetes perfectamente congelados. 10/10.' },
];
