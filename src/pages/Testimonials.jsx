import { Slide } from "react-awesome-reveal";
import { FaQuoteLeft } from "react-icons/fa";

const testimonials = [
  {
    name: "Sarah Ahmed",
    feedback: "The food was absolutely amazing and the service was top-notch. Highly recommended!",
    image: "https://i.ibb.co/BKGtXs58/man-face-smiling-icon-flat-design-vector-28009618.jpg"
  },
  {
    name: "John Rahman",
    feedback: "I loved the ambiance and the dishes were very authentic and flavorful!",
    image: "https://i.ibb.co/NdJMHJxW/images.png"
  },
  {
    name: "Nusrat Jahan",
    feedback: "Best restaurant in town. Will definitely come again with my friends!",
    image: "https://i.ibb.co/8gTywcCL/images.png"
  }
];

const Testimonials = () => {
  return (
    <section className="py-20 px-6 bg-gradient-to-r from-yellow-50 via-white to-yellow-50 dark:from-[#121212] dark:via-[#181818] dark:to-[#121212] transition-colors duration-700">
      <Slide triggerOnce>
        <h2 className="text-5xl font-extrabold text-center mb-16 text-[#222] dark:text-white tracking-tight drop-shadow-md">
          What Our <span className="text-yellow-500">Customers</span> Say
        </h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {testimonials.map(({ name, feedback, image }, index) => (
            <div
              key={index}
              className="relative bg-white/70 dark:bg-[#2f2f2f]/90 backdrop-blur-md rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-shadow duration-400 transform hover:-translate-y-1 cursor-default"
            >
              {/* Quote icon */}
              <FaQuoteLeft
                size={40}
                className="absolute top-6 left-6 text-yellow-400 opacity-20"
              />

              {/* Customer image */}
              <img
                src={image}
                alt={name}
                className="w-24 h-24 rounded-full mx-auto border-4 border-yellow-400 shadow-lg object-cover mb-6"
              />

              {/* Feedback */}
              <p className="text-gray-800 dark:text-gray-200 italic text-lg leading-relaxed">
                “{feedback}”
              </p>

              {/* Name */}
              <h4 className="mt-8 text-center text-xl font-semibold text-yellow-600 dark:text-yellow-400 tracking-wide">
                {name}
              </h4>
            </div>
          ))}
        </div>
      </Slide>
    </section>
  );
};

export default Testimonials;
