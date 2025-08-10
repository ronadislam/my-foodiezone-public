import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const FoodDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [food, setFood] = useState(null);
  const [relatedFoods, setRelatedFoods] = useState([]);

  // Load specific food by ID
  useEffect(() => {
    fetch(`https://restaurant-code-server-nine.vercel.app/api/foods/${id}`)
      .then(res => res.json())
      .then(data => {
        setFood(data);

        // Then fetch all foods of same category
        fetch('https://restaurant-code-server-nine.vercel.app/api/foods')
          .then(res => res.json())
          .then(allFoods => {
            const sameCategory = allFoods.filter(
              f => f.category === data.category
            );
            setRelatedFoods(sameCategory);
          });
      })
      .catch(err => console.error(err));
  }, [id]);

  if (!food) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 text-black">
      {/* Main Food Details */}
      <div className="bg-white shadow rounded p-6 mb-12">
        <img src={food.image} alt={food.name} className="w-full h-64 object-cover rounded" />
        <h2 className="text-2xl font-bold mt-4">{food.name}</h2>
        <p className="text-gray-600 mt-2">{food.description}</p>
        <p><strong>Price:</strong> ${food.price}</p>
        <p><strong>Category:</strong> {food.category}</p>
        <p><strong>Rating:</strong> {food.rating}</p>
        <p><strong>Purchase Count:</strong> {food.purchaseCount ?? 0}</p>
        <button
          onClick={() => navigate(`/purchase/${id}`)}
          className="mt-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          Purchase Now
        </button>
      </div>

      {/* Related Foods Section */}
      {relatedFoods.length > 0 && (
        <div>
          <h3 className="text-xl font-semibold mb-4">More {food.category} items you may like</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {relatedFoods.map(f => (
              <div key={f._id} className="bg-white shadow rounded p-4">
                <img src={f.image} alt={f.name} className="w-full h-40 object-cover rounded" />
                <h4 className="text-lg font-bold mt-2">{f.name}</h4>
                <p className="text-gray-600 text-sm">{f.description.slice(0, 60)}...</p>
                <p><strong>Price:</strong> ${f.price}</p>
                <button
                  onClick={() => navigate(`/purchase/${id}`)}
                  className="mt-2 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
                >
                  Purchase Now
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FoodDetails;
