import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const FoodDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [food, setFood] = useState(null);

  useEffect(() => {
    fetch(`https://restaurant-code-server-nine.vercel.app/api/foods/${id}`)
      .then(res => res.json())
      .then(data => setFood(data))
      .catch(err => console.error(err));
  }, [id]);

  if (!food) return <p>Loading...</p>;

  return (
    <div className="p-6 max-w-xl my-10 mx-auto shadow rounded text-black bg-white">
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
  );
};

export default FoodDetails;
