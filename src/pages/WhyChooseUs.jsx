import { Fade } from "react-awesome-reveal";
import { FaStar, FaShippingFast, FaLeaf } from "react-icons/fa";

const WhyChooseUs = () => {
  const features = [
    {
      icon: <FaStar className="text-5xl text-yellow-300 drop-shadow-[0_0_15px_rgba(255,215,0,0.7)]" />,
      title: "Top Rated Dishes",
      desc: "Loved by thousands! Our chefs create 5-star flavors every single day.",
      gradient: "from-red-500 to-orange-500",
    },
    {
      icon: <FaShippingFast className="text-5xl text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.6)]" />,
      title: "Lightning Fast Delivery",
      desc: "Get your order in record time – hot, fresh, and ready to enjoy.",
      gradient: "from-orange-500 to-yellow-500",
    },
    {
      icon: <FaLeaf className="text-5xl text-green-300 drop-shadow-[0_0_15px_rgba(34,197,94,0.7)]" />,
      title: "Fresh & Organic",
      desc: "We hand-pick the best ingredients so you get unbeatable taste.",
      gradient: "from-yellow-500 to-red-500",
    },
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-[#fff5eb] to-[#ffe3d3] dark:from-[#1a1a1a] dark:to-[#2a2a2a] transition-colors duration-500">
      <Fade direction="up" triggerOnce>
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-14 text-[#1f1f1f] dark:text-white tracking-tight">
          🎯 Why <span className="bg-gradient-to-r from-red-500 to-yellow-500 bg-clip-text text-transparent">Choose Us</span> Today?
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((item, index) => (
            <div
              key={index}
              className={`relative overflow-hidden rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-500 border border-transparent 
                         bg-gradient-to-br ${item.gradient}`}
            >
              {/* Shine Effect */}
              <div className="absolute inset-0 bg-white/20 opacity-0 hover:opacity-100 transition-opacity duration-500" />

              {/* Icon */}
              <div className="flex justify-center items-center mb-6 animate-bounce-slow">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold mb-3 text-white drop-shadow-md">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-white/90 leading-relaxed font-medium">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </Fade>
    </section>
  );
};

export default WhyChooseUs;
