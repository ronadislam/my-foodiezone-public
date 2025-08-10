import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import toast from 'react-hot-toast';
import axios from 'axios';

const AddFood = () => {
  const { user } = useContext(AuthContext);

  const handleAddFood = async (e) => {
    e.preventDefault();
    const form = e.target;

    const newFood = {
      name: form.name.value,
      image: form.image.value,
      category: form.category.value,
      quantity: parseInt(form.quantity.value),
      price: parseFloat(form.price.value),
      origin: form.origin.value,
      description: form.description.value,
      addedByName: user.displayName,
      addedByEmail: user.email
    };

    try {
      const res = await axios.post('https://restaurant-code-server-nine.vercel.app/api/foods', newFood); // axios POST
      if (res.data.insertedId || res.data.acknowledged) {
        toast.success('Food added successfully!');
        form.reset();
      }
    } catch (error) {
      console.error('Add food error:', error);
      toast.error('Failed to add food');
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <h2 className="text-2xl font-bold text-center mb-4">Add New Food</h2>
      <form onSubmit={handleAddFood} className="grid gap-4">
        <input name="name" placeholder="Food Name" required className="input input-bordered w-full" />
        <input name="image" placeholder="Image URL" required className="input input-bordered w-full" />
        <input name="category" placeholder="Category" required className="input input-bordered w-full" />
        <input name="quantity" type="number" placeholder="Quantity" required className="input input-bordered w-full" />
        <input name="price" type="number" placeholder="Price" required className="input input-bordered w-full" />
        <input name="origin" placeholder="Food Origin" required className="input input-bordered w-full" />
        <textarea name="description" placeholder="Description" required className="textarea textarea-bordered w-full" />
        <button type="submit" className="btn btn-primary">Add Food</button>
      </form>
    </div>
  );
};

export default AddFood;
