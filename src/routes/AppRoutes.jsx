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
import PurchasePage from '../pages/PurchasePage';

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: (
      <div className="text-center p-10 text-red-600">404 - Page Not Found</div>
    ),
    children: [
      { path: "/", element: <Home /> },
      { path: "/foods", element: <AllFoods /> },
      { path: "/food/:id", element: <FoodDetails /> },
      { path: "/gallery", element: <Gallery /> },
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
      { path: "/gallery", element: <Gallery />},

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
        path: "/my-orders",
        element: (
          <PrivateRoute>
            <MyOrders />
          </PrivateRoute>
        ),
      },
    ],
  },
]);

export default router;
