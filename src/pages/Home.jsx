import { Link } from "react-router-dom";
import WhyChooseUs from "./WhyChooseUs";
import Testimonials from "./Testimonials";
import TopFoods from "./TopFoods";
import SalesPromotion from "./SalesPromotion";
import Newsletter from "./NewsLatter";
import FAQ from "./FAQ";

// ✅ Hero Section Component
const Hero = () => {
  return (
    <section
      className="relative bg-cover bg-center h-[70vh] md:h-[85vh] flex items-center"
      style={{
        backgroundImage: `url('https://i.ibb.co.com/gFSk5vDt/flat-lay-thanksgiving-food-border-assortment-with-copy-space.jpg')`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative px-6 md:px-16 lg:px-24 max-w-2xl">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
          Welcome to{" "}
          <span className="text-yellow-400 drop-shadow-lg">FoodieZone</span>
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-200">
          Discover delicious meals made with love.  
          From comfort food to gourmet dishes, satisfy your cravings here.
        </p>

        {/* CTA Buttons */}
        <div className="mt-6 flex gap-4">
          <Link to="/foods">
            <button className="px-6 py-3 bg-yellow-400 text-black font-semibold rounded-xl shadow-md hover:bg-yellow-300 transition duration-300">
              🍴 Explore Foods
            </button>
          </Link>
          <Link to="/about">
            <button className="px-6 py-3 bg-transparent border border-white text-white font-semibold rounded-xl hover:bg-white hover:text-black transition duration-300">
              Learn More
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

const Home = () => {
  return (
    <div>
      {/* ✅ Hero Section */}
      <Hero />

      {/* ✅ Why Choose Us */}
      <WhyChooseUs />

      {/* ✅ Testimonials */}
      <Testimonials />

      {/* ✅ Newsletter */}
      <Newsletter />

      {/* ✅ Top Foods */}
      <TopFoods />

      {/* ✅ Sales Promotion */}
      <SalesPromotion />

      {/* faq section */}
      <FAQ></FAQ>
    </div>
  );
};

export default Home;
