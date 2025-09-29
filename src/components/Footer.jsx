import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-[#0f172a] to-[#1e293b] text-gray-300 py-12 relative overflow-hidden">
      {/* Floating Animated Shapes */}
      <div className="absolute -top-10 -left-10 w-40 h-40 bg-yellow-500 opacity-10 rounded-full animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-60 h-60 bg-yellow-400 opacity-10 rounded-full animate-ping"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 relative z-10">
        
        {/* About Section */}
        <div>
          <h2 className="text-2xl font-bold text-yellow-400 mb-4">About Us</h2>
          <p className="text-sm leading-6 text-gray-400">
            Welcome to our Restaurant Management System – your one-stop platform for discovering top dishes,
            managing orders, and exploring a variety of cuisines with ease.
          </p>
        </div>

        {/* Links Section */}
        <div>
          <h2 className="text-2xl font-bold text-yellow-400 mb-4">Quick Links</h2>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-yellow-300 transition-colors duration-300">Home</a></li>
            <li><a href="/foods" className="hover:text-yellow-300 transition-colors duration-300">All Foods</a></li>
            <li><a href="/add-food" className="hover:text-yellow-300 transition-colors duration-300">Add Food</a></li>
            <li><a href="/my-orders" className="hover:text-yellow-300 transition-colors duration-300">My Orders</a></li>
          </ul>
        </div>

        {/* Social Media Section */}
        <div>
          <h2 className="text-2xl font-bold text-yellow-400 mb-4">Connect With Us</h2>
          <div className="flex space-x-5 text-2xl">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-125 transition-transform duration-300 hover:text-yellow-300"
            >
              <FaFacebook />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-125 transition-transform duration-300 hover:text-yellow-300"
            >
              <FaTwitter />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-125 transition-transform duration-300 hover:text-yellow-300"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-10 text-center text-xs text-gray-500 border-t border-gray-700 pt-4 relative z-10">
        © {new Date().getFullYear()} Your Restaurant. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
