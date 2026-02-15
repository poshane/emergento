import React from 'react';
import { Link } from 'react-router-dom';
import { Fish, Phone, MapPin, Mail, Clock, Facebook, Instagram } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Freshwater Fish', path: '/fish' },
    { name: 'Live Plants', path: '/plants' },
    { name: 'Tank Setup', path: '/tank-setup' },
    { name: 'Reptiles & Pets', path: '/reptiles' },
    { name: 'Contact', path: '/contact' }
  ];

  const storeHours = [
    { days: 'Monday - Saturday', hours: '10:00 AM - 7:00 PM' },
    { days: 'Sunday', hours: '11:00 AM - 5:00 PM' }
  ];

  return (
    <footer className="bg-slate-900 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-600 to-teal-600 rounded-lg flex items-center justify-center">
                <Fish className="w-7 h-7 text-white" />
              </div>
              <div>
                <div className="text-xl font-bold">The Pet Store</div>
                <div className="text-sm text-slate-400">East Harlem, NYC</div>
              </div>
            </div>
            <p className="text-slate-400 mb-4">
              Your trusted neighborhood pet store specializing in freshwater fish, aquarium supplies, and expert care advice.
            </p>
            <div className="flex items-center gap-2 text-amber-400">
              <span className="text-2xl">★★★★</span>
              <span className="text-sm">4.4 • 320+ Reviews</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="text-slate-400 hover:text-cyan-400 transition-colors duration-200 inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Store Hours Column */}
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Store Hours
            </h3>
            <ul className="space-y-3">
              {storeHours.map((schedule, index) => (
                <li key={index} className="text-slate-400">
                  <div className="font-semibold text-white">{schedule.days}</div>
                  <div className="text-sm">{schedule.hours}</div>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-lg font-bold mb-4">Get In Touch</h3>
            <ul className="space-y-3">
              <li>
                <a 
                  href="https://maps.google.com/?q=1954+3rd+Ave,+New+York,+NY+10029"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 text-slate-400 hover:text-cyan-400 transition-colors duration-200"
                >
                  <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>1954 3rd Ave<br />New York, NY 10029</span>
                </a>
              </li>
              <li>
                <a 
                  href="tel:+16469984707"
                  className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors duration-200"
                >
                  <Phone className="w-5 h-5 flex-shrink-0" />
                  <span>(646) 998-4707</span>
                </a>
              </li>
              <li>
                <a 
                  href="mailto:info@thepetstoreeharlem.com"
                  className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors duration-200"
                >
                  <Mail className="w-5 h-5 flex-shrink-0" />
                  <span>info@thepetstoreeharlem.com</span>
                </a>
              </li>
            </ul>

            {/* Social Media */}
            <div className="mt-6">
              <h4 className="text-sm font-semibold mb-3">Follow Us</h4>
              <div className="flex gap-3">
                <a 
                  href="#" 
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-cyan-600 transition-colors duration-200"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-cyan-600 transition-colors duration-200"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm text-center md:text-left">
              © {currentYear} The Pet Store. All rights reserved.
            </p>
            <p className="text-slate-500 text-sm text-center md:text-right">
              Serving East Harlem, Upper Manhattan & NYC since day one
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
