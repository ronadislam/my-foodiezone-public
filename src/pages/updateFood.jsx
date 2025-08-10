import { useLoaderData, useNavigate } from "react-router-dom";
import axios from "axios";
import { useState, useEffect } from "react";
import toast, { ToastBar } from "react-hot-toast";

const UpdateFood = () => {
  const food = useLoaderData();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    image: "",
    price: "",
    quantity: "",
    category: "",
    origin: "",
    description: "",
  });

  useEffect(() => {
    if (food) {
      setFormData({
        name: food.name || "",
        image: food.image || "",
        price: food.price || "",
        quantity: food.quantity || "",
        category: food.category || "",
        origin: food.origin || "",
        description: food.description || "",
      });
    }
  }, [food]);

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const response = await axios.put(
        `https://restaurant-code-server-nine.vercel.app/api/foods/${food._id}`,
        formData
      );
      if (response.data.modifiedCount > 0) {
        toast('✅ Food updated successfully');
        navigate("/my-foods");
      } else {
        toast("ℹ️ No changes were made.");
      }
    } catch (error) {
      console.error("Error updating food:", error);
      toast("❌ Failed to update food.");
    }
  };

  return (
    <div className="max-w-xl mx-auto mb-10 mt-10">
      <h2 className="text-2xl font-semibold text-center mb-4">Update Food</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Food Name"
          className="input input-bordered w-full"
          required
        />
        <input
          type="text"
          name="image"
          value={formData.image}
          onChange={handleChange}
          placeholder="Image URL"
          className="input input-bordered w-full"
        />
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          placeholder="Price"
          className="input input-bordered w-full"
          required
        />
        <input
          type="number"
          name="quantity"
          value={formData.quantity}
          onChange={handleChange}
          placeholder="Quantity"
          className="input input-bordered w-full"
        />
        <input
          type="text"
          name="category"
          value={formData.category}
          onChange={handleChange}
          placeholder="Category"
          className="input input-bordered w-full"
        />
        <input
          type="text"
          name="origin"
          value={formData.origin}
          onChange={handleChange}
          placeholder="Origin"
          className="input input-bordered w-full"
        />
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Description"
          className="textarea textarea-bordered w-full"
        />
        <button type="submit" className="btn btn-primary w-full">
          Update Food
        </button>
      </form>
    </div>
  );
};

export default UpdateFood;
