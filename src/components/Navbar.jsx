import { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { Menu, X } from "lucide-react";
import ThemeToggle from "../components/ThemeToggle";

const Navbar = () => {
  const { user, logout, loading } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);
  const handleLogout = () => {
    logout();
    setIsOpen(false);
    setDropdownOpen(false);
  };

  if (loading) return null;

  const navLinksLoggedOut = (
    <>
      <li><NavLink to="/" onClick={() => setIsOpen(false)}>Home</NavLink></li>
      <li><NavLink to="/foods" onClick={() => setIsOpen(false)}>All Foods</NavLink></li>
      <li><NavLink to="/gallery" onClick={() => setIsOpen(false)}>Gallery</NavLink></li>
    </>
  );

  const navLinksLoggedIn = (
    <>
      <li><NavLink to="/" onClick={() => setIsOpen(false)}>Home</NavLink></li>
      <li><NavLink to="/foods" onClick={() => setIsOpen(false)}>All Foods</NavLink></li>
      <li><NavLink to="/gallery" onClick={() => setIsOpen(false)}>Gallery</NavLink></li>
      <li><NavLink to="/my-foods" onClick={() => setIsOpen(false)}>My Foods</NavLink></li>
      <li><NavLink to="/add-food" onClick={() => setIsOpen(false)}>Add Food</NavLink></li>
      <li><NavLink to="/my-orders" onClick={() => setIsOpen(false)}>My Orders</NavLink></li>
    </>
  );

  return (
    <header className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 shadow-md sticky top-0 z-50 w-full">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-xl font-bold text-white">
          FoodieZone
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 text-white">
          <ul className="flex gap-6 text-sm font-medium">
            {user ? navLinksLoggedIn : navLinksLoggedOut}
          </ul>

          {/* Theme Toggle Desktop */}
          <div className="ml-4">
            <ThemeToggle />
          </div>

          {/* User Section */}
          {user ? (
            <div className="relative">
              <img
                src={user.photoURL || "https://i.ibb.co/0VrkJYB/default-user.png"}
                alt="profile"
                className="w-9 h-9 rounded-full cursor-pointer border-2 border-white"
                onClick={toggleDropdown}
              />
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white border rounded shadow-lg z-10 text-gray-800">
                  <Link to="/my-foods" onClick={() => setDropdownOpen(false)} className="block px-4 py-2 text-sm hover:bg-gray-100">My Foods</Link>
                  <Link to="/add-food" onClick={() => setDropdownOpen(false)} className="block px-4 py-2 text-sm hover:bg-gray-100">Add Food</Link>
                  <Link to="/my-orders" onClick={() => setDropdownOpen(false)} className="block px-4 py-2 text-sm hover:bg-gray-100">My Orders</Link>
                  <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100">Logout</button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex gap-3">
              <Link to="/login" className="px-4 py-1 font-semibold border border-white rounded hover:bg-white hover:text-orange-500">Login</Link>
              <Link to="/register" className="bg-white text-orange-500 px-3 py-1 rounded hover:bg-gray-200 text-sm">Register</Link>
            </div>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={toggleMenu}>
            {isOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden text-white bg-orange-500 px-4 pb-4 border-t border-orange-600">
          <ul className="flex flex-col gap-4 py-2 text-sm font-medium">
            {user ? navLinksLoggedIn : navLinksLoggedOut}
          </ul>

          {/* Theme Toggle Mobile */}
          <div className="pt-3 pb-2">
            <ThemeToggle />
          </div>

          {/* Auth Section */}
          <div className="flex flex-col gap-2 pt-2">
            {user ? (
              <>
                <Link to="/my-foods" onClick={() => setIsOpen(false)} className="text-sm hover:underline">My Foods</Link>
                <Link to="/add-food" onClick={() => setIsOpen(false)} className="text-sm hover:underline">Add Food</Link>
                <Link to="/my-orders" onClick={() => setIsOpen(false)} className="text-sm hover:underline">My Orders</Link>
                <button onClick={handleLogout} className="bg-white text-orange-500 px-3 py-1 rounded hover:bg-gray-200 text-sm">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm hover:underline">Login</Link>
                <Link to="/register" className="bg-white text-orange-500 px-3 py-1 rounded hover:bg-gray-200 text-sm">Register</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
