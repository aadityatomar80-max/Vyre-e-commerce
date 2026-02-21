export const CATEGORIES = [
  'Jewelry',
  'Home Decor',
  'Art',
  'Stationery',
  'Textiles',
  'Ceramics'
];

export const PRODUCTS = [
  {
    id: 'p1',
    title: 'Hand-Poured Soy Candle (Lavender)',
    category: 'Home Decor',
    price: 18,
    ratingAvg: 4.7,
    ratingCount: 214,
    currency: 'USD',
    tags: ['candle', 'soy', 'lavender', 'gift'],
    seller: { id: 's1', name: 'Mira Atelier', location: 'Jaipur, IN', rating: 4.8 },
    images: [
      'https://images.unsplash.com/photo-1608571423539-e951b9b3871e?auto=format&fit=crop&w=1200&q=70',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=70'
    ],
    description:
      'A calming lavender soy candle, hand-poured in small batches. Clean burn, cotton wick, and a minimalist glass jar you can reuse.'
  },
  {
    id: 'p2',
    title: 'Macramé Wall Hanging (Natural Cotton)',
    category: 'Home Decor',
    price: 42,
    ratingAvg: 4.6,
    ratingCount: 143,
    currency: 'USD',
    tags: ['macrame', 'boho', 'wall'],
    seller: { id: 's2', name: 'Knot & Loom', location: 'Goa, IN', rating: 4.7 },
    images: [
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=70',
      'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=70'
    ],
    description:
      'Hand-knotted macramé wall hanging made with natural cotton cord. Adds warmth and texture to any space.'
  },
  {
    id: 'p3',
    title: 'Ceramic Matcha Bowl (Speckled Glaze)',
    category: 'Ceramics',
    price: 36,
    ratingAvg: 4.9,
    ratingCount: 88,
    currency: 'USD',
    tags: ['ceramic', 'matcha', 'kitchen'],
    seller: { id: 's3', name: 'Clay & Calm', location: 'Pune, IN', rating: 4.9 },
    images: [
      'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=1200&q=70',
      'https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=1200&q=70'
    ],
    description:
      'A hand-thrown matcha bowl with a soft speckled glaze and comfortable grip. Each piece is unique.'
  },
  {
    id: 'p4',
    title: 'Minimal Silver Ring (Hammered Texture)',
    category: 'Jewelry',
    price: 24,
    ratingAvg: 4.4,
    ratingCount: 301,
    currency: 'USD',
    tags: ['ring', 'silver', 'minimal'],
    seller: { id: 's4', name: 'Aurora Metals', location: 'Delhi, IN', rating: 4.6 },
    images: [
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1200&q=70',
      'https://images.unsplash.com/photo-1520975958225-9f6cddc2c9a9?auto=format&fit=crop&w=1200&q=70'
    ],
    description:
      'Hand-finished minimal ring with subtle hammered texture. Everyday wear with a crafted feel.'
  },
  {
    id: 'p5',
    title: 'Watercolor Landscape Print (A5)',
    category: 'Art',
    price: 14,
    ratingAvg: 4.8,
    ratingCount: 129,
    currency: 'USD',
    tags: ['watercolor', 'print', 'landscape'],
    seller: { id: 's5', name: 'Paper Sky Studio', location: 'Bengaluru, IN', rating: 4.8 },
    images: [
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=70',
      'https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&w=1200&q=70'
    ],
    description:
      'High-quality A5 print of an original watercolor landscape. Printed on textured, archival paper.'
  },
  {
    id: 'p6',
    title: 'Hand-Stitched Journal (Recycled Paper)',
    category: 'Stationery',
    price: 22,
    ratingAvg: 4.5,
    ratingCount: 190,
    currency: 'USD',
    tags: ['journal', 'handmade', 'eco'],
    seller: { id: 's6', name: 'Ink & Thread', location: 'Kolkata, IN', rating: 4.7 },
    images: [
      'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=1200&q=70',
      'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=70'
    ],
    description:
      'A hand-stitched journal with recycled paper and a soft-touch cover. Perfect for notes, sketches, and daily planning.'
  },
  {
    id: 'p7',
    title: 'Block-Printed Cushion Cover (Indigo)',
    category: 'Textiles',
    price: 28,
    ratingAvg: 4.9,
    ratingCount: 77,
    currency: 'USD',
    tags: ['blockprint', 'indigo', 'cushion'],
    seller: { id: 's7', name: 'Indigo Loom', location: 'Ahmedabad, IN', rating: 4.9 },
    images: [
      'https://images.unsplash.com/photo-1582582621959-48d27397dc32?auto=format&fit=crop&w=1200&q=70',
      'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1200&q=70'
    ],
    description:
      'Hand block-printed cushion cover with rich indigo tones. Hidden zipper and durable cotton weave.'
  },
  {
    id: 'p8',
    title: 'Beaded Earrings (Sunset Palette)',
    category: 'Jewelry',
    price: 19,
    ratingAvg: 4.3,
    ratingCount: 56,
    currency: 'USD',
    tags: ['earrings', 'beaded', 'color'],
    seller: { id: 's8', name: 'Tiny Beads Co.', location: 'Chennai, IN', rating: 4.6 },
    images: [
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=70',
      'https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=1200&q=70'
    ],
    description:
      'Lightweight beaded earrings in a warm sunset palette. Handwoven for a vibrant, artisan finish.'
  }
];
