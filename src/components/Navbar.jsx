import { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { Menu, X } from "lucide-react"; // install: npm i lucide-react

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const handleLogout = () => {
    logout();
    setIsOpen(false);
  };

  const navLinks = (
    <>
      <li>
        <NavLink to="/" onClick={() => setIsOpen(false)}>
          Home
        </NavLink>
      </li>
      <li>
        <NavLink to="/foods" onClick={() => setIsOpen(false)}>
          All Foods
        </NavLink>
      </li>
      <li>
        <NavLink to="/gallery" onClick={() => setIsOpen(false)}>
          Gallery
        </NavLink>
      </li>
      {user && (
        <>
          <li>
            <NavLink to="/my-orders" onClick={() => setIsOpen(false)}>
              My Orders
            </NavLink>
          </li>
          <li>
            <NavLink to="/add-food" onClick={() => setIsOpen(false)}>
              Add Food
            </NavLink>
          </li>
          <li>
            <NavLink to="/my-foods" onClick={() => setIsOpen(false)}>
              My Foods
            </NavLink>
          </li>
        </>
      )}
    </>
  );

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-xl font-bold text-orange-500">
         FoodieZone
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-6 items-center">
          <ul className="flex gap-6 text-sm font-medium text-gray-700">
            {navLinks}
          </ul>
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">
                {user.displayName || "User"}
              </span>
              <button
                onClick={handleLogout}
                className="bg-orange-500 text-white px-3 py-1 rounded hover:bg-orange-600 text-sm"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex gap-3">
              <Link
                to="/login"
                className="text-sm btn btn-natural  hover:underline"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="btn btn-warning"
              >
                Register
              </Link>
            </div>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={toggleMenu}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white px-4 pb-4 border-t">
          <ul className="flex flex-col gap-4 py-2 text-sm font-medium text-gray-700">
            {navLinks}
          </ul>
          <div className="flex flex-col gap-2 pt-2">
            {user ? (
              <>
                <span className="text-sm text-gray-600">
                  {user.displayName || "User"}
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-orange-500 text-white px-3 py-1 rounded hover:bg-orange-600 text-sm"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm hover:underline">
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-orange-500 text-white px-3 py-1 rounded hover:bg-orange-600 text-sm"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
