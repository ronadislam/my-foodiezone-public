import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";

const AllFoods = () => {
  const [foods, setFoods] = useState([]);
  const [search, setSearch] = useState("");
  const [filteredFoods, setFilteredFoods] = useState([]);
  const location = useLocation();

  const fetchFoods = async () => {
    try {
      const res = await axios.get("https://restaurant-code-server-nine.vercel.app/api/foods");
      setFoods(res.data);
      setFilteredFoods(res.data);
    } catch (error) {
      console.error("Error fetching foods:", error);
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
      <div className="bg-[url('/images/food-bg.jpg')] bg-cover bg-center py-20 text-center">
        <h1 className="text-5xl font-bold text-orange-500 drop-shadow-lg">All Foods</h1>
      </div>

      {/* Search Bar */}
      <div className="text-center my-6">
        <input
          type="text"
          placeholder="Search food by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 border border-gray-500 rounded-md w-80 focus:outline-none"
        />
      </div>

      {/* Food Grid */}
      <div className="px-4 md:px-12 lg:px-20 pb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredFoods.length > 0 ? (
          filteredFoods.map(food => (
            <div key={food._id} className="bg-white rounded-xl shadow-md p-4 space-y-2 hover:shadow-lg transition">
              <img
                src={food.foodImage || food.image}
                alt={food.foodName || food.name}
                className="w-full h-48 object-cover rounded-md"
              />
              <h3 className="text-xl text-black font-semibold">
                {food.foodName || food.name}
              </h3>
              <p className="text-green-600 font-medium">${food.price}</p>
              <p className="text-gray-600 text-sm">Available Quantity: {food.quantity}</p>
              <Link to={`/food/${food._id}`}>
                <button className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600">
                  Details
                </button>
              </Link>
            </div>
          ))
        ) : (
          <p className="col-span-3 text-center text-gray-500">No foods found</p>
        )}
      </div>
    </div>
  );
};

export default AllFoods;
