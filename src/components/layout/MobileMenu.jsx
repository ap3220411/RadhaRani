import React from 'react'
import { Link } from 'react-router-dom'

const MobileMenu = ({ isOpen, onClose, navItems, currentPath }) => {
  // Enhanced navigation items with icons
  const enhancedNavItems = navItems.map(item => ({
    ...item,
    icon: 
      item.path === '/' ? 'fas fa-home' :
      item.path === '/shop' ? 'fas fa-shopping-bag' :
      item.path === '/categories' ? 'fas fa-th-large' :
      item.path === '/about' ? 'fas fa-info-circle' :
      'fas fa-envelope'
  }))

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Menu Panel */}
      <div className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 lg:hidden ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-primary-50 to-secondary-50">
          <Link to="/" onClick={onClose} className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
              <i className="fas fa-crown text-white"></i>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-display font-bold text-gray-900">Radharani</span>
              <span className="text-xs tracking-widest text-gray-600">ECOMMERCE</span>
            </div>
          </Link>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-white hover:bg-gray-100 rounded-xl flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl"
            aria-label="Close menu"
          >
            <i className="fas fa-times text-gray-600"></i>
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-6">
          <div className="space-y-2">
            {enhancedNavItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={`flex items-center space-x-4 py-4 px-4 rounded-xl transition-all duration-300 group ${
                  currentPath === item.path
                    ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-lg transform scale-105'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-primary-600 hover:translate-x-2'
                }`}
              >
                <i className={`${item.icon} w-5 text-center ${currentPath === item.path ? 'text-white' : 'text-primary-500'}`}></i>
                <span className="font-medium flex-1">{item.label}</span>
                {currentPath === item.path && (
                  <i className="fas fa-chevron-right text-sm opacity-70"></i>
                )}
              </Link>
            ))}
          </div>
        </nav>

        {/* Quick Actions */}
        <div className="px-6 pb-6">
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center space-x-2 py-3 px-4 bg-primary-50 text-primary-600 rounded-xl hover:bg-primary-100 transition-colors duration-300">
              <i className="fas fa-search"></i>
              <span className="font-medium text-sm">Search</span>
            </button>
            <button className="flex items-center justify-center space-x-2 py-3 px-4 bg-secondary-50 text-secondary-600 rounded-xl hover:bg-secondary-100 transition-colors duration-300">
              <i className="far fa-heart"></i>
              <span className="font-medium text-sm">Wishlist</span>
            </button>
          </div>
        </div>

        {/* Contact Info */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-200 bg-gray-50">
          <div className="space-y-4">
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-3 text-gray-700">
                <i className="fas fa-phone text-primary-500 w-4"></i>
                <span>+91 78986 47147</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-700">
                <i className="fas fa-envelope text-primary-500 w-4"></i>
                <span className="text-sm">Vishnukant148mishra@gmail.com</span>
              </div>
              <div className="flex items-start space-x-3 text-gray-700">
                <i className="fas fa-map-marker-alt text-primary-500 w-4 mt-0.5"></i>
                <span className="text-sm">61, Ambedkar Nagar, Indore 452011</span>
              </div>
            </div>
            
            {/* Social Links */}
            <div className="flex space-x-3 pt-3 border-t border-gray-200">
              {[
                { icon: 'fab fa-facebook-f', color: 'hover:bg-blue-600' },
                { icon: 'fab fa-instagram', color: 'hover:bg-pink-600' },
                { icon: 'fab fa-twitter', color: 'hover:bg-blue-400' },
                { icon: 'fab fa-pinterest', color: 'hover:bg-red-600' }
              ].map((social, index) => (
                <a
                  key={index}
                  href="#"
                  className={`w-8 h-8 bg-white rounded-lg flex items-center justify-center text-gray-600 shadow-sm transition-all duration-300 hover:text-white hover:scale-110 ${social.color}`}
                >
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default MobileMenu