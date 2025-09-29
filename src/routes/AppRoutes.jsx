import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home";
import AllFoods from "../pages/allFoods";
import AddFood from "../pages/AddFoods";
import MyFoods from "../pages/MyFood";
import MyOrders from "../pages/MyOrders";
import Gallery from "../pages/Gallery";
import FoodDetails from "../pages/FoodDetails";
import Login from "../pages/Login";
import Register from "../pages/Register";
import PrivateRoute from "./PrivateRoute";
import PurchasePage from "../pages/PurchasePage";
import UpdateFood from "../pages/updateFood";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
   errorElement: (
  <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-gray-50 to-gray-100 text-gray-800">
    <h1 className="text-9xl font-extrabold text-red-600 drop-shadow-lg">404</h1>
    <h2 className="mt-4 text-2xl font-semibold">Page Not Found</h2>
    <p className="mt-2 text-gray-600 max-w-md text-center">
      Sorry, the page you are looking for doesn’t exist or has been moved.
    </p>
    <a
      href="/"
      className="mt-6 inline-block px-8 py-3 text-white bg-red-600 rounded-full shadow-md hover:bg-red-700 transition transform hover:scale-105"
    >
      Back to Home
    </a>
  </div>
),

    children: [
      { path: "/", element: <Home /> },
      { path: "/foods", element: <AllFoods /> },
      { path: "/food/:id", element: <FoodDetails /> },
      { path: "/gallery", element: <Gallery /> },
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
      { path: "/gallery", element: <Gallery /> },

      // 🔐 Protected Routes
      {
        path: "/purchase/:id",
        element: (
          <PrivateRoute>
            <PurchasePage />
          </PrivateRoute>
        ),
      },
      {
        path: "/add-food",
        element: (
          <PrivateRoute>
            <AddFood />
          </PrivateRoute>
        ),
      },
      {
        path: "/my-foods",
        element: (
          <PrivateRoute>
            <MyFoods />
          </PrivateRoute>
        ),
      },
      {
        path: "/update-food/:id",
        element: (
          <PrivateRoute>
            <UpdateFood />
          </PrivateRoute>
        ),
        loader: ({ params }) =>
          fetch(
            `https://restaurant-code-server-nine.vercel.app/api/foods/${params.id}`
          ),
      },
      {
        path: "/my-orders",
        element: (
          <PrivateRoute>
            <MyOrders />
          </PrivateRoute>
        ),
      },
      {
        path: "/update-food/:id",
        element: (
          <PrivateRoute>
            <UpdateFood />
          </PrivateRoute>
        ),
      },
    ],
  },
]);

export default router;
