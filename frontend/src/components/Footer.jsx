import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-white mt-16">
      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Matoshree Washing Center</h3>
            <p className="text-gray-300">Premium car washing services for your vehicle.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li><Link to="/services" className="hover:text-white transition-colors">Foam Wash</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Interior Cleaning</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Exterior Polish</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Pickup & Drop Wash</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <p className="text-gray-300">📞 +91 98765 43210</p>
            <p className="text-gray-300">📧 info@matoshreewashingcenter.com</p>
            <p className="text-gray-300">📍 7HF4+GQ2, Balwant College Rd, Sawarkar Nagar,
              Vita, Maharashtra 415311</p>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-4 pt-4 text-center text-gray-300">
          <p>&copy; {currentYear} Matoshree Washing Center. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
