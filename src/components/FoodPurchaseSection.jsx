import { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext"; // আপনি যেখান থেকে use করেন
import { toast } from "react-toastify";

const FoodPurchaseSection = ({ food }) => {
  const { user } = useContext(AuthContext);
  const [quantity, setQuantity] = useState(1);

  // Validation checks
  const isOwnFood = user?.email === food.addedByEmail;
  const isOutOfStock = food.availableQuantity === 0;
  const quantityExceeds = quantity > food.availableQuantity;

  // Handle Purchase Function
  const handlePurchase = async () => {
    if (isOwnFood || isOutOfStock || quantityExceeds) return;

    const order = {
      foodId: food._id,
      foodName: food.name,
      foodImage: food.image,
      ownerEmail: food.addedByEmail,
      email: user.email,
      quantity,
      price: food.price * quantity,
      date: new Date()
    };

    try {
      const res = await fetch("https://your-api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order)
      });

      const result = await res.json();

      if (res.ok) {
        toast.success("✅ Purchase successful!");
        // optionally navigate or reset
      } else {
        toast.error(result.message || "❌ Purchase failed");
      }
    } catch (error) {
      toast.error("❌ Server error");
    }
  };

  return (
    <div className="p-4 border rounded-lg shadow-md bg-white max-w-md mx-auto">
      <h2 className="text-xl font-semibold mb-4">{food.name}</h2>
      <img src={food.image} alt={food.name} className="w-full h-48 object-cover mb-3 rounded" />
      <p>Price: ${food.price}</p>
      <p>Available Quantity: {food.availableQuantity}</p>

      {/* Show Warnings */}
      {isOwnFood && (
        <p className="text-red-500 mt-2">❌ You cannot purchase your own food item.</p>
      )}
      {isOutOfStock && (
        <p className="text-red-500 mt-2">❌ This item is not available.</p>
      )}
      {quantityExceeds && (
        <p className="text-red-500 mt-2">
          ❌ You can't buy more than {food.availableQuantity} items.
        </p>
      )}

      {/* Quantity Input */}
      <div className="my-4">
        <label className="block font-medium mb-1">Quantity:</label>
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          min={1}
          max={food.availableQuantity}
          className="border px-3 py-1 rounded w-24"
        />
      </div>

      {/* Purchase Button */}
      <button
        onClick={handlePurchase}
        disabled={isOwnFood || isOutOfStock || quantityExceeds}
        className={`w-full py-2 px-4 rounded text-white transition duration-300 ${
          isOwnFood || isOutOfStock || quantityExceeds
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-green-600 hover:bg-green-700"
        }`}
      >
        Purchase
      </button>
    </div>
  );
};

export default FoodPurchaseSection;
