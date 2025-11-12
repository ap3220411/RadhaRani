import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerSections = [
    {
      title: 'Shop',
      links: [
        { name: 'New Arrivals', path: '/shop?filter=new' },
        { name: 'Bestsellers', path: '/shop?filter=bestsellers' },
        { name: 'Sale', path: '/shop?category=sale' },
        { name: 'Collections', path: '/categories' },
        { name: 'Gift Cards', path: '/gift-cards' },
      ]
    },
    {
      title: 'Customer Service',
      links: [
        { name: 'Contact Us', path: '/contact' },
        { name: 'Shipping Policy', path: '/shipping' },
        { name: 'Returns & Exchanges', path: '/returns' },
        { name: 'Size Guide', path: '/size-guide' },
        { name: 'FAQ', path: '/faq' },
      ]
    },
    {
      title: 'About',
      links: [
        { name: 'Our Story', path: '/about' },
        { name: 'Careers', path: '/careers' },
        { name: 'Press', path: '/press' },
        { name: 'Sustainability', path: '/sustainability' },
        { name: 'Blog', path: '/blog' },
      ]
    },
    {
      title: 'Legal',
      links: [
        { name: 'Privacy Policy', path: '/privacy' },
        { name: 'Terms of Service', path: '/terms' },
        { name: 'Cookie Policy', path: '/cookies' },
        { name: 'Accessibility', path: '/accessibility' },
      ]
    }
  ]

  const socialLinks = [
    { icon: 'fab fa-facebook-f', url: '#', color: 'hover:text-blue-600' },
    { icon: 'fab fa-instagram', url: '#', color: 'hover:text-pink-600' },
    { icon: 'fab fa-twitter', url: '#', color: 'hover:text-blue-400' },
    { icon: 'fab fa-pinterest', url: '#', color: 'hover:text-red-600' },
    { icon: 'fab fa-youtube', url: '#', color: 'hover:text-red-600' },
  ]

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 pt-16 pb-8">
        {/* Top Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Brand Section */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-14 h-14 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
                <i className="fas fa-crown text-white text-2xl"></i>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-display font-bold">Radharani</span>
                <span className="text-sm tracking-widest text-gray-300">ECOMMERCE</span>
              </div>
            </Link>
            <p className="text-gray-300 text-lg leading-relaxed max-w-md">
              Your premier destination for women's fashion and lifestyle. We bring you the latest 
              trends with quality and style that empower your unique personality.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  className={`w-12 h-12 bg-gray-700 rounded-xl flex items-center justify-center transition-all duration-300 hover:bg-primary-500 hover:scale-110 ${social.color}`}
                >
                  <i className={`${social.icon} text-lg`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="bg-gradient-to-r from-primary-500/10 to-secondary-500/10 rounded-2xl p-8 border border-white/10">
            <h3 className="text-2xl font-display font-bold mb-4">Stay in Style</h3>
            <p className="text-gray-300 mb-6">
              Subscribe to get updates on new arrivals, special offers, and style inspiration.
            </p>
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <button className="bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Links Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {footerSections.map((section, index) => (
            <div key={index} className="space-y-4">
              <h4 className="text-lg font-semibold text-white mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      to={link.path}
                      className="text-gray-300 hover:text-primary-300 transition-colors duration-200 flex items-center space-x-2 group"
                    >
                      <i className="fas fa-chevron-right text-xs text-primary-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></i>
                      <span>{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact & Business Info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 py-8 border-t border-gray-700">
          <div className="space-y-4">
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center space-x-3">
                <i className="fas fa-phone text-primary-400"></i>
                <span>+91 78986 47147</span>
              </div>
              <div className="flex items-center space-x-3">
                <i className="fas fa-envelope text-primary-400"></i>
                <span>Vishnukant148mishra@gmail.com</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-lg font-semibold mb-4">Address</h4>
            <div className="flex items-start space-x-3 text-gray-300">
              <i className="fas fa-map-marker-alt text-primary-400 mt-1"></i>
              <span>61, Ambedkar Nagar Near Nariyalwala Shop LIG, Indore 452011</span>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-lg font-semibold mb-4">Business</h4>
            <div className="flex items-center space-x-3 text-gray-300">
              <i className="fas fa-file-invoice text-primary-400"></i>
              <span>GST NO: 23PDM9757K129</span>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="border-t border-gray-700 pt-8">
          <h4 className="text-lg font-semibold mb-4 text-center">We Accept</h4>
          <div className="flex justify-center items-center space-x-6 text-2xl text-gray-400">
            <i className="fab fa-cc-visa hover:text-blue-600 transition-colors duration-200"></i>
            <i className="fab fa-cc-mastercard hover:text-red-600 transition-colors duration-200"></i>
            <i className="fab fa-cc-paypal hover:text-blue-400 transition-colors duration-200"></i>
            <i className="fab fa-cc-apple-pay hover:text-gray-800 transition-colors duration-200"></i>
            <i className="fab fa-google-pay hover:text-blue-500 transition-colors duration-200"></i>
            <i className="fas fa-university hover:text-green-600 transition-colors duration-200"></i>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {currentYear} Radharani Ecommerce. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <span>Made with <i className="fas fa-heart text-primary-500 mx-1"></i> in India</span>
              <span>•</span>
              <span>Proudly serving customers nationwide</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer