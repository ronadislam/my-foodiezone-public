import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div>
      {/* ✅ Banner Section */}
      <div
        className="bg-cover bg-center h-[70vh] md:h-[80vh] flex items-center justify-center text-white px-4 md:px-6"
        style={{
          backgroundImage: `url('https://i.ibb.co/SDW3NZ0H/2208-i203-047-S-m004-c13-restaurant-bar-cafe-furniture-interior-cartoon.jpg')`,
        }}
      >
        <div className="bg-black/60 p-4 sm:p-6 md:p-8 rounded-xl text-center max-w-lg md:max-w-2xl">
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-3 md:mb-4">
            Welcome to FoodieZone
          </h1>
          <p className="mb-4 md:mb-6 text-sm sm:text-base md:text-lg">
            Explore our top-rated dishes and satisfy your cravings today.
          </p>
          <Link to="/foods">
            <button className="px-4 py-2 sm:px-6 sm:py-2 bg-yellow-400 text-black font-semibold rounded hover:bg-yellow-300 transition duration-300 text-sm sm:text-base">
              See All Foods
            </button>
          </Link>
        </div>
      </div>

      {/* ✅ Extra Section 1: Customer Testimonials */}
      {/* <section className="py-12 bg-gray-50 text-center">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">What Our Customers Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 md:px-20">
          {[
            { name: "Rony", comment: "Best food ever! Fast delivery & tasty dishes!" },
            { name: "Sadia", comment: "Great service, and the presentation was lovely." },
            { name: "Jamal", comment: "Fresh ingredients and amazing flavors!" }
          ].map((review, i) => (
            <div key={i} className="bg-white shadow-lg p-6 rounded-lg">
              <p className="text-gray-700 italic">"{review.comment}"</p>
              <h4 className="mt-4 font-semibold text-gray-900">— {review.name}</h4>
            </div>
          ))}
        </div>
      </section> */}

      {/* ✅ Extra Section 2: Healthy Eating Tips */}
      {/* <section className="py-12 bg-white text-center">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Healthy Eating Tips</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 md:px-20">
          <div className="bg-green-100 p-6 rounded-lg">
            <h3 className="font-bold mb-2">Eat More Vegetables</h3>
            <p className="text-sm text-gray-700">Include colorful vegetables in every meal to boost immunity.</p>
          </div>
          <div className="bg-green-100 p-6 rounded-lg">
            <h3 className="font-bold mb-2">Stay Hydrated</h3>
            <p className="text-sm text-gray-700">Drink at least 8 glasses of water every day to stay healthy.</p>
          </div>
          <div className="bg-green-100 p-6 rounded-lg">
            <h3 className="font-bold mb-2">Avoid Processed Foods</h3>
            <p className="text-sm text-gray-700">Stick to natural ingredients for a healthy lifestyle.</p>
          </div>
        </div>
      </section> */}
    </div>
  );
};

export default Home;
