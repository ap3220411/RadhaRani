import React from 'react'

const Features = () => {
  const features = [
    {
      icon: 'fas fa-shipping-fast',
      title: 'Free Shipping',
      description: 'Free delivery on orders above ₹1999 across India',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Secure Payment',
      description: '100% secure payment processing with encryption',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: 'fas fa-undo-alt',
      title: 'Easy Returns',
      description: '30-day return policy for all products',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: 'fas fa-headset',
      title: '24/7 Support',
      description: 'Round-the-clock customer support service',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: 'fas fa-gem',
      title: 'Premium Quality',
      description: 'Curated collection of high-quality products',
      color: 'from-yellow-500 to-amber-500'
    },
    {
      icon: 'fas fa-tag',
      title: 'Best Prices',
      description: 'Competitive pricing with regular discounts',
      color: 'from-indigo-500 to-purple-500'
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="section-title">Why Choose Us</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're committed to providing you with the best shopping experience, 
            from premium products to exceptional customer service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <i className={`${feature.icon} text-white text-2xl`}></i>
              </div>
              <h3 className="text-2xl font-display font-semibold text-gray-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="mt-16 text-center">
          <p className="text-gray-500 mb-8">Trusted by 50,000+ happy customers</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="text-3xl font-bold text-gray-300">★★★★★</div>
            <div className="h-8 w-px bg-gray-300"></div>
            <div className="flex items-center space-x-2 text-gray-500">
              <i className="fas fa-award text-yellow-500"></i>
              <span>Verified Seller</span>
            </div>
            <div className="h-8 w-px bg-gray-300"></div>
            <div className="flex items-center space-x-2 text-gray-500">
              <i className="fas fa-check-circle text-green-500"></i>
              <span>Quality Assured</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Features