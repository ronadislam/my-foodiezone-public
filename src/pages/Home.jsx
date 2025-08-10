import { Link } from "react-router-dom";
import WhyChooseUs from "./WhyChooseUs";
import Testimonials from "./Testimonials";
import TopFoods from "./TopFoods";

const Home = () => {
  return (
    <div>
      {/* ✅ Banner Section */}
      <div
        className="bg-cover bg-center h-[70vh] md:h-[80vh] flex items-center px-4 md:px-12 lg:px-20"
        style={{
          backgroundImage: `url('https://i.ibb.co.com/gFSk5vDt/flat-lay-thanksgiving-food-border-assortment-with-copy-space.jpg')`,
        }}
      >
        {/* Text Content */}
        <div className="bg-black/50 p-6 sm:p-8 md:p-10 rounded-xl max-w-lg md:max-w-xl text-left text-gray-100">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
            Welcome to <span className="text-yellow-400">FoodieZone</span>
          </h1>
          <p className="mb-6 text-base sm:text-lg md:text-xl text-gray-200">
            Discover mouth-watering dishes made with love. Let your cravings
            guide you to the flavors you deserve.
          </p>
          <Link to="/foods">
            <button className="px-6 py-3 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-300 transition duration-300 text-sm sm:text-base">
              See All Foods
            </button>
          </Link>
        </div>
      </div>

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Testimonials */}
      <Testimonials />

      {/* Top Foods */}
      <TopFoods />
    </div>
  );
};

export default Home;
