import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const Sidebar = ({ isOpen, onClose }) => {
  const [expandedCategories, setExpandedCategories] = useState([])
  
  const categories = [
    {
      id: 'clothing',
      name: 'Clothing',
      icon: 'fas fa-tshirt',
      subcategories: ['Dresses', 'Tops', 'Bottoms', 'Outerwear']
    },
    {
      id: 'footwear',
      name: 'Footwear',
      icon: 'fas fa-shoe-prints',
      subcategories: ['Heels', 'Flats', 'Sneakers', 'Sandals']
    },
    {
      id: 'accessories',
      name: 'Accessories',
      icon: 'fas fa-gem',
      subcategories: ['Jewelry', 'Bags', 'Watches', 'Sunglasses']
    },
    {
      id: 'beauty',
      name: 'Beauty',
      icon: 'fas fa-palette',
      subcategories: ['Makeup', 'Skincare', 'Fragrance', 'Haircare']
    },
    {
      id: 'sale',
      name: 'Sale',
      icon: 'fas fa-tag',
      subcategories: ['Clearance', 'Seasonal Sale', 'Flash Deals']
    }
  ]

  const toggleCategory = (categoryId) => {
    setExpandedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    )
  }

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:z-50"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar Panel */}
      <div className={`fixed top-0 left-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-display font-bold text-gray-900">Categories</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <i className="fas fa-times text-gray-600 text-lg"></i>
          </button>
        </div>

        {/* Categories List */}
        <div className="p-4">
          <div className="space-y-2">
            {categories.map((category) => (
              <div key={category.id} className="border border-gray-200 rounded-lg">
                <button
                  onClick={() => toggleCategory(category.id)}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 rounded-lg transition-colors duration-200"
                >
                  <div className="flex items-center space-x-3">
                    <i className={`${category.icon} text-primary-500 w-5`}></i>
                    <span className="font-medium text-gray-900">{category.name}</span>
                  </div>
                  <i className={`fas fa-chevron-down text-gray-400 transition-transform duration-200 ${
                    expandedCategories.includes(category.id) ? 'rotate-180' : ''
                  }`}></i>
                </button>
                
                {expandedCategories.includes(category.id) && (
                  <div className="px-4 pb-3 space-y-2">
                    {category.subcategories.map((subcategory, index) => (
                      <Link
                        key={index}
                        to={`/shop?category=${category.id}&subcategory=${subcategory.toLowerCase()}`}
                        onClick={onClose}
                        className="block py-2 px-4 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-md transition-colors duration-200"
                      >
                        {subcategory}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Quick Links */}
          <div className="mt-8 p-4 bg-gradient-to-r from-primary-50 to-secondary-50 rounded-xl">
            <h3 className="font-semibold text-gray-900 mb-3">Quick Links</h3>
            <div className="space-y-2">
              <Link 
                to="/shop?filter=new" 
                onClick={onClose}
                className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors duration-200"
              >
                <i className="fas fa-star text-yellow-500"></i>
                <span>New Arrivals</span>
              </Link>
              <Link 
                to="/shop?filter=bestsellers" 
                onClick={onClose}
                className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors duration-200"
              >
                <i className="fas fa-fire text-red-500"></i>
                <span>Bestsellers</span>
              </Link>
              <Link 
                to="/shop?filter=trending" 
                onClick={onClose}
                className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors duration-200"
              >
                <i className="fas fa-chart-line text-green-500"></i>
                <span>Trending Now</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Sidebar