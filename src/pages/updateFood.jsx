import { useLoaderData } from "react-router-dom";
import axios from "axios";
import { useState, useEffect } from "react";

const UpdateFood = () => {
  const food = useLoaderData();

  const [formData, setFormData] = useState({
    foodName: "",
    foodImage: "",
    price: "",
    quantity: "",
    category: "",
    origin: "",
    description: "",
  });

  useEffect(() => {
    if (food) {
      setFormData({
        foodName: food.foodName || "",
        foodImage: food.foodImage || "",
        price: food.price || "",
        quantity: food.quantity || "",
        category: food.category || "",
        origin: food.origin || "",
        description: food.description || "",
      });
    }
  }, [food]);

  if (!food || !food._id) {
    return <p className="text-center mt-10">Loading food data...</p>;
  }

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const response = await axios.put(
        `http://localhost:5000/api/foods/${food._id}`,
        formData
      );
      if (response.data.modifiedCount > 0) {
        alert("✅ Food updated successfully!");
      } else {
        alert("ℹ️ No changes were made.");
      }
    } catch (error) {
      console.error("Error updating food:", error);
      alert("❌ Failed to update food.");
    }
  };

  return (
    <div className="max-w-xl mx-auto mb-10 mt-10">
      <h2 className="text-2xl font-semibold text-center mb-4">Update Food</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="foodName"
          value={formData.foodName}
          onChange={handleChange}
          placeholder="Food Name"
          className="input input-bordered w-full"
          required
        />
        <input
          type="text"
          name="foodImage"
          value={formData.foodImage}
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
