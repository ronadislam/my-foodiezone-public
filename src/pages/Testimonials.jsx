import { Slide } from "react-awesome-reveal";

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
    <section className="py-16 px-4 bg-gradient-to-r from-yellow-50 via-white to-yellow-50 dark:from-[#121212] dark:via-[#181818] dark:to-[#121212] transition-colors duration-500">
      <Slide triggerOnce>
        <h2 className="text-4xl font-bold text-center mb-12 text-[#333] dark:text-white">What Our Customers Say</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-white dark:bg-[#2b2b2b] rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition duration-300"
            >
              <img
                src={t.image}
                alt={t.name}
                className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
              />
              <p className="text-gray-700 dark:text-gray-300 italic">"{t.feedback}"</p>
              <h4 className="mt-4 font-semibold text-lg text-[#222] dark:text-white">{t.name}</h4>
            </div>
          ))}
        </div>
      </Slide>
    </section>
  );
};

export default Testimonials;
