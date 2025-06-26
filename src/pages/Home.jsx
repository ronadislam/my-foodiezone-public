import { Link } from "react-router-dom";
import WhyChooseUs from "./WhyChooseUs";
import Testimonials from "./Testimonials";
import TopFoods from "./TopFoods";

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

        {/* Why Choose us */}
      <WhyChooseUs></WhyChooseUs>

      {/* Testimonials */}
      <Testimonials></Testimonials>

      <TopFoods></TopFoods>
    </div>
  );
};

export default Home;
