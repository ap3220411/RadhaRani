import React from 'react'

const AboutPage = () => {
  return (
    <div className="pt-8 pb-16">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <section className="text-center py-16 bg-gradient-to-r from-primary to-secondary text-white rounded-3xl mb-16">
          <h1 className="text-5xl font-bold mb-6">About Radharani Ecommerce</h1>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            Your trusted partner in women's fashion and lifestyle shopping
          </p>
        </section>

        {/* Our Story */}
        <section className="mb-16">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" 
                alt="Our Story"
                className="rounded-2xl shadow-xl w-full h-auto"
              />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-4xl font-bold text-dark mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4 text-lg leading-relaxed">
                Founded with a vision to revolutionize online shopping for women, 
                Radharani Ecommerce has been at the forefront of bringing the latest 
                fashion trends to your doorstep since our inception.
              </p>
              <p className="text-gray-600 mb-4 text-lg leading-relaxed">
                We understand that every woman is unique, and her style should reflect 
                her personality. That's why we carefully curate our collections to offer 
                diverse styles that cater to different tastes and occasions.
              </p>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                Our journey began in Indore with a simple mission: to make quality fashion 
                accessible and affordable for every woman across India.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-light p-8 rounded-2xl">
              <div className="text-4xl text-primary mb-4">
                <i className="fas fa-bullseye"></i>
              </div>
              <h3 className="text-2xl font-bold text-dark mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To empower women through fashion by providing high-quality, trendy, and 
                affordable products that help them express their unique style with confidence 
                and grace.
              </p>
            </div>
            <div className="bg-light p-8 rounded-2xl">
              <div className="text-4xl text-primary mb-4">
                <i className="fas fa-eye"></i>
              </div>
              <h3 className="text-2xl font-bold text-dark mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To become India's most loved online fashion destination, known for our 
                exceptional quality, customer service, and commitment to making every 
                woman feel beautiful and confident.
              </p>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="mb-16">
          <h2 className="section-title">Why Choose Radharani Ecommerce</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-5xl text-primary mb-4">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3 className="text-xl font-bold text-dark mb-3">Quality Assurance</h3>
              <p className="text-gray-600">
                Every product undergoes strict quality checks to ensure you receive only the best.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-5xl text-primary mb-4">
                <i className="fas fa-shipping-fast"></i>
              </div>
              <h3 className="text-xl font-bold text-dark mb-3">Fast Delivery</h3>
              <p className="text-gray-600">
                Quick and reliable delivery across India with real-time order tracking.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-5xl text-primary mb-4">
                <i className="fas fa-headset"></i>
              </div>
              <h3 className="text-xl font-bold text-dark mb-3">24/7 Support</h3>
              <p className="text-gray-600">
                Our customer support team is always ready to assist you with any queries.
              </p>
            </div>
          </div>
        </section>

        {/* Business Info */}
        <section className="bg-primary text-white rounded-2xl p-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Business Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <i className="fas fa-map-marker-alt text-2xl mb-3"></i>
              <h3 className="text-xl font-semibold mb-2">Address</h3>
              <p>61, Ambedkar Nagar Near Nariyalwala Shop LIG, Indore 452011</p>
            </div>
            <div>
              <i className="fas fa-phone text-2xl mb-3"></i>
              <h3 className="text-xl font-semibold mb-2">Contact</h3>
              <p>+91 78986 47147</p>
              <p>Vishnukant148mishra@gmail.com</p>
            </div>
            <div>
              <i className="fas fa-file-invoice text-2xl mb-3"></i>
              <h3 className="text-xl font-semibold mb-2">GST Number</h3>
              <p>23PDM9757K129</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default AboutPage