import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const Header = ({ onMenuClick }) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { path: '/', label: 'Home', icon: 'fas fa-home' },
    { path: '/shop', label: 'Shop', icon: 'fas fa-shopping-bag' },
    { path: '/categories', label: 'Categories', icon: 'fas fa-th-large' },
    { path: '/about', label: 'About', icon: 'fas fa-info-circle' },
    { path: '/contact', label: 'Contact', icon: 'fas fa-envelope' },
  ]

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen)
  }

  const closeSidebar = () => {
    setIsSidebarOpen(false)
  }

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white text-center py-2 px-4 text-sm">
        🎉 Free shipping on orders above ₹1999! Limited time offer.
      </div>

      {/* Main Header */}
      <header className={`sticky top-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-2xl py-2' 
          : 'bg-transparent py-4'
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Left Section - Menu Button & Logo */}
            <div className="flex items-center space-x-4">
              {/* Menu Button */}
              <button
                onClick={toggleSidebar}
                className={`p-2 block md:hidden rounded-lg transition-all duration-300 ${
                  isScrolled 
                    ? 'text-gray-700 hover:bg-gray-100 hover:text-primary-600' 
                    : 'text-white hover:bg-white/10 hover:text-primary-200'
                }`}
                aria-label="Open menu"
              >
                <i className="fas fa-bars text-xl"></i>
              </button>

              {/* Logo */}
              <Link 
                to="/" 
                className="flex items-center space-x-3 group"
              >
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
                    <i className="fas fa-crown text-white text-xl"></i>
                  </div>
                  <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
                </div>
                <div className="flex flex-col">
                  <span className={`text-2xl font-display font-bold transition-colors duration-300 ${
                    isScrolled ? 'text-gray-900' : 'text-gray-900'
                  }`}>
                    Radharani
                  </span>
                  <span className={`text-xs tracking-widest transition-colors duration-300 ${
                    isScrolled ? 'text-gray-600' : 'text-gray-900'
                  }`}>
                    ECOMMERCE
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation - Hidden on mobile/tablet */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative font-medium transition-all duration-300 ${
                    location.pathname === item.path
                      ? 'text-primary-600'
                      : isScrolled 
                        ? 'text-gray-700 hover:text-primary-600' 
                        : ' hover:text-primary-200'
                  }`}
                >
                  {item.label}
                  {location.pathname === item.path && (
                    <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"></span>
                  )}
                </Link>
              ))}
            </nav>

            {/* Search and Actions */}
            <div className="flex items-center space-x-4">
              {/* Search Button */}
              <button 
                className={`p-2 rounded-full transition-all duration-300 ${
                  isScrolled 
                    ? 'text-gray-700 hover:bg-gray-100 hover:text-primary-600' 
                    : 'text-white hover:bg-white/10 hover:text-primary-200'
                }`}
                aria-label="Search"
              >
                <i className="fas fa-search text-lg"></i>
              </button>
              
              {/* Wishlist Button */}
              <button 
                className={`p-2 rounded-full transition-all duration-300 ${
                  isScrolled 
                    ? 'text-gray-700 hover:bg-gray-100 hover:text-primary-600' 
                    : 'text-white hover:bg-white/10 hover:text-primary-200'
                }`}
                aria-label="Wishlist"
              >
                <i className="far fa-heart text-lg"></i>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed h-[98vh] overflow-y-scroll top-0 left-0 w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full '
      }`}>
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-primary-50 to-secondary-50">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
              <i className="fas fa-crown text-white"></i>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-display font-bold text-gray-900">Radharani</span>
              <span className="text-xs tracking-widest text-gray-600">ECOMMERCE</span>
            </div>
          </div>
          <button
            onClick={closeSidebar}
            className="w-10 h-10 bg-white hover:bg-gray-100 rounded-xl flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl"
            aria-label="Close sidebar"
          >
            <i className="fas fa-times text-gray-600"></i>
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-6">
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 px-2">Navigation</h3>
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={closeSidebar}
                className={`flex items-center space-x-4 py-4 px-4 rounded-xl transition-all duration-300 group ${
                  location.pathname === item.path
                    ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-lg transform scale-105'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-primary-600 hover:translate-x-2'
                }`}
              >
                <i className={`${item.icon} w-5 text-center ${location.pathname === item.path ? 'text-white' : 'text-primary-500'}`}></i>
                <span className="font-medium flex-1">{item.label}</span>
                {location.pathname === item.path && (
                  <i className="fas fa-chevron-right text-sm opacity-70"></i>
                )}
              </Link>
            ))}
          </div>
        </nav>

        {/* Quick Links */}
        {/* <div className="px-6 pb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 px-2">Quick Links</h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center space-x-2 py-3 px-4 bg-primary-50 text-primary-600 rounded-xl hover:bg-primary-100 transition-colors duration-300">
              <i className="fas fa-search"></i>
              <span className="font-medium text-sm">Search</span>
            </button>
            <button className="flex items-center justify-center space-x-2 py-3 px-4 bg-secondary-50 text-secondary-600 rounded-xl hover:bg-secondary-100 transition-colors duration-300">
              <i className="far fa-heart"></i>
              <span className="font-medium text-sm">Wishlist</span>
            </button>
            <button className="flex items-center justify-center space-x-2 py-3 px-4 bg-green-50 text-green-600 rounded-xl hover:bg-green-100 transition-colors duration-300">
              <i className="fas fa-user"></i>
              <span className="font-medium text-sm">Account</span>
            </button>
            <button className="flex items-center justify-center space-x-2 py-3 px-4 bg-purple-50 text-purple-600 rounded-xl hover:bg-purple-100 transition-colors duration-300">
              <i className="fas fa-shopping-cart"></i>
              <span className="font-medium text-sm">Cart</span>
            </button>
          </div>
        </div> */}

        {/* Contact Info */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-200 bg-gray-50">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Info</h3>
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
          <div className="flex space-x-3 pt-4 mt-4 border-t border-gray-200">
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
    </>
  )
}

export default Header