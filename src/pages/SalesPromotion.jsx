import { motion } from "framer-motion";
import { Link } from "react-router";

export default function SalesPromotion() {
  return (
    <section className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white py-16 px-6 relative overflow-hidden">
      {/* Background Decorative Shapes */}
      <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-60 h-60 bg-white/10 rounded-full blur-3xl animate-ping"></div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between relative z-10">
        
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 md:mb-0 text-center md:text-left"
        >
          <motion.h2
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-5xl font-extrabold mb-4 drop-shadow-lg"
          >
            🔥 Summer Feast Sale!
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg mb-6 max-w-lg"
          >
            Enjoy <span className="font-bold text-yellow-300">30% OFF</span> all your favorite meals. 
            Plus, <span className="font-bold text-yellow-300">Free Delivery</span> this weekend only!
          </motion.p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="bg-yellow-300 text-orange-800 px-8 py-3 rounded-full font-semibold text-lg shadow-lg hover:bg-yellow-400 transition"
          >
            <Link to="/foods">Order Now</Link>
          </motion.button>
        </motion.div>

        {/* Image */}
        <motion.img
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          src="https://i.ibb.co.com/mCj4X39D/3d-illustrations-discount-30-off-260nw-2385852063-removebg-preview.png"
          alt="Special Offer"
          className="w-72 md:w-96 drop-shadow-2xl"
        />
      </div>
    </section>
  );
}
