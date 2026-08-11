export const INITIAL_PRODUCTS = [
  {
    id: "prod-101",
    title: "Apex ANC Wireless Headphones",
    sku: "AUD-APX-01",
    category: "Electronics",
    price: 299.99,
    originalPrice: 349.99,
    stock: 18,
    rating: 4.9,
    reviewsCount: 142,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    description: "Enterprise-grade active noise cancellation with 40-hour battery life, spatial audio processing, and ultra-soft memory foam earcups.",
    features: ["Active Noise Cancellation", "40-Hour Battery", "Bluetooth 5.3", "Built-in Mic Matrix"]
  },
  {
    id: "prod-102",
    title: "ErgoComfort Mechanical Keyboard",
    sku: "PER-KB-02",
    category: "Electronics",
    price: 149.50,
    originalPrice: 179.00,
    stock: 6, // Low stock < 10 trigger
    rating: 4.8,
    reviewsCount: 89,
    badge: "Low Stock",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
    description: "Hot-swappable mechanical switches with customized sound dampening foam, RGB backlighting, and programmable macro software.",
    features: ["Hot-Swappable Switches", "Gasket Mount Design", "RGB Per-Key", "USB-C & Wireless"]
  },
  {
    id: "prod-103",
    title: "Minimalist Leather Minimal Wallet",
    sku: "ACC-WAL-03",
    category: "Accessories",
    price: 49.00,
    originalPrice: 65.00,
    stock: 42,
    rating: 4.6,
    reviewsCount: 67,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
    description: "Crafted from full-grain Italian leather with RFID blocking protection. Holds up to 10 cards and cash cleanly.",
    features: ["Full-grain Leather", "RFID Blocking", "Quick-pull Strap", "Slim 8mm Profile"]
  },
  {
    id: "prod-104",
    title: "Pro-Focus Studio Monitor Stand",
    sku: "HOM-STD-04",
    category: "Home & Office",
    price: 89.99,
    originalPrice: 109.99,
    stock: 4, // Low stock < 10 trigger
    rating: 4.7,
    reviewsCount: 34,
    badge: "Low Stock",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80",
    description: "Solid walnut wood desktop riser with integrated cable management slot and anodized aluminum legs.",
    features: ["Solid Walnut Wood", "Holds up to 50 lbs", "Ergonomic Height", "Non-slip Feet"]
  },
  {
    id: "prod-105",
    title: "Ultra-Lightweight Tech Hoodie",
    sku: "APP-HD-05",
    category: "Apparel",
    price: 78.00,
    originalPrice: 95.00,
    stock: 25,
    rating: 4.5,
    reviewsCount: 52,
    badge: "New",
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80",
    description: "Moisture-wicking, 4-way stretch fabric hoodie tailored for technical professionals and daily commuting comfort.",
    features: ["Breathable Fleece", "Hidden Zip Pocket", "Thumb Hole Cuffs", "Water-Repellent Coating"]
  },
  {
    id: "prod-106",
    title: "Precision Smart Watch Series 5",
    sku: "ELE-WTCH-06",
    category: "Electronics",
    price: 399.00,
    originalPrice: 449.00,
    stock: 12,
    rating: 4.9,
    reviewsCount: 210,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    description: "Always-on Retina OLED display with heart rate tracking, ECG, GPS navigation, and 50m water resistance.",
    features: ["Always-on OLED", "ECG & SpO2 Monitoring", "50m Water Resistance", "Fast Magnetic Charger"]
  },
  {
    id: "prod-107",
    title: "Artisan Ceramic Coffee Tumbler",
    sku: "HOM-TMB-07",
    category: "Home & Office",
    price: 34.99,
    originalPrice: 42.00,
    stock: 30,
    rating: 4.8,
    reviewsCount: 95,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
    description: "Double-wall vacuum insulated ceramic interior that retains hot drinks for 8 hours and cold for 16 hours.",
    features: ["Ceramic Lined Interior", "100% Leak-proof", "Dishwasher Safe", "BPA Free"]
  },
  {
    id: "prod-108",
    title: "Executive Ballistic Nylon Backpack",
    sku: "ACC-BP-08",
    category: "Accessories",
    price: 159.00,
    originalPrice: 189.00,
    stock: 8, // Low stock < 10 trigger
    rating: 4.7,
    reviewsCount: 78,
    badge: "Low Stock",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
    description: "Water-resistant 1680D ballistic nylon bag featuring dedicated 16-inch laptop compartment and pass-through luggage sleeve.",
    features: ["16-inch Laptop Sleeve", "1680D Ballistic Nylon", "TSA-Friendly Flat Opening", "Hideaway Water Bottle Pocket"]
  },
  {
    id: "prod-109",
    title: "Organic Cotton Essential Tee",
    sku: "APP-TEE-09",
    category: "Apparel",
    price: 32.00,
    originalPrice: 40.00,
    stock: 55,
    rating: 4.4,
    reviewsCount: 118,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80",
    description: "Super-soft 100% GOTS-certified organic cotton t-shirt with pre-shrunk tailoring and double-stitched seams.",
    features: ["100% GOTS Organic Cotton", "Pre-shrunk Fabric", "Tailored Fit", "Eco-friendly Dyes"]
  },
  {
    id: "prod-110",
    title: "Ambient Desk LED Bar Light",
    sku: "HOM-LGT-10",
    category: "Home & Office",
    price: 64.99,
    originalPrice: 79.99,
    stock: 0, // Out of stock trigger
    rating: 4.6,
    reviewsCount: 43,
    badge: "Out of Stock",
    image: "https://images.unsplash.com/photo-1507499739999-097706ad8914?auto=format&fit=crop&w=800&q=80",
    description: "Asymmetric optical monitor light bar with touch dimming, color temperature tuning (2700K - 6500K), and zero screen glare.",
    features: ["Zero Glare Asymmetric Light", "Touch Control Bar", "Auto-Dimming Sensor", "USB-C Powered"]
  }
];

