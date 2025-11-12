import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import Products from '../components/sections/Products'

const CategoryPage = () => {
  const { categoryId } = useParams()
  const [sortBy, setSortBy] = useState('newest')
  const [priceRange, setPriceRange] = useState([0, 10000])

  const categories = {
    clothing: {
      name: 'Clothing',
      description: 'Discover our latest fashion collection',
      image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1472&q=80'
    },
    footwear: {
      name: 'Footwear',
      description: 'Step out in style with our shoe collection',
      image: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80'
    },
    accessories: {
      name: 'Accessories',
      description: 'Complete your look with our accessories',
      image: 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1476&q=80'
    },
    beauty: {
      name: 'Beauty',
      description: 'Enhance your natural beauty',
      image: 'https://images.unsplash.com/photo-1556227834-09f1de7a7bfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80'
    }
  }

  const currentCategory = categories[categoryId] || {
    name: 'All Categories',
    description: 'Browse our complete collection',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80'
  }

  const categoryProducts = [
    // Sample products - in real app, this would come from an API
    {
      id: 1,
      name: 'Floral Summer Dress',
      price: 1499,
      originalPrice: 2499,
      image: 'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?ixlib=rb-4.0.3&auto=format&fit=crop&w=686&q=80',
      badge: 'New',
      rating: 4.5,
      category: 'clothing'
    },
    // Add more products as needed
  ]

  return (
    <div className="pt-8 pb-16">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-primary-600 transition-colors">Home</Link>
          <i className="fas fa-chevron-right text-xs"></i>
          <Link to="/categories" className="hover:text-primary-600 transition-colors">Categories</Link>
          <i className="fas fa-chevron-right text-xs"></i>
          <span className="text-gray-900">{currentCategory.name}</span>
        </nav>

        {/* Category Header */}
        <div className="relative h-96 rounded-3xl overflow-hidden mb-12">
          <img 
            src={currentCategory.image} 
            alt={currentCategory.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent flex items-center">
            <div className="text-white p-12 max-w-2xl">
              <h1 className="text-5xl md:text-6xl font-display font-bold mb-4">
                {currentCategory.name}
              </h1>
              <p className="text-xl opacity-90">
                {currentCategory.description}
              </p>
            </div>
          </div>
        </div>

        {/* Filters and Sorting */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4">
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">Filter by:</span>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
          
          <div className="text-gray-600">
            Showing {categoryProducts.length} products
          </div>
        </div>

        {/* Products Grid */}
        <Products 
          title=""
          products={categoryProducts}
        />

        {/* Category Navigation */}
        <div className="mt-16">
          <h3 className="text-2xl font-display font-bold text-center mb-8">Explore More Categories</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Object.entries(categories).map(([id, category]) => (
              <Link
                key={id}
                to={`/category/${id}`}
                className="group block text-center"
              >
                <div className="relative h-48 rounded-2xl overflow-hidden mb-4">
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300"></div>
                </div>
                <h4 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                  {category.name}
                </h4>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CategoryPage