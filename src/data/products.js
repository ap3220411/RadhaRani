export const products = [
  {
    id: 1,
    name: 'Floral Summer Dress',
    price: 1499,
    originalPrice: 2499,
    description: 'A beautiful floral summer dress made from premium cotton fabric.',
    images: [
      'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?ixlib=rb-4.0.3&auto=format&fit=crop&w=686&q=80',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=687&q=80'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Pink', 'Blue', 'White'],
    category: 'clothing',
    rating: 4.5,
    reviews: 128,
    inStock: true,
    features: ['100% Cotton', 'Machine Washable', 'Comfort Fit']
  },
  // Add more products as needed
]

export const categories = [
  {
    id: 'clothing',
    name: 'Clothing',
    description: 'Discover our latest fashion collection',
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1472&q=80',
    subcategories: ['Dresses', 'Tops', 'Bottoms', 'Outerwear']
  },
  // Add more categories
]