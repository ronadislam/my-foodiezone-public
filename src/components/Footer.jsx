import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-300 py-10 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* About Section */}
        <div>
          <h2 className="text-xl font-semibold mb-4">About Us</h2>
          <p className="text-sm leading-6">
            Welcome to our Restaurant Management System – your one-stop platform for discovering top dishes,
            managing orders, and exploring a variety of cuisines with ease.
          </p>
        </div>

        {/* Links Section */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:underline hover:text-orange-500 transition-colors">Home</a></li>
            <li><a href="/all-foods" className="hover:underline hover:text-orange-500 transition-colors">All Foods</a></li>
            <li><a href="/add-food" className="hover:underline hover:text-orange-500 transition-colors">Add Food</a></li>
            <li><a href="/my-orders" className="hover:underline hover:text-orange-500 transition-colors">My Orders</a></li>
          </ul>
        </div>

        {/* Social Media Section */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Connect With Us</h2>
          <div className="flex space-x-4 text-2xl">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">
              <FaFacebook />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-sky-500 transition-colors">
              <FaTwitter />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition-colors">
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-10 text-center text-sm text-gray-500 dark:text-gray-400">
        © {new Date().getFullYear()} Your Restaurant. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
