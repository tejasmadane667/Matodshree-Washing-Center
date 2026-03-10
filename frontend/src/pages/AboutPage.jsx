export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-gray-500 to-blue-300 text-white py-16">
        <div className="container">
          <h1 className="text-5xl font-bold mb-4">About CarWash Pro</h1>
          <p className="text-xl">Excellence in car washing and detailing services</p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="card">
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-gray-600 mb-4">
                To provide premium car washing and detailing services that exceed customer expectations while maintaining the highest standards of professionalism and customer satisfaction.
              </p>
              <p className="text-gray-600">
                We are committed to using eco-friendly products and sustainable practices in all our operations.
              </p>
            </div>

            <div className="card">
              <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
              <p className="text-gray-600 mb-4">
                To become the leading car washing service provider in the region, known for our exceptional quality, innovation, and customer-centric approach.
              </p>
              <p className="text-gray-600">
                We envision a future where every customer experiences the best car care service possible.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-gray-100 py-16">
        <div className="container">
          <h2 className="text-4xl font-bold text-center mb-12">Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { name: 'Ashish Gaikwad', experience: '6+ years' },
              { name: 'Shubham Gaikwad', experience: '6+ years' },
              { name: 'Yash Kadam', experience: '5+ years' },
              { name: 'Pratik Shitole', experience: '4+ years' }
            ].map((member, idx) => (
              <div key={idx} className="card text-center">
                <div className="text-6xl mb-4">👤</div>
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-blue-600 font-semibold mb-2">{member.position}</p>
                <p className="text-gray-600">{member.experience} of experience</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose Us</h2>
          <div className="space-y-6">
            <div className="card flex gap-6">
              <div className="text-4xl">✓</div>
              <div>
                <h3 className="text-2xl font-bold mb-2">15 Years of Experience</h3>
                <p className="text-gray-600">Serving thousands of satisfied customers with consistent quality and excellence.</p>
              </div>
            </div>

            <div className="card flex gap-6">
              <div className="text-4xl">✓</div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Professional Team</h3>
                <p className="text-gray-600">Trained professionals dedicated to delivering exceptional results.</p>
              </div>
            </div>

            <div className="card flex gap-6">
              <div className="text-4xl">✓</div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Eco-Friendly Products</h3>
                <p className="text-gray-600">We use environmentally safe and sustainable products for all our services.</p>
              </div>
            </div>

            <div className="card flex gap-6">
              <div className="text-4xl">✓</div>
              <div>
                <h3 className="text-2xl font-bold mb-2">Customer Satisfaction</h3>
                <p className="text-gray-600">Our commitment to excellence ensures 100% customer satisfaction guarantee.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
