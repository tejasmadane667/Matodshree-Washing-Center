import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
  const { isAuthenticated, user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
    navigate('/');
  };

  const NavLinks = ({ onClick }) => (
    <>
      <Link to="/" onClick={onClick} className="text-navtext font-medium hover:text-primary transition block py-2 md:py-0 w-full text-center md:text-left">Home</Link>
      <Link to="/services" onClick={onClick} className="text-navtext font-medium hover:text-primary transition block py-2 md:py-0 w-full text-center md:text-left">Services</Link>
      <Link to="/gallery" onClick={onClick} className="text-navtext font-medium hover:text-primary transition block py-2 md:py-0 w-full text-center md:text-left">Gallery</Link>
      <Link to="/about" onClick={onClick} className="text-navtext font-medium hover:text-primary transition block py-2 md:py-0 w-full text-center md:text-left">About</Link>
      <Link to="/contact" onClick={onClick} className="text-navtext font-medium hover:text-primary transition block py-2 md:py-0 w-full text-center md:text-left">Contact</Link>
    </>
  );

  return (
    <header className="bg-navbar shadow-md sticky top-0 z-50 border-b border-border">
      <nav className="container mx-auto py-3 px-4">
        <div className="flex justify-between items-center">
          {/* Logo & Brand */}
          <div className="flex items-center gap-2 sm:gap-3 z-50">
            <Link to="/" onClick={() => setIsMenuOpen(false)}>
              <img src="/images/logo.png" alt="Matoshree Logo" className="h-8 w-8 sm:h-10 sm:w-10 rounded-full shadow" />
            </Link>
            <Link to="/" onClick={() => setIsMenuOpen(false)}>
              <span className="text-lg sm:text-2xl font-extrabold text-primary tracking-tight whitespace-nowrap">Matoshree Washing</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex gap-8">
              <NavLinks onClick={() => { }} />
            </div>

            <div className="flex gap-3 items-center ml-4 pl-4 border-l border-border">
              {isAuthenticated ? (
                <>
                  <span className="text-navtext text-sm font-semibold mr-2">{user?.name}</span>
                  {user?.role === 'admin' && (
                    <Link to="/admin" className="bg-secondary text-white rounded px-3 py-1.5 text-sm font-semibold hover:bg-primary transition shadow-sm">Dashboard</Link>
                  )}
                  {user?.role === 'customer' && (
                    <Link to="/bookings" className="bg-secondary text-white rounded px-3 py-1.5 text-sm font-semibold hover:bg-primary transition shadow-sm">My Bookings</Link>
                  )}
                  <button onClick={handleLogout} className="border-2 border-primary text-primary rounded px-3 py-1 text-sm font-semibold hover:bg-primary hover:text-white transition">Logout</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="bg-secondary text-white rounded px-5 py-2 font-semibold hover:bg-primary transition shadow-sm">Login</Link>
                  <Link to="/register" className="border-2 border-primary text-primary rounded px-5 py-1.5 font-semibold hover:bg-primary hover:text-white transition">Register</Link>
                </>
              )}
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center z-50">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-primary hover:text-secondary focus:outline-none p-2"
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drodown overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-navbar border-t border-border overflow-hidden absolute w-full shadow-lg"
          >
            <div className="flex flex-col items-center py-4 px-6 gap-4">
              <NavLinks onClick={() => setIsMenuOpen(false)} />

              <div className="w-full h-px bg-border my-2 block"></div>

              {isAuthenticated ? (
                <div className="flex flex-col w-full gap-3 items-center">
                  <span className="text-navtext font-bold mb-1 border-b border-border pb-2 w-full text-center">Hi, {user?.name}</span>
                  {user?.role === 'admin' && (
                    <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="bg-secondary text-white rounded-lg px-4 py-3 text-sm font-bold shadow-md hover:bg-primary transition w-full text-center">Admin Dashboard</Link>
                  )}
                  {user?.role === 'customer' && (
                    <Link to="/bookings" onClick={() => setIsMenuOpen(false)} className="bg-secondary text-white rounded-lg px-4 py-3 text-sm font-bold shadow-md hover:bg-primary transition w-full text-center">My Bookings</Link>
                  )}
                  <button onClick={handleLogout} className="border-2 border-primary text-primary rounded-lg px-4 py-3 font-bold hover:bg-primary hover:text-white transition w-full text-center">Logout</button>
                </div>
              ) : (
                <div className="flex flex-col w-full gap-3">
                  <Link to="/login" onClick={() => setIsMenuOpen(false)} className="bg-secondary text-white rounded-lg px-5 py-3 font-bold shadow-md hover:bg-primary transition text-center text-lg w-full">Login</Link>
                  <Link to="/register" onClick={() => setIsMenuOpen(false)} className="border-2 border-primary text-primary rounded-lg px-5 py-3 font-bold hover:bg-primary hover:text-white transition text-center text-lg w-full">Create Account</Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
