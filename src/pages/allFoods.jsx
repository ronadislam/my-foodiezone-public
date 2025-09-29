import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";

const AllFoods = () => {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState("");
  const [filteredFoods, setFilteredFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  const fetchFoods = async () => {
    try {
      setLoading(true);
      const res = await axios.get("https://restaurant-code-server-nine.vercel.app/api/foods");
      setFoods(res.data);
      setFilteredFoods(res.data);
    } catch (error) {
      console.error("Error fetching foods:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  useEffect(() => {
    if (location.state?.updated) {
      fetchFoods();
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  useEffect(() => {
    const result = foods.filter(food =>
      (food.foodName || food.name)
        .toLowerCase()
        .includes(search.toLowerCase())
    );
    setFilteredFoods(result);
  }, [search, foods]);

  return (
    <div>
      {/* Title Section */}
      <div className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 py-20 text-center shadow-lg">
        <h1 className="text-5xl font-bold text-white drop-shadow-lg">
          🍽 All Delicious Foods
        </h1>
        <p className="text-lg text-white/80 mt-2">Find your favorite meal here</p>
      </div>

      {/* Search Bar */}
      <div className="text-center my-8">
        <input
          type="text"
          placeholder="🔍 Search food by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-5 py-3 border-2 border-orange-500 rounded-full w-80 shadow-md focus:outline-none focus:border-orange-600 transition"
        />
      </div>

      {/* Loader */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        /* Food Grid */
        <div className="px-4 md:px-12 lg:px-20 pb-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
          {filteredFoods.length > 0 ? (
            filteredFoods.map(food => (
              <div
                key={food._id}
                className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition duration-300 hover:shadow-2xl"
              >
                <img
                  src={food.foodImage || food.image}
                  alt={food.foodName || food.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-800 truncate">
                    {food.foodName || food.name}
                  </h3>
                  <p className="text-orange-500 font-bold">${food.price}</p>
                  <p className="text-gray-600 text-sm">
                    Available Quantity: {food.quantity}
                  </p>
                  <Link to={`/food/${food._id}`}>
                    <button className="mt-3 w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition">
                      View Details
                    </button>
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500">No foods found</p>
          )}
        </div>
      )}
    </div>
  );
};

export default AllFoods;
