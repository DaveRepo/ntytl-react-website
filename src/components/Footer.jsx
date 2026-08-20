import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import ntytlaLogo from "../assets/ntytla-logo.png";

export default function Footer() {
  return (
    <footer className="bg-footer-dark text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand & About */}
        <div className="space-y-6">
          {/* Footer Logo */}
          <Link to="/" className="inline-flex items-center">
            <img
              src={ntytlaLogo}
              alt="Not Too Young to Lead Initiative Logo"
              className="h-16 md:h-20 w-auto object-contain"
            />
          </Link>

          <p className="text-sm leading-relaxed">
            Not Too Young to Lead Initiative (NTYTL) is a youth-led organization
            dedicated to empowering the next generation of leaders through
            education, advocacy, and community engagement.
          </p>

          {/* Social Media */}
          <div className="flex gap-4">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label={`NTYTL social media ${i + 1}`}
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-orange hover:text-white transition-all"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
      </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-4">
              {['About Us', 'Our Projects', 'Events', 'Our Blog', 'Contact Us', 'Become a Volunteer'].map((link) => (
                <li key={link}>
                  <Link
                    to={`/${link.toLowerCase().replace(/\s+/g, '-')}`}
                    className="text-sm hover:text-brand-orange transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4 mb-6">
              <li className="flex gap-3">
                <MapPin className="text-brand-orange shrink-0" size={20} />
                <span className="text-sm">123 Leadership Way, Abuja, Nigeria</span>
              </li>
              <li className="flex gap-3">
                <Phone className="text-brand-orange shrink-0" size={20} />
                <span className="text-sm">+234 800 123 4567</span>
              </li>
              <li className="flex gap-3">
                <Mail className="text-brand-orange shrink-0" size={20} />
                <span className="text-sm">info@nty-tl.org</span>
              </li>
            </ul>
            {/* Map Embed */}
            <div className="w-full h-40 rounded-xl overflow-hidden grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-500 border border-white/10">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126093.841258623!2d7.3820429!3d9.0338725!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104e0baf7dc48db1%3A0x17f36f03303cc139!2sAbuja%2C%20Nigeria!5e0!3m2!1sen!2s!4v1710240000000!5m2!1sen!2s" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Newsletter</h3>
            <p className="text-sm mb-4">Subscribe to get the latest news and updates.</p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Your Email Address"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand-orange transition-colors"
              />
              <button className="btn-orange w-full py-3 text-sm">Subscribe Now</button>
            </form>
          </div>
        </div>

        {/* Map & Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Not Too Young to Lead Initiative. All Rights Reserved.
          </p>
          <div className="flex gap-6 text-xs text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
