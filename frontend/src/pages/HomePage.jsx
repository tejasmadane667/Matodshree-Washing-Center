import { Link } from 'react-router-dom';

const FEATURED_SERVICES = [
  {
    id: 1,
    title: 'Exterior Car Wash',
    description: 'Complete exterior cleaning with water and shampoo to make your car shine.',
    icon: '🚗',
    image: '/images/exterior.avif'
  },
  {
    id: 2,
    title: 'Interior Cleaning',
    description: 'Deep cleaning of seats, dashboard, and car cabin for a spotless interior.',
    icon: '✨',
    image: '/images/interior.avif'
  },
  {
    id: 3,
    title: 'Foam Wash',
    description: 'Thick foam wash that securely lifts dirt and protects your vehicle paint.',
    icon: '💦',
    image: '/images/gallery3.jpg'
  }
];

export default function HomePage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white py-32 overflow-hidden shadow-2xl">
        <div className="absolute inset-0 z-0 opacity-40 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-700 via-slate-900 to-black"></div>
        <img src="/images/carimg1.avif" alt="Premium Car Wash" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-30" />
        <div className="absolute top-0 right-0 p-10 transform translate-x-1/2 -translate-y-1/2">
          <div className="h-96 w-96 rounded-full bg-blue-500/20 blur-3xl animate-pulse"></div>
        </div>

        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 backdrop-blur-sm text-sm font-bold tracking-widest uppercase">
            Transform Your Vehicle
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200">
            Premium Car Washing
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-slate-300 max-w-2xl mx-auto font-medium leading-relaxed">
            Professional detailing and superior clean for your vehicle. Book an appointment today and experience perfection.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/services" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-full px-10 py-4 text-lg font-bold shadow-lg shadow-blue-500/30 transition-all hover:scale-105">
              Book Appointment
            </Link>
            <Link to="/contact" className="bg-white/10 hover:bg-white/20 backdrop-blur border border-white/20 text-white rounded-full px-10 py-4 text-lg font-bold transition-all hover:scale-105">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-white relative z-20 -mt-10 rounded-t-[3rem] shadow-[-10px_-10px_30px_rgba(0,0,0,0.05)]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">Our Services</h2>
            <div className="h-1.5 w-24 bg-blue-600 mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto font-medium">Explore some of our most popular car care services designed to keep your vehicle looking brand new.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {FEATURED_SERVICES.map((service) => (
              <div key={service.id} className="group bg-slate-50 rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-slate-100 flex flex-col transform hover:-translate-y-2">
                <div className="relative h-56 overflow-hidden">
                  <div className="absolute inset-0 bg-blue-900/20 group-hover:bg-transparent transition-all z-10"></div>
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }} />
                  <div className="absolute bottom-4 right-4 bg-white h-12 w-12 rounded-full flex items-center justify-center text-2xl shadow-lg z-20">
                    {service.icon}
                  </div>
                </div>
                <div className="p-8 flex-1 flex flex-col items-center">
                  <h3 className="text-2xl font-bold mb-3 text-slate-900 text-center">{service.title}</h3>
                  <p className="text-slate-600 mb-8 font-medium leading-relaxed text-center flex-1">{service.description}</p>
                  <Link to="/services" className="mt-auto block w-full text-center bg-slate-100 group-hover:bg-blue-600 text-slate-700 group-hover:text-white rounded-xl px-6 py-3.5 font-bold transition-colors">
                    View Options →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-slate-900 text-white py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold mb-4 tracking-tight text-white">Why Choose Matoshree Washing Center</h2>
            <div className="h-1.5 w-24 bg-blue-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: '⭐', title: 'Top Rated', desc: 'Consistently 5-star rated by our happy customers' },
              { icon: '🛡️', title: 'Trusted Care', desc: 'Secure and careful handling of your beloved vehicle' },
              { icon: '⏱️', title: 'Quick Turnaround', desc: 'Rapid, effective washes without compromising quality' },
              { icon: '💎', title: 'Premium Products', desc: 'We strictly use industry-leading eco-friendly chemicals' }
            ].map((item, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 backdrop-blur-sm rounded-3xl p-8 text-center hover:bg-white/10 transition-colors">
                <div className="text-5xl mb-6">{item.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-white">{item.title}</h3>
                <p className="text-slate-400 font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-blue-900 to-indigo-300 text-white relative overflow-hidden">
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">Ready to Give Your Car a Spa Day?</h2>
          <p className="text-xl md:text-2xl mb-10 text-blue-100 max-w-2xl mx-auto">Book your premium wash today and drive away with an unmatched shine.</p>
          <Link to="/services" className="bg-white text-blue-700 rounded-full px-12 py-5 text-xl font-extrabold shadow-2xl hover:bg-slate-50 hover:scale-105 transition-all inline-block">
            Book Service Now
          </Link>
        </div>
      </section>
    </div>
  );
}
