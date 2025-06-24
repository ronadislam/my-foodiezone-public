

// ✅ MyOrders.jsx
import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import moment from 'moment';
import toast from 'react-hot-toast';

const MyOrders = () => {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);

  const fetchOrders = () => {
    fetch(`/api/orders?email=${user.email}`)
      .then(res => res.json())
      .then(data => setOrders(data));
  };

  useEffect(() => {
    fetchOrders();
  }, [user.email]);

  const handleDelete = async (id) => {
    const res = await fetch(`/api/orders/${id}`, { method: 'DELETE' });
    if (res.ok) {
      toast.success("Order deleted!");
      fetchOrders();
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h2 className="text-2xl font-bold mb-4">My Orders</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {orders.map(order => (
          <div key={order._id} className="border p-4 rounded shadow">
            <img src={order.foodImage} alt={order.foodName} className="w-full h-40 object-cover rounded" />
            <h3 className="text-lg font-semibold mt-2">{order.foodName}</h3>
            <p>Price: ${order.price}</p>
            <p>Owner: {order.ownerEmail}</p>
            <p className="text-sm text-gray-500">
              Ordered: {moment(order.date).format("MMMM Do YYYY, h:mm A")}
            </p>
            <button onClick={() => handleDelete(order._id)} className="text-red-500 underline mt-2 inline-block">
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyOrders;
