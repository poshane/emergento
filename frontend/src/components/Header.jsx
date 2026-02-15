import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, MapPin, Menu, X, Fish } from 'lucide-react';
import { Button } from './ui/button';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Freshwater Fish', path: '/fish' },
    { name: 'Live Plants', path: '/plants' },
    { name: 'Tank Setup', path: '/tank-setup' },
    { name: 'Reptiles & Pets', path: '/reptiles' },
    { name: 'Contact', path: '/contact' }
  ];

  const handleCallNow = () => {
    window.location.href = 'tel:+16469984707';
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white shadow-lg' 
            : 'bg-white/95 backdrop-blur-sm'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-600 to-teal-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Fish className="w-7 h-7 text-white" />
              </div>
              <div className="hidden sm:block">
                <div className="text-xl font-bold text-slate-900">The Pet Store</div>
                <div className="text-xs text-slate-600">East Harlem, NYC</div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    isActive(link.path)
                      ? 'bg-cyan-600 text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Desktop CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <Button
                onClick={handleCallNow}
                className="bg-cyan-600 hover:bg-cyan-700 text-white"
              >
                <Phone className="w-4 h-4 mr-2" />
                Call Now
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 shadow-lg">
            <div className="container mx-auto px-4 py-4">
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                      isActive(link.path)
                        ? 'bg-cyan-600 text-white'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
              <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-slate-200">
                <Button
                  onClick={handleCallNow}
                  className="w-full bg-cyan-600 hover:bg-cyan-700 text-white"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call (646) 998-4707
                </Button>
                <Button
                  onClick={() => {
                    window.open('https://maps.google.com/?q=1954+3rd+Ave,+New+York,+NY+10029', '_blank');
                    setIsMobileMenuOpen(false);
                  }}
                  variant="outline"
                  className="w-full"
                >
                  <MapPin className="w-4 h-4 mr-2" />
                  Get Directions
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Spacer to prevent content from hiding under fixed header */}
      <div className="h-20"></div>

      {/* Mobile Sticky Call Button */}
      <div className="lg:hidden fixed bottom-6 right-6 z-50">
        <Button
          onClick={handleCallNow}
          size="lg"
          className="w-14 h-14 rounded-full bg-cyan-600 hover:bg-cyan-700 text-white shadow-2xl hover:scale-110 transition-all duration-300 p-0"
        >
          <Phone className="w-6 h-6" />
        </Button>
      </div>
    </>
  );
};

export default Header;
