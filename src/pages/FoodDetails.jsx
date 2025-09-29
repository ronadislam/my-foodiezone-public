import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const FoodDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [food, setFood] = useState(null);
  const [relatedFoods, setRelatedFoods] = useState([]);

  // Load specific food by ID
  useEffect(() => {
    fetch(`https://restaurant-code-server-nine.vercel.app/api/foods/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setFood(data);

        // Then fetch all foods of same category
        fetch("https://restaurant-code-server-nine.vercel.app/api/foods")
          .then((res) => res.json())
          .then((allFoods) => {
            const sameCategory = allFoods.filter(
              (f) => f.category === data.category && f._id !== data._id
            );
            setRelatedFoods(sameCategory);
          });
      })
      .catch((err) => console.error(err));
  }, [id]);

  if (!food) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Main Food Details */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white dark:bg-gray-900 shadow-lg rounded-2xl p-6 mb-12"
      >
        <img
          src={food.image}
          alt={food.name}
          className="w-full h-72 object-cover rounded-xl shadow-md"
        />
        <h2 className="text-3xl font-bold mt-4 text-gray-800 dark:text-white">
          {food.name}
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mt-3 leading-relaxed">
          {food.description}
        </p>
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-4 text-gray-700 dark:text-gray-300">
          <p>
            <strong>Price:</strong> ${food.price}
          </p>
          <p>
            <strong>Category:</strong> {food.category}
          </p>
          <p>
            <strong>Rating:</strong> ⭐ {food.rating}
          </p>
          <p>
            <strong>Purchased:</strong> {food.purchaseCount ?? 0}
          </p>
        </div>
        <button
          onClick={() => navigate(`/purchase/${id}`)}
          className="mt-6 px-6 py-3  bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition"
        >
          Purchase Now
        </button>
      </motion.div>

      {/* Related Foods Section */}
      {relatedFoods.length > 0 && (
        <div>
          <h3 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-white">
            More {food.category} Items You May Like
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedFoods.map((f) => (
              <motion.div
                key={f._id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-900 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
              >
                <img
                  src={f.image}
                  alt={f.name}
                  className="w-full h-44 object-cover"
                />
                <div className="p-4">
                  <h4 className="text-lg font-bold text-gray-800 dark:text-white">
                    {f.name}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
                    {f.description.slice(0, 60)}...
                  </p>
                  <p className="mt-2 text-gray-800 dark:text-gray-200">
                    <strong>${f.price}</strong>
                  </p>
                  <button
                    onClick={() => navigate(`/purchase/${f._id}`)}
                    className="mt-3 w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition"
                  >
                    Purchase Now
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FoodDetails;
