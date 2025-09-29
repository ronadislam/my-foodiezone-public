import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";

const TopFoods = () => {
  const [topFoods, setTopFoods] = useState([]);
  const [loading, setLoading] = useState(true); // loader state

  useEffect(() => {
    axios
      .get("https://restaurant-code-server-nine.vercel.app/api/top-foods")
      .then((res) => {
        setTopFoods(res.data);
        setLoading(false); // stop loading
      })
      .catch((error) => {
        console.error("Error fetching top foods:", error);
        setLoading(false);
      });
  }, []);

  return (
    <section className="py-14 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center mb-10 text-gray-800"
        >
          Top Selling Foods
        </motion.h2>

        {/* Loader */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <motion.div
              className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"
              initial={{ rotate: 0 }}
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1 }}
            ></motion.div>
          </div>
        ) : (
          <>
            {/* Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-8">
              {topFoods.map((food, index) => (
                <motion.div
                  key={food._id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300"
                >
                  {/* Image */}
                  <div className="overflow-hidden">
                    <motion.img
                      src={food.image}
                      alt={food.name}
                      className="h-48 w-full object-cover transform hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  {/* Card Content */}
                  <div className="p-5">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {food.name}
                    </h3>
                    <p className="text-gray-700 mb-1">
                      <span className="font-medium">Price:</span> ${food.price}
                    </p>
                    <p className="text-gray-700 mb-4">
                      <span className="font-medium">Purchased:</span>{" "}
                      {food.purchaseCount || 0} times
                    </p>

                    <Link to={`/food/${food._id}`}>
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        className="mt-3 w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition"
                      >
                        Details
                      </motion.button>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* See All Button */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-center mt-12"
            >
              <Link
                to="/foods"
                className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-white px-8 py-3 rounded-lg text-lg shadow-md hover:from-purple-600 hover:to-pink-600 transition-all"
              >
                See All Foods
              </Link>
            </motion.div>
          </>
        )}
      </div>
    </section>
  );
};

export default TopFoods;
