import React, { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    setTimeout(() => {
      console.log('Form submitted:', formData)
      alert('Thank you for your message! We will get back to you within 24 hours.')
      setFormData({ name: '', email: '', subject: '', message: '' })
      setIsSubmitting(false)
    }, 1500)
  }

  const appInfo = {
    features: [
      {
        icon: 'fas fa-shipping-fast',
        title: 'Fast Delivery',
        description: 'Free shipping on orders above ₹1999'
      },
      {
        icon: 'fas fa-shield-alt',
        title: 'Secure Payment',
        description: '100% secure payment processing'
      },
      {
        icon: 'fas fa-undo-alt',
        title: 'Easy Returns',
        description: '30-day return policy'
      },
      {
        icon: 'fas fa-headset',
        title: '24/7 Support',
        description: 'Round-the-clock customer support'
      }
    ],
    stats: [
      { number: '50K+', label: 'Happy Customers' },
      { number: '4.9/5', label: 'Average Rating' },
      { number: '28', label: 'Cities Served' },
      { number: '10K+', label: 'Products Sold' }
    ],
    businessHours: [
      { day: 'Monday - Friday', time: '9:00 AM - 8:00 PM' },
      { day: 'Saturday', time: '10:00 AM - 6:00 PM' },
      { day: 'Sunday', time: '11:00 AM - 5:00 PM' }
    ]
  }

  return (
    <section className="py-20 bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            We're here to help you! Reach out to us through any of the following methods 
            or send us a message using the form below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information & App Info */}
          <div className="lg:col-span-1 space-y-8">
            {/* Contact Details */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
              <h3 className="text-2xl font-display font-bold text-gray-900 mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4 group">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <i className="fas fa-map-marker-alt text-white text-lg"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Store Address</h4>
                    <p className="text-gray-600 leading-relaxed">
                      61, Ambedkar Nagar Near Nariyalwala Shop LIG<br />
                      Indore, Madhya Pradesh 452011
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <i className="fas fa-phone text-white text-lg"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Phone Number</h4>
                    <a href="tel:+917898647147" className="text-gray-600 hover:text-primary-600 transition-colors duration-300">
                      +91 78986 47147
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <i className="fas fa-envelope text-white text-lg"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Email Address</h4>
                    <a href="mailto:Vishnukant148mishra@gmail.com" className="text-gray-600 hover:text-primary-600 transition-colors duration-300">
                      Vishnukant148mishra@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <i className="fas fa-file-invoice text-white text-lg"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Business Info</h4>
                    <p className="text-gray-600">GST: 23PDM9757K129</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-4">Follow Us</h4>
                <div className="flex space-x-3">
                  {[
                    { icon: 'fab fa-facebook-f', color: 'hover:bg-blue-600', url: '#' },
                    { icon: 'fab fa-instagram', color: 'hover:bg-pink-600', url: '#' },
                    { icon: 'fab fa-twitter', color: 'hover:bg-blue-400', url: '#' },
                    { icon: 'fab fa-pinterest', color: 'hover:bg-red-600', url: '#' },
                    { icon: 'fab fa-youtube', color: 'hover:bg-red-600', url: '#' }
                  ].map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      className={`w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 transition-all duration-300 hover:text-white hover:scale-110 ${social.color}`}
                    >
                      <i className={social.icon}></i>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-display font-bold mb-6">Business Hours</h3>
              <div className="space-y-4">
                {appInfo.businessHours.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b border-white/20 last:border-b-0">
                    <span className="font-medium">{schedule.day}</span>
                    <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                      {schedule.time}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-white/10 rounded-xl">
                <p className="text-sm text-center">
                  💫 <strong>24/7 Online Support</strong><br />
                  Our website is always open for shopping!
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form & App Features */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 mb-8">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-display font-bold text-gray-900 mb-3">Send Us a Message</h3>
                <p className="text-gray-600">
                  Have questions about our products or need assistance with your order? 
                  We'll get back to you within 24 hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="form-label">Your Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="form-input"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="form-label">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="form-input"
                      placeholder="Enter your email address"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="form-label">Subject</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="form-input"
                  >
                    <option value="">Select a subject</option>
                    <option value="product-inquiry">Product Inquiry</option>
                    <option value="order-support">Order Support</option>
                    <option value="return-exchange">Return & Exchange</option>
                    <option value="wholesale">Wholesale Inquiry</option>
                    <option value="partnership">Partnership</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="form-input resize-none"
                    placeholder="Tell us how we can help you..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-700 hover:to-secondary-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center space-x-2">
                      <div className="loading-spinner-sm"></div>
                      <span>Sending Message...</span>
                    </span>
                  ) : (
                    <span className="flex items-center justify-center space-x-2">
                      <i className="fas fa-paper-plane"></i>
                      <span>Send Message</span>
                    </span>
                  )}
                </button>
              </form>
            </div>

            {/* App Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {appInfo.features.map((feature, index) => (
                <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover-lift">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center flex-shrink-0">
                      <i className={`${feature.icon} text-white text-lg`}></i>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{feature.title}</h4>
                      <p className="text-gray-600 text-sm">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats Section */}
            <div className="mt-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-8 text-white">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                {appInfo.stats.map((stat, index) => (
                  <div key={index} className="space-y-2">
                    <div className="text-3xl font-bold text-white">{stat.number}</div>
                    <div className="text-white/80 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
              <div className="mt-6 text-center">
                <p className="text-white/90">
                  Trusted by thousands of customers across India for quality fashion and excellent service.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Support Section */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-display font-bold text-gray-900 mb-3">Need Immediate Help?</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              For urgent inquiries, feel free to call us directly or chat with our support team.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-primary-50 rounded-xl">
              <i className="fas fa-phone text-primary-600 text-2xl mb-3"></i>
              <h4 className="font-semibold text-gray-900 mb-2">Call Us</h4>
              <a href="tel:+917898647147" className="text-primary-600 hover:text-primary-700 font-semibold">
                +91 78986 47147
              </a>
            </div>
            
            <div className="text-center p-6 bg-secondary-50 rounded-xl">
              <i className="fas fa-comments text-secondary-600 text-2xl mb-3"></i>
              <h4 className="font-semibold text-gray-900 mb-2">Live Chat</h4>
              <button className="text-secondary-600 hover:text-secondary-700 font-semibold">
                Start Chat
              </button>
            </div>
            
            <div className="text-center p-6 bg-green-50 rounded-xl">
              <i className="fas fa-envelope text-green-600 text-2xl mb-3"></i>
              <h4 className="font-semibold text-gray-900 mb-2">Email Support</h4>
              <a href="mailto:Vishnukant148mishra@gmail.com" className="text-green-600 hover:text-green-700 font-semibold">
                Send Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact