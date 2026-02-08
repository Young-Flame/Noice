import { NavLink, useLocation } from "react-router-dom";
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaTwitter } from "react-icons/fa";
import { SiMessenger } from "react-icons/si";

export default function Footer() {
  const { pathname } = useLocation();

  // Show a simplified/different footer on the contact page
  if (pathname.startsWith("/contact")) {
    return (
      <footer className="bg-[#2a2420] border-t border-[#3d342c]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 text-center">
          <div className="w-16 h-px bg-[#8b7355] mx-auto mb-6"></div>
          <h3 className="text-2xl font-serif font-semibold text-[#e8dcc4] tracking-wide">
            We Appreciate Your Inquiry
          </h3>
          <p className="mt-3 text-[#b8a88a] font-light max-w-md mx-auto">
            Our dedicated team will respond to your message with utmost priority and care.
          </p>

          <div className="mt-8 flex items-center justify-center gap-6 flex-wrap">
            <a 
              href="no ideayo" 
              className="text-sm text-[#b8a88a] hover:text-[#e8dcc4] transition-colors font-light"
            >
              bibsyo@gmail.com
            </a>
            <span className="text-[#3d342c]">|</span>
            <a 
              href="tel:+9779800000000" 
              className="text-sm text-[#b8a88a] hover:text-[#e8dcc4] transition-colors font-light"
            >
              (+977) 9800000000
            </a>
          </div>

          <NavLink 
            to="/" 
            className="mt-10 inline-flex items-center justify-center rounded-sm font-serif font-semibold transition-all duration-300 focus:outline-none border border-[#8b7355] bg-transparent text-[#8b7355] hover:bg-[#8b7355] hover:text-[#1a1612] text-sm px-10 py-4 shadow-lg uppercase tracking-widest"
          >
            Return to Home
          </NavLink>
        </div>
      </footer>
    );
  }

  // Default footer
  return (
    <footer className="bg-[#1a1612] border-t border-[#3d342c]">
      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Decorative Top Line */}
        <div className="w-24 h-px bg-[#8b7355] mx-auto mb-12"></div>

        {/* Navigation Links */}
        <nav className="flex justify-center flex-wrap gap-8 mb-12">
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              `font-serif text-sm hover:text-[#e8dcc4] transition-colors uppercase tracking-widest ${
                isActive ? 'text-[#e8dcc4] font-semibold' : 'text-[#b8a88a] font-light'
              }`
            }
          >
            Home
          </NavLink>
          <NavLink 
            to="/about" 
            className={({ isActive }) => 
              `font-serif text-sm hover:text-[#e8dcc4] transition-colors uppercase tracking-widest ${
                isActive ? 'text-[#e8dcc4] font-semibold' : 'text-[#b8a88a] font-light'
              }`
            }
          >
            About
          </NavLink>
          <NavLink 
            to="/products" 
            className={({ isActive }) => 
              `font-serif text-sm hover:text-[#e8dcc4] transition-colors uppercase tracking-widest ${
                isActive ? 'text-[#e8dcc4] font-semibold' : 'text-[#b8a88a] font-light'
              }`
            }
          >
            Collection
          </NavLink>
          <NavLink 
            to="/services" 
            className={({ isActive }) => 
              `font-serif text-sm hover:text-[#e8dcc4] transition-colors uppercase tracking-widest ${
                isActive ? 'text-[#e8dcc4] font-semibold' : 'text-[#b8a88a] font-light'
              }`
            }
          >
            Services
          </NavLink>
          <NavLink 
            to="/gallery" 
            className={({ isActive }) => 
              `font-serif text-sm hover:text-[#e8dcc4] transition-colors uppercase tracking-widest ${
                isActive ? 'text-[#e8dcc4] font-semibold' : 'text-[#b8a88a] font-light'
              }`
            }
          >
            Gallery
          </NavLink>
          <NavLink 
            to="/contact" 
            className={({ isActive }) => 
              `font-serif text-sm hover:text-[#e8dcc4] transition-colors uppercase tracking-widest ${
                isActive ? 'text-[#e8dcc4] font-semibold' : 'text-[#b8a88a] font-light'
              }`
            }
          >
            Contact
          </NavLink>
        </nav>

        {/* Social Media Icons */}
        <div className="flex justify-center space-x-4 mb-12">
          <a 
            href="https://facebook.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-10 h-10 flex items-center justify-center rounded-sm bg-[#2a2420] border border-[#3d342c] hover:border-[#8b7355] hover:bg-[#8b7355] text-[#b8a88a] hover:text-[#1a1612] transition-all duration-300"
            aria-label="Facebook"
          >
            <FaFacebookF size={16} />
          </a>
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-10 h-10 flex items-center justify-center rounded-sm bg-[#2a2420] border border-[#3d342c] hover:border-[#8b7355] hover:bg-[#8b7355] text-[#b8a88a] hover:text-[#1a1612] transition-all duration-300"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn size={16} />
          </a>
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-10 h-10 flex items-center justify-center rounded-sm bg-[#2a2420] border border-[#3d342c] hover:border-[#8b7355] hover:bg-[#8b7355] text-[#b8a88a] hover:text-[#1a1612] transition-all duration-300"
            aria-label="Instagram"
          >
            <FaInstagram size={16} />
          </a>
          <a 
            href="https://messenger.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-10 h-10 flex items-center justify-center rounded-sm bg-[#2a2420] border border-[#3d342c] hover:border-[#8b7355] hover:bg-[#8b7355] text-[#b8a88a] hover:text-[#1a1612] transition-all duration-300"
            aria-label="Messenger"
          >
            <SiMessenger size={16} />
          </a>
          <a 
            href="https://twitter.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-10 h-10 flex items-center justify-center rounded-sm bg-[#2a2420] border border-[#3d342c] hover:border-[#8b7355] hover:bg-[#8b7355] text-[#b8a88a] hover:text-[#1a1612] transition-all duration-300"
            aria-label="Twitter"
          >
            <FaTwitter size={16} />
          </a>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-[#3d342c] mb-8"></div>

        {/* Copyright & Tagline */}
        <div className="text-center space-y-3">
          <p className="text-[#b8a88a] font-serif text-sm font-light italic">
            Where Heritage Meets Modern Elegance
          </p>
          <p className="text-[#6b5d4f] font-light text-xs tracking-wider">
            &copy; {new Date().getFullYear()} NOICE. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}