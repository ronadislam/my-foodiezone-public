import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const TopFoods = () => {
  const [topFoods, setTopFoods] = useState([]);

  useEffect(() => {
    axios
      .get("https://restaurant-code-server-nine.vercel.app/api/top-foods")
      .then((res) => {
        setTopFoods(res.data);
      })
      .catch((error) => {
        console.error("Error fetching top foods:", error);
      });
  }, []);

  return (
    <section className="py-10 ">
      <div className="max-w-6xl mx-auto px-4">
        
        <h2 className="text-3xl font-bold text-center mb-7">Top Selling Foods</h2>

        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
          {topFoods.map((food) => (
            <div
              key={food._id}
              className="bg-white shadow-md rounded-xl overflow-hidden transition hover:shadow-xl"
            >
              <img
                src={food.image}
                alt={food.name}
                className="h-48 w-full object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold text-black mb-2">{food.name}</h3>
                <p className="text-gray-700 mb-1">
                  <span className="font-medium">Price:</span> ${food.price}
                </p>
                <p className="text-gray-700 mb-3">
                  <span className="font-medium">Purchased:</span>{" "}
                  {food.purchaseCount || 0} times
                </p>
                <Link to={`/food/${food._id}`}>
                <button className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600">
                  Details
                </button>
              </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/foods"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg text-lg hover:bg-blue-700 transition"
          >
            See All Foods
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TopFoods;
