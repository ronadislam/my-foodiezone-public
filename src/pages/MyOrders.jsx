import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import moment from 'moment';
import toast from 'react-hot-toast';

const MyOrders = () => {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await fetch(`https://restaurant-code-server-nine.vercel.app/api/orders?email=${user.email}`);
      if (!res.ok) throw new Error('Failed to fetch orders');
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      toast.error("Could not load your orders.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = confirm("Are you sure you want to delete this order?");
    if (!confirmDelete) return;

    try {
      const res = await fetch(`https://restaurant-code-server-nine.vercel.app/api/orders/${id}`, { method: 'DELETE' });
      if (res.ok) {
        toast.success("Order deleted!");
        fetchOrders();
      } else {
        toast.error("Failed to delete order.");
      }
    } catch (err) {
      toast.error("Something went wrong!");
      console.error(err);
    }
  };

  useEffect(() => {
    if (user?.email) {
      fetchOrders();
    }
  }, [user?.email]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-40">
        <p className="text-lg font-semibold animate-pulse">Loading your orders...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center text-orange-500">
        My Orders
      </h2>

      {orders.length === 0 ? (
        <p className="text-center text-gray-500 dark:text-gray-300">No orders found.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {orders.map(order => (
            <div
              key={order._id}
              className="bg-white dark:bg-gray-800 shadow-md rounded-xl overflow-hidden border dark:border-gray-700"
            >
              {/* <img
                src={order.foodImage} alt={order.foodName}
                className="w-full h-40 object-cover"
              /> */}
              <div className="p-4">
                
                <h3 className="text-lg font-semibold mb-1 dark:text-white">{order.foodName}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Price: <span className="font-medium">${order.price}</span>
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Food Owner: <span className="font-medium">{order.ownerEmail}</span>
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Ordered: {moment(order.date).format("MMMM Do YYYY, h:mm A")}
                </p>

                <button
                  onClick={() => handleDelete(order._id)}
                  className="mt-3 text-sm text-red-600 hover:underline dark:text-red-400"
                >
                  Delete Order
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
