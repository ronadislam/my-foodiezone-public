import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const MyFoodsPage = () => {
  const { user } = useContext(AuthContext);
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.email) {
      fetch(`http://localhost:5000/api/my-foods?email=${user.email}`)
        .then(res => res.json())
        .then(data => {
          setFoods(data);
          setLoading(false);
        })
        .catch(err => {
          console.error('Failed to fetch foods:', err);
          toast.error("Couldn't load your foods.");
          setLoading(false);
        });
    }
  }, [user?.email]);

  if (loading) return <p className="text-center py-10">Loading your foods...</p>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h2 className="text-2xl font-bold mb-4">🍽️ My Foods</h2>
      {foods.length === 0 ? (
        <p className="text-center text-gray-500">You haven't added any foods yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {foods.map(food => (
            <div key={food._id} className="border p-4 rounded shadow">
              <img
                src={food.foodImage || food.image}  // image নাম ভ্যারিয়েবল চেক করে নেওয়া ভালো
                alt={food.foodName || food.name}
                className="w-full h-40 object-cover rounded"
              />
              <h3 className="text-lg font-semibold mt-2">{food.foodName || food.name}</h3>
              <p className="text-sm text-gray-600">Price: ${food.price}</p>
              <Link to={`/update-food/${food._id}`} className="text-blue-600 underline mt-2 inline-block">
                Update
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyFoodsPage;
