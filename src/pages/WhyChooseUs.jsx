import { Fade } from "react-awesome-reveal";
import { FaStar, FaShippingFast, FaLeaf } from "react-icons/fa";

const WhyChooseUs = () => {
  return (
    <section className="py-12 px-4 bg-[#fdfaf6] dark:bg-[#1e1e1e] transition-colors duration-500">
      <Fade direction="up" triggerOnce>
        <h2 className="text-4xl font-bold text-center mb-10 text-[#2b2b2b] dark:text-white">
          Why People Choose Us
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <div className="bg-white dark:bg-[#2b2b2b] shadow-lg p-6 rounded-2xl text-center hover:shadow-xl transition duration-300">
            <FaStar className="text-4xl text-yellow-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">Top Rated Dishes</h3>
            <p className="text-gray-600 dark:text-gray-300">Our chefs craft every dish with perfection that people love and rate highly.</p>
          </div>
          <div className="bg-white dark:bg-[#2b2b2b] shadow-lg p-6 rounded-2xl text-center hover:shadow-xl transition duration-300">
            <FaShippingFast className="text-4xl text-blue-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">Fast Delivery</h3>
            <p className="text-gray-600 dark:text-gray-300">We deliver food swiftly to keep it hot, fresh, and on time every time.</p>
          </div>
          <div className="bg-white dark:bg-[#2b2b2b] shadow-lg p-6 rounded-2xl text-center hover:shadow-xl transition duration-300">
            <FaLeaf className="text-4xl text-green-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">Fresh Ingredients</h3>
            <p className="text-gray-600 dark:text-gray-300">We use hand-picked fresh and organic ingredients to ensure great taste and health.</p>
          </div>
        </div>
      </Fade>
    </section>
  );
};

export default WhyChooseUs;
