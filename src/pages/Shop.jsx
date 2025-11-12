import React, { useState } from 'react'
import Products from '../components/sections/Products'

const Shop = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('featured')
  const [priceRange, setPriceRange] = useState([0, 10000])
  const [showFilters, setShowFilters] = useState(false)

  const allProducts = [
    {
      id: 1,
      name: 'Floral Summer Dress with Elegant Design',
      price: 1499,
      originalPrice: 2499,
      image: 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?ixlib=rb-4.0.3&auto=format&fit=crop&w=686&q=80',
      badge: 'New',
      badgeColor: 'bg-green-500',
      rating: 4.5,
      reviews: 128,
      category: 'clothing',
      colors: ['#f472b6', '#60a5fa', '#ffffff'],
      isNew: true,
      isTrending: true
    },
    {
      id: 2,
      name: 'Designer Leather Handbag',
      price: 2999,
      originalPrice: 4999,
      image: 'https://images.unsplash.com/photo-1542295669297-4d352b042bca?ixlib=rb-4.0.3&auto=format&fit=crop&w=687&q=80',
      badge: 'Sale',
      badgeColor: 'bg-red-500',
      rating: 4.2,
      reviews: 89,
      category: 'accessories',
      colors: ['#000000', '#8b5cf6', '#dc2626'],
      discount: 40
    },
    {
      id: 3,
      name: 'Comfortable Running Sneakers',
      price: 1799,
      originalPrice: null,
      image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=764&q=80',
      badge: 'Popular',
      badgeColor: 'bg-purple-500',
      rating: 4.8,
      reviews: 256,
      category: 'footwear',
      colors: ['#1f2937', '#dc2626', '#2563eb'],
      isBestSeller: true
    },
    {
      id: 4,
      name: 'Elegant Pearl Jewelry Set',
      price: 3499,
      originalPrice: 4999,
      image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?ixlib=rb-4.0.3&auto=format&fit=crop&w=715&q=80',
      badge: 'Luxury',
      badgeColor: 'bg-yellow-500',
      rating: 4.6,
      reviews: 67,
      category: 'accessories',
      colors: ['#fef3c7', '#d1d5db', '#f9a8d4']
    },
    {
      id: 5,
      name: 'Evening Gown with Sequins',
      price: 3999,
      originalPrice: 5999,
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=687&q=80',
      badge: 'Premium',
      badgeColor: 'bg-pink-500',
      rating: 4.9,
      reviews: 203,
      category: 'clothing',
      colors: ['#1e40af', '#7e22ce', '#be123c'],
      isNew: true
    },
    {
      id: 6,
      name: 'Casual Cotton Tops Collection',
      price: 899,
      originalPrice: 1499,
      image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&auto=format&fit=crop&w=684&q=80',
      badge: 'Deal',
      badgeColor: 'bg-orange-500',
      rating: 4.3,
      reviews: 156,
      category: 'clothing',
      colors: ['#ec4899', '#3b82f6', '#10b981'],
      discount: 40
    },
    {
      id: 7,
      name: 'Premium Beauty Kit',
      price: 2499,
      originalPrice: 3499,
      image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?ixlib=rb-4.0.3&auto=format&fit=crop&w=687&q=80',
      badge: 'Popular',
      badgeColor: 'bg-blue-500',
      rating: 4.6,
      reviews: 98,
      category: 'beauty',
      colors: ['#ec4899', '#8b5cf6', '#06b6d4']
    },
    {
      id: 8,
      name: 'Summer Beach Wear Set',
      price: 1999,
      originalPrice: 2999,
      image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=880&q=80',
      badge: 'Bundle',
      badgeColor: 'bg-teal-500',
      rating: 4.7,
      reviews: 187,
      category: 'footwear',
      colors: ['#f472b6', '#06b6d4', '#f59e0b'],
      isBestSeller: true
    },
    {
      id: 9,
      name: 'Designer Sunglasses',
      price: 1299,
      originalPrice: 1999,
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&auto=format&fit=crop&w=880&q=80',
      badge: 'Trending',
      badgeColor: 'bg-indigo-500',
      rating: 4.4,
      reviews: 87,
      category: 'accessories',
      colors: ['#1f2937', '#92400e', '#374151']
    },
    {
      id: 10,
      name: 'Winter Jacket Collection',
      price: 3499,
      originalPrice: 4999,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=870&q=80',
      badge: 'New',
      badgeColor: 'bg-green-500',
      rating: 4.5,
      reviews: 134,
      category: 'clothing',
      colors: ['#1e40af', '#dc2626', '#000000']
    },
    {
      id: 11,
      name: 'Skincare Essentials',
      price: 1799,
      originalPrice: 2499,
      image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?ixlib=rb-4.0.3&auto=format&fit=crop&w=687&q=80',
      badge: 'Sale',
      badgeColor: 'bg-red-500',
      rating: 4.7,
      reviews: 203,
      category: 'beauty',
      colors: ['#f0abfc', '#a5f3fc', '#bbf7d0']
    },
    {
      id: 12,
      name: 'Sports Shoes Collection',
      price: 2299,
      originalPrice: 3299,
      image: 'https://images.unsplash.com/photo-1542295669297-4d352b042bca?ixlib=rb-4.0.3&auto=format&fit=crop&w=687&q=80',
      badge: 'Hot',
      badgeColor: 'bg-orange-500',
      rating: 4.6,
      reviews: 178,
      category: 'footwear',
      colors: ['#000000', '#dc2626', '#1e40af']
    }
  ]

  const filteredProducts = selectedCategory === 'all' 
    ? allProducts 
    : allProducts.filter(product => product.category === selectedCategory)

  const categories = [
    { id: 'all', name: 'All Products', icon: 'fas fa-grid', count: allProducts.length },
    { id: 'clothing', name: 'Clothing', icon: 'fas fa-tshirt', count: allProducts.filter(p => p.category === 'clothing').length },
    { id: 'footwear', name: 'Footwear', icon: 'fas fa-shoe-prints', count: allProducts.filter(p => p.category === 'footwear').length },
    { id: 'accessories', name: 'Accessories', icon: 'fas fa-gem', count: allProducts.filter(p => p.category === 'accessories').length },
    { id: 'beauty', name: 'Beauty', icon: 'fas fa-palette', count: allProducts.filter(p => p.category === 'beauty').length }
  ]

  const sortOptions = [
    { id: 'featured', name: 'Featured' },
    { id: 'newest', name: 'Newest First' },
    { id: 'price-low', name: 'Price: Low to High' },
    { id: 'price-high', name: 'Price: High to Low' },
    { id: 'rating', name: 'Highest Rated' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-400 to-secondary-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6">
              Shop Collection
            </h1>
            <p className="text-xl opacity-90 mb-8">
              Discover our exclusive collection of premium fashion and lifestyle products. 
              Curated with love for the modern woman.
            </p>
            <div className="flex items-center justify-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <i className="fas fa-shipping-fast"></i>
                <span>Free Shipping</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="fas fa-shield-alt"></i>
                <span>Secure Payment</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="fas fa-undo-alt"></i>
                <span>Easy Returns</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        {/* Header with Stats */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-2">
              {selectedCategory === 'all' ? 'All Products' : categories.find(c => c.id === selectedCategory)?.name}
            </h2>
            <p className="text-gray-600">
              Showing {filteredProducts.length} of {allProducts.length} products
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Sort Dropdown */}
            <div className="relative">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-xl px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent shadow-sm"
              >
                {sortOptions.map(option => (
                  <option key={option.id} value={option.id}>{option.name}</option>
                ))}
              </select>
              <i className="fas fa-chevron-down absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"></i>
            </div>

            {/* Filter Toggle Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden bg-white border border-gray-300 rounded-xl px-4 py-3 flex items-center space-x-2 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <i className="fas fa-filter text-gray-600"></i>
              <span>Filters</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className={`lg:w-80 flex-shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sticky top-24">
              {/* Categories */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  <i className="fas fa-th-large text-primary-500"></i>
                  <span>Categories</span>
                </h3>
                <div className="space-y-2">
                  {categories.map(category => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full flex items-center justify-between p-3 rounded-xl transition-all duration-300 group ${
                        selectedCategory === category.id
                          ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-lg'
                          : 'text-gray-700 hover:bg-gray-50 hover:text-primary-600'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <i className={`${category.icon} w-5 text-center ${selectedCategory === category.id ? 'text-white' : 'text-primary-500'}`}></i>
                        <span className="font-medium">{category.name}</span>
                      </div>
                      <span className={`text-sm px-2 py-1 rounded-full ${
                        selectedCategory === category.id 
                          ? 'bg-white/20 text-white' 
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {category.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  <i className="fas fa-tag text-primary-500"></i>
                  <span>Price Range</span>
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>₹{priceRange[0]}</span>
                    <span>₹{priceRange[1]}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="10000"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  />
                  <div className="flex space-x-2">
                    <button className="flex-1 bg-primary-500 hover:bg-primary-600 text-white py-2 px-4 rounded-lg transition-colors duration-300 text-sm font-medium">
                      Apply
                    </button>
                    <button 
                      onClick={() => setPriceRange([0, 10000])}
                      className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg transition-colors duration-300 text-sm font-medium"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                  <i className="fas fa-star text-primary-500"></i>
                  <span>Features</span>
                </h3>
                <div className="space-y-3">
                  {[
                    { label: 'New Arrivals', count: 4 },
                    { label: 'On Sale', count: 5 },
                    { label: 'Bestsellers', count: 3 },
                    { label: 'Trending', count: 6 }
                  ].map((feature, index) => (
                    <label key={index} className="flex items-center space-x-3 cursor-pointer group">
                      <input type="checkbox" className="w-4 h-4 text-primary-500 rounded focus:ring-primary-500" />
                      <span className="text-gray-700 group-hover:text-primary-600 transition-colors duration-300 flex-1">
                        {feature.label}
                      </span>
                      <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                        {feature.count}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            <Products 
              title=""
              products={filteredProducts}
              showViewAll={false}
              columns={3}
            />
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-8 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">{allProducts.length}+</div>
              <div className="text-white/80">Products</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">50K+</div>
              <div className="text-white/80">Happy Customers</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">4.9/5</div>
              <div className="text-white/80">Average Rating</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">28</div>
              <div className="text-white/80">Cities Served</div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Slider Styles */}
      <style jsx>{`
        .slider {
          background: linear-gradient(to right, #ec4899 0%, #ec4899 ${(priceRange[1] / 10000) * 100}%, #e5e7eb ${(priceRange[1] / 10000) * 100}%, #e5e7eb 100%);
        }
        
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #ec4899;
          cursor: pointer;
          border: 2px solid #ffffff;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
        }
        
        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #ec4899;
          cursor: pointer;
          border: 2px solid #ffffff;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </div>
  )
}

export default Shop