import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiMinus } from "react-icons/fi";

const faqs = [
  {
    question: "How can I place an order?",
    answer:
      "Browse restaurants or food items on our website/app, add your favorites to the cart, and click 'Order Now' to complete your order easily.",
  },
  {
    question: "Can I customize my food after placing the order?",
    answer:
      "Yes, for many items you can customize toppings, spice levels, sauces, or side items. Customization options are available on the order page.",
  },
  {
    question: "How much is the delivery charge?",
    answer:
      "Delivery charges vary depending on your location and the restaurant. Before confirming the order, delivery charges will be shown separately in the bill.",
  },
  {
    question: "Do you support Cash on Delivery (COD)?",
    answer:
      "Yes, we support both Cash on Delivery and online payment methods (Bkash, Nagad, Card, Stripe, etc.).",
  },
  {
    question: "How can I track my order status?",
    answer:
      "Go to the 'My Orders' section in your account to track your delivery progress in real time.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="max-w-3xl mx-auto p-8">
      <h2 className="text-4xl font-extrabold text-center mb-10 text-gray-800 ">
        🍴 Frequently Asked Questions
      </h2>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center px-6 py-5 text-left font-semibold text-gray-900 hover:bg-gray-50 transition"
            >
              <span>{faq.question}</span>
              {openIndex === index ? (
                <FiMinus className="text-xl text-red-500" />
              ) : (
                <FiPlus className="text-xl text-gray-500" />
              )}
            </button>

            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="px-6 pb-5 text-gray-600 leading-relaxed"
                >
                  {faq.answer}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
