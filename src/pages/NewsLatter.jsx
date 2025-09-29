import { useState } from "react";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      alert("Please enter a valid email address.");
      return;
    }
    // TODO: Connect your backend / email service here

    setSuccess(true);
    setEmail("");
  };

  return (
    <section className="py-16 px-6 bg-gradient-to-r from-yellow-50 via-white to-yellow-50 dark:from-[#121212] dark:via-[#181818] dark:to-[#121212] transition-colors duration-500">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold mb-4 text-[#1f1f1f] dark:text-white">
          Stay Updated! 📬
        </h2>
        <p className="text-gray-700 dark:text-gray-300 mb-8">
          Subscribe to our newsletter for exclusive offers, new dishes, and tasty updates.
        </p>

        <form onSubmit={handleSubmit} className="flex max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-grow px-4 py-3 rounded-l-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-yellow-400 dark:bg-[#2b2b2b] dark:text-white transition"
            required
          />
          <button
            type="submit"
            className="bg-yellow-400 hover:bg-yellow-500 text-white px-6 py-3 rounded-r-lg font-semibold transition"
          >
            Subscribe
          </button>
        </form>

        {success && (
          <p className="mt-4 text-green-600 dark:text-green-400 font-medium">
            Thank you for subscribing!
          </p>
        )}
      </div>
    </section>
  );
};

export default Newsletter;
