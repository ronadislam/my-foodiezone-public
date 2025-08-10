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
  const [isOwnFood, setIsOwnFood] = useState(false);
  const [isOutOfStock, setIsOutOfStock] = useState(false);

  useEffect(() => {
    axios.get(`https://restaurant-code-server-nine.vercel.app/api/foods/${id}`)
      .then(res => {
        setFood(res.data);
        // Check if this food is added by current user
        if (res.data.addedByEmail === user.email) {
          setIsOwnFood(true);
        }

        // Check if out of stock
        if (res.data.quantity <= 0) {
          setIsOutOfStock(true);
        }
      })
      .catch(err => {
        console.error(err);
        toast.error('Failed to load food item.');
      });
  }, [id, user.email]);

  const handlePurchase = async (e) => {
    e.preventDefault();

    if (quantity > food.quantity) {
      toast.error(`Only ${food.quantity} items available`);
      return;
    }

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
      const res = await axios.post('https://restaurant-code-server-nine.vercel.app/api/orders', order);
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

        {isOwnFood && (
          <p className="text-red-500 font-medium text-center mb-4">
            ⚠️ You cannot purchase your own added food item.
          </p>
        )}

        {isOutOfStock && (
          <p className="text-red-500 font-medium text-center mb-4">
            ❌ This food is currently out of stock.
          </p>
        )}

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
            <label className="block font-medium mb-1 dark:text-gray-200">
              Quantity (Available: {food.quantity})
            </label>
            <input
              type="number"
              value={quantity}
              onChange={e => {
                const val = Number(e.target.value);
                if (val > food.quantity) {
                  toast.error(`You can't order more than ${food.quantity}`);
                  setQuantity(food.quantity);
                } else {
                  setQuantity(val);
                }
              }}
              min="1"
              max={food.quantity}
              className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded dark:bg-gray-700 dark:text-white"
              required
              disabled={isOwnFood || isOutOfStock}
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
            disabled={isOwnFood || isOutOfStock}
            className={`w-full font-semibold py-2 px-4 rounded transition duration-200 ${
              isOwnFood || isOutOfStock
                ? 'bg-gray-400 cursor-not-allowed text-white'
                : 'bg-green-500 hover:bg-green-600 text-white'
            }`}
          >
            {isOwnFood
              ? 'Cannot Purchase Your Own Food'
              : isOutOfStock
              ? 'Out of Stock'
              : 'Purchase'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PurchasePage;