export const INITIAL_ORDERS = [
  {
    id: "ORD-9842",
    customerName: "Sarah Jenkins",
    customerEmail: "sarah.j@example.com",
    date: "2026-08-11 14:32",
    itemsCount: 2,
    items: [
      { id: "prod-101", title: "Apex ANC Wireless Headphones", price: 299.99, quantity: 1 },
      { id: "prod-103", title: "Minimalist Leather Minimal Wallet", price: 49.00, quantity: 1 }
    ],
    total: 376.91,
    paymentStatus: "paid",
    paymentMethod: "Stripe (Card ending 4242)",
    fulfillmentStatus: "Delivered",
    shippingAddress: "742 Evergreen Terrace, Springfield, OR"
  },
  {
    id: "ORD-9841",
    customerName: "Marcus Vance",
    customerEmail: "m.vance@techcorp.io",
    date: "2026-08-11 11:15",
    itemsCount: 1,
    items: [
      { id: "prod-106", title: "Precision Smart Watch Series 5", price: 399.00, quantity: 1 }
    ],
    total: 430.92,
    paymentStatus: "paid",
    paymentMethod: "Stripe (Card ending 8812)",
    fulfillmentStatus: "Shipped",
    shippingAddress: "100 Market St, Suite 400, San Francisco, CA"
  },
  {
    id: "ORD-9840",
    customerName: "Elena Rostova",
    customerEmail: "elena.r@designhub.co",
    date: "2026-08-10 18:45",
    itemsCount: 3,
    items: [
      { id: "prod-102", title: "ErgoComfort Mechanical Keyboard", price: 149.50, quantity: 1 },
      { id: "prod-104", title: "Pro-Focus Studio Monitor Stand", price: 89.99, quantity: 1 },
      { id: "prod-107", title: "Artisan Ceramic Coffee Tumbler", price: 34.99, quantity: 1 }
    ],
    total: 296.44,
    paymentStatus: "paid",
    paymentMethod: "Stripe (Card ending 1920)",
    fulfillmentStatus: "Processing",
    shippingAddress: "450 Broadway Ave, New York, NY"
  },
  {
    id: "ORD-9839",
    customerName: "David Miller",
    customerEmail: "d.miller@gmail.com",
    date: "2026-08-10 09:20",
    itemsCount: 1,
    items: [
      { id: "prod-105", title: "Ultra-Lightweight Tech Hoodie", price: 78.00, quantity: 1 }
    ],
    total: 84.24,
    paymentStatus: "paid",
    paymentMethod: "Stripe (Card ending 4242)",
    fulfillmentStatus: "Pending",
    shippingAddress: "124 Pine Cone Way, Austin, TX"
  },
  {
    id: "ORD-9838",
    customerName: "Chloe Bennett",
    customerEmail: "chloe.b@fashionlabs.com",
    date: "2026-08-09 16:10",
    itemsCount: 2,
    items: [
      { id: "prod-109", title: "Organic Cotton Essential Tee", price: 32.00, quantity: 2 },
      { id: "prod-108", title: "Executive Ballistic Nylon Backpack", price: 159.00, quantity: 1 }
    ],
    total: 240.84,
    paymentStatus: "paid",
    paymentMethod: "Stripe (Card ending 5531)",
    fulfillmentStatus: "Cancelled",
    shippingAddress: "89 North Oak Blvd, Chicago, IL"
  }
];

export const CATEGORIES = [
  "All Categories",
  "Electronics",
  "Apparel",
  "Accessories",
  "Home & Office"
];
