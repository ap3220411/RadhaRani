import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Products = ({ 
  title = "Featured Products", 
  subtitle = "", 
  products = [], 
  showViewAll = true,
  columns = 4,
  showFilters = false 
}) => {
  const [wishlistItems, setWishlistItems] = useState(new Set())
  const [quickViewProduct, setQuickViewProduct] = useState(null)

  const defaultProducts = [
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
      colors: ['#ec4899', '#3b82f6', '#10b981'],
      discount: 40
    },
    {
      id: 7,
      name: 'Designer Sunglasses',
      price: 1299,
      originalPrice: 1999,
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&auto=format&fit=crop&w=880&q=80',
      badge: 'Trending',
      badgeColor: 'bg-blue-500',
      rating: 4.4,
      reviews: 98,
      colors: ['#1f2937', '#92400e', '#374151']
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
      colors: ['#f472b6', '#06b6d4', '#f59e0b'],
      isBestSeller: true
    }
  ]

  const displayProducts = products.length > 0 ? products : defaultProducts

  const toggleWishlist = (productId) => {
    setWishlistItems(prev => {
      const newSet = new Set(prev)
      if (newSet.has(productId)) {
        newSet.delete(productId)
      } else {
        newSet.add(productId)
      }
      return newSet
    })
  }

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <i
        key={i}
        className={`fas fa-star ${
          i < Math.floor(rating) 
            ? 'text-yellow-400' 
            : i < rating 
              ? 'fas fa-star-half-alt text-yellow-400'
              : 'far fa-star text-gray-300'
        } text-sm`}
      ></i>
    ))
  }

  const getGridColumns = () => {
    const cols = {
      2: 'grid-cols-1 md:grid-cols-2',
      3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
      4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
      5: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'
    }
    return cols[columns] || cols[4]
  }

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-primary-200 rounded-full blur-3xl opacity-20 animate-float"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-secondary-200 rounded-full blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          {title && (
            <div className="relative inline-block">
              <h2 className="section-title text-gradient bg-gradient-to-r from-primary-600 to-secondary-600">
                {title}
              </h2>
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"></div>
            </div>
          )}
          {subtitle && (
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mt-6 leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        {/* Filters (Optional) */}
        {showFilters && (
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {['All', 'New Arrivals', 'Bestsellers', 'On Sale', 'Trending'].map((filter) => (
              <button
                key={filter}
                className="px-6 py-3 rounded-full font-semibold transition-all duration-300 bg-white text-gray-700 hover:bg-primary-600 hover:text-white shadow-lg hover:shadow-xl border border-gray-200 hover:border-primary-600"
              >
                {filter}
              </button>
            ))}
          </div>
        )}

        {/* Products Grid */}
        <div className={`grid ${getGridColumns()} gap-8`}>
          {displayProducts.map((product, index) => (
            <div 
              key={product.id}
              className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-3 border border-gray-100 overflow-hidden relative"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Product Image Container */}
              <div className="relative overflow-hidden">
                <Link to={`/product/${product.id}`} className="block">
                  <div className="aspect-product bg-gradient-to-br from-gray-100 to-gray-200 relative">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    
                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                </Link>

                {/* Badge */}
                {product.badge && (
                  <span className={`absolute top-4 left-4 ${product.badgeColor} text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg backdrop-blur-sm`}>
                    {product.badge}
                  </span>
                )}

                {/* Discount Tag */}
                {product.discount && (
                  <span className="absolute top-4 right-4 bg-gradient-to-r from-red-500 to-pink-500 text-white px-2 py-1 rounded-lg text-xs font-bold shadow-lg">
                    -{product.discount}%
                  </span>
                )}

                {/* Quick Actions */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0 space-y-2">
                  <button 
                    onClick={() => toggleWishlist(product.id)}
                    className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 hover:bg-red-50"
                  >
                    <i className={`${wishlistItems.has(product.id) ? 'fas fa-heart text-red-500' : 'far fa-heart text-gray-600'} transition-colors duration-300`}></i>
                  </button>
                  <button 
                    onClick={() => setQuickViewProduct(product)}
                    className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 hover:bg-blue-50"
                  >
                    <i className="fas fa-eye text-gray-600 hover:text-blue-600 transition-colors duration-300"></i>
                  </button>
                  <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 hover:bg-green-50">
                    <i className="fas fa-share-alt text-gray-600 hover:text-green-600 transition-colors duration-300"></i>
                  </button>
                </div>

                {/* Color Variants */}
                <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                  <div className="flex space-x-1">
                    {product.colors?.slice(0, 3).map((color, colorIndex) => (
                      <div
                        key={colorIndex}
                        className="w-3 h-3 rounded-full border border-white shadow-lg"
                        style={{ backgroundColor: color }}
                      ></div>
                    ))}
                    {product.colors?.length > 3 && (
                      <div className="w-3 h-3 rounded-full bg-gray-300 border border-white shadow-lg flex items-center justify-center">
                        <span className="text-xs text-gray-600">+{product.colors.length - 3}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                {/* Category & Rating */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-primary-600 bg-primary-50 px-2 py-1 rounded-full">
                    Fashion
                  </span>
                  <div className="flex items-center space-x-1">
                    {renderStars(product.rating)}
                    <span className="text-xs text-gray-500 ml-1">({product.reviews})</span>
                  </div>
                </div>

                {/* Product Name */}
                <Link to={`/product/${product.id}`}>
                  <h3 className="font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors duration-300 line-clamp-2 leading-tight">
                    {product.name}
                  </h3>
                </Link>

                {/* Price */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-gradient bg-gradient-to-r from-primary-600 to-secondary-600">
                      ₹{product.price.toLocaleString()}
                    </span>
                    {product.originalPrice && (
                      <span className="text-lg text-gray-500 line-through">
                        ₹{product.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                  {product.isBestSeller && (
                    <span className="text-xs font-semibold bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
                      🔥 Bestseller
                    </span>
                  )}
                </div>

                {/* Add to Cart Button */}
                {/* <button className="w-full bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg shadow-md group relative overflow-hidden">
                  <span className="relative z-10 flex items-center justify-center space-x-2">
                    <i className="fas fa-shopping-bag"></i>
                    <span>Add to Cart</span>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-700 to-secondary-700 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                </button> */}

                {/* Additional Info */}
                <div className="flex items-center justify-between mt-3 text-xs text-gray-500">
                  <span className="flex items-center space-x-1">
                    <i className="fas fa-shipping-fast"></i>
                    <span>Free Delivery</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <i className="fas fa-undo-alt"></i>
                    <span>30 Days Return</span>
                  </span>
                </div>
              </div>

              {/* Hover Effect Border */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary-200 rounded-3xl transition-all duration-500 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        {showViewAll && (
          <div className="text-center mt-16">
            <Link 
              to="/shop" 
              className="btn-primary inline-flex items-center space-x-3 px-8 py-4 text-lg group"
            >
              <span>Explore All Products</span>
              <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform duration-300"></i>
            </Link>
          </div>
        )}
      </div>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-2xl font-display font-bold text-gray-900">Quick View</h3>
                <button 
                  onClick={() => setQuickViewProduct(null)}
                  className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors duration-300"
                >
                  <i className="fas fa-times text-gray-600"></i>
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden">
                  <img 
                    src={quickViewProduct.image} 
                    alt={quickViewProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-4">
                  <h4 className="text-xl font-semibold text-gray-900">{quickViewProduct.name}</h4>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      {renderStars(quickViewProduct.rating)}
                    </div>
                    <span className="text-gray-500">({quickViewProduct.reviews} reviews)</span>
                  </div>
                  <div className="text-2xl font-bold text-primary-600">
                    ₹{quickViewProduct.price.toLocaleString()}
                    {quickViewProduct.originalPrice && (
                      <span className="text-lg text-gray-500 line-through ml-2">
                        ₹{quickViewProduct.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                  <p className="text-gray-600">
                    This beautiful product is perfect for your collection. High quality materials with excellent craftsmanship.
                  </p>
                  <Link 
                    to={`/product/${quickViewProduct.id}`}
                    className="block w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-xl text-center transition-colors duration-300"
                  >
                    View Full Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Products