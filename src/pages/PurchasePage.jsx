import { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import toast from 'react-hot-toast';
import axios from 'axios';

const PurchasePage = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [food, setFood] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/foods/${id}`)
      .then(res => setFood(res.data))
      .catch(err => {
        console.error(err);
        toast.error('Failed to load food item.');
      });
  }, [id]);

  const handlePurchase = async (e) => {
    e.preventDefault();

    const order = {
      foodId: id,
      foodName: food.name,
      price: food.price,
      quantity: Number(quantity),
      buyerName: user.displayName,
      buyerEmail: user.email,
      date: Date.now(),
    };

    try {
      const res = await axios.post('http://localhost:5000/api/orders', order);
      if (res.status === 200 || res.status === 201) {
        toast.success('Purchase Successful!');
      }
    } catch (err) {
      console.error(err);
      toast.error('Something went wrong while purchasing.');
    }
  };

  if (!food) return <div className="text-center py-10 dark:text-white">Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto my-10 px-4 md:px-8">
      <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6 dark:text-white text-center">
          Purchase <span className="text-green-500">{food.name}</span>
        </h2>

        <form onSubmit={handlePurchase} className="space-y-5">
          <div>
            <label className="block font-medium mb-1 dark:text-gray-200">Price</label>
            <input
              type="text"
              value={`$${food.price}`}
              readOnly
              className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded bg-gray-100 dark:bg-gray-700 dark:text-white"
            />
          </div>

          <div>
            <label className="block font-medium mb-1 dark:text-gray-200">Quantity</label>
            <input
              type="number"
              value={quantity}
              onChange={e => setQuantity(e.target.value)}
              min="1"
              className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded dark:bg-gray-700 dark:text-white"
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-1 dark:text-gray-200">Buyer Name</label>
            <input
              type="text"
              value={user.displayName}
              readOnly
              className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded bg-gray-100 dark:bg-gray-700 dark:text-white"
            />
          </div>

          <div>
            <label className="block font-medium mb-1 dark:text-gray-200">Buyer Email</label>
            <input
              type="email"
              value={user.email}
              readOnly
              className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded bg-gray-100 dark:bg-gray-700 dark:text-white"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded transition duration-200"
          >
            Purchase
          </button>
        </form>
      </div>
    </div>
  );
};

export default PurchasePage;
