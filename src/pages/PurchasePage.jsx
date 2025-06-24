import { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import toast from 'react-hot-toast';
import axios from 'axios'; 
// import api from '../api/axiosConfig'; 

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

  if (!food) return <div>Loading...</div>;

  return (
    <div className="max-w-lg text-black mx-auto my-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Purchase {food.name}</h2>
      <form onSubmit={handlePurchase} className="space-y-4">
        <div><strong>Price: {food.price}</strong> $</div>
        <div>
          <label>Quantity</label>
          <input
            type="number"
            value={quantity}
            onChange={e => setQuantity(e.target.value)}
            min="1"
            className="w-full border p-2 rounded"
            required
          />
        </div>
        <div>
          <label>Buyer Name</label>
          <input
            type="text"
            value={user.displayName}
            readOnly
            className="w-full border p-2 rounded bg-gray-100"
          />
        </div>
        <div>
          <label>Buyer Email</label>
          <input
            type="email"
            value={user.email}
            readOnly
            className="w-full border p-2 rounded bg-gray-100"
          />
        </div>
        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
          Purchase
        </button>
      </form>
    </div>
  );
};

export default PurchasePage;
