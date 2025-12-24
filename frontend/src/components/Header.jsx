import React, { useContext, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShoppingCart,
  faBars,
  faHome,
  faPhone,
  faUser,
  faSearch,
  faTimes,
  faHeart,
} from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { EcommContext } from "../../store/ecomprovider";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    user,
    isSidebarOpen,
    isSearchOpen,
    cartCount,
    wishlistCount,
    setIsSidebarOpen,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsSearchOpen,
    setIsScrolled,
    setSearchQuery,
  } = useContext(EcommContext);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [setIsScrolled]);

  const navItems = [
    { label: "All Categories", path: "/home" },
    { label: "Projects", path: "/coming-soon" },
    { label: "Home", path: "/" },
    { label: "Courses", path: "/coming-soon" },
  ];

  return (
    <>
      {/* MAIN HEADER */}
      <header
        className="bg-white shadow-md sticky top-0 z-50 w-full"
        style={{ userSelect: "none" }}
      >
        {/* Mobile Top Bar */}
        <div className="container mx-auto px-4 py-2.5 flex justify-between items-center md:hidden">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="text-gray-600 hover:text-indigo-600"
          >
            <FontAwesomeIcon icon={faBars} className="text-2xl" />
          </button>

          <span onClick={() => navigate("/")} className="font-bold text-xl">
            Innovative Hub
          </span>

          <div className="flex items-center space-x-4">
            <button onClick={() => setIsSearchOpen(!isSearchOpen)}>
              <FontAwesomeIcon icon={faSearch} className="text-2xl" />
            </button>

            <button
              onClick={() => setIsWishlistOpen(true)}
              className="relative text-gray-600 hover:text-red-500"
            >
              <FontAwesomeIcon icon={faHeart} className="text-2xl" />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative text-gray-600 hover:text-indigo-600"
            >
              <FontAwesomeIcon icon={faShoppingCart} className="text-2xl" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Desktop Header */}
        <div className="hidden md:flex container mx-auto px-4 py-2.5 items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="text-gray-600 hover:text-indigo-600"
            >
              <FontAwesomeIcon icon={faBars} className="text-2xl" />
            </button>

            <img
              src="/inologo2.png"
              alt="Logo"
              className="w-16 h-16 cursor-pointer"
              onClick={() => navigate("/")}
            />

            <Link
              to="/"
              className="text-2xl font-bold text-indigo-600"
              style={{ textDecoration: "none" }}
            >
              Innovative Hub
            </Link>
          </div>

          <div className="flex-grow max-w-lg relative mx-8">
            <input
              type="text"
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for products..."
              className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:ring-2 focus:ring-indigo-500"
            />
            <FontAwesomeIcon
              icon={faSearch}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
          </div>

          <div className="flex items-center space-x-6">
            <Link
              to="/home"
              className="text-gray-600 hover:text-indigo-600 flex items-center gap-2"
            >
              <FontAwesomeIcon icon={faHome} />
              <span>Home</span>
            </Link>

            {user ? (
              <Link
                to="/home/account"
                className="text-gray-600 hover:text-indigo-600 flex items-center gap-2"
              >
                <FontAwesomeIcon icon={faUser} />
                <span>Account</span>
              </Link>
            ) : (
              <Link
                to="/login"
                className="text-red-600 hover:text-indigo-600 flex items-center gap-2"
              >
                <FontAwesomeIcon icon={faUser} />
                <span>Login</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* 🔹 SECOND NAV STRIP */}
<section className="mb-6">
  <div
    className="w-full h-[60px] flex items-center px-4 md:px-8 lg:px-12"
    style={{
      background:
        "linear-gradient(90deg, #2985CB 0%, #63A8D0 50%, #2985CB 100%)",
    }}
  >
    <div className="flex gap-6 w-full overflow-x-auto hide-scrollbar justify-center">
      {[
        { label: "Home", path: "/" },
        { label: "All Products", path: "/home" },
        { label: "Projects", path: "/coming-soon" },
        { label: "Courses", path: "/coming-soon" },
      ].map((item, index) => {
        const isActive = location.pathname === item.path;

        return (
          <button
            key={index}
            onClick={() => navigate(item.path)}
            className="flex items-center justify-center h-[36px] text-sm font-medium whitespace-nowrap transition-all"
            style={{
              minWidth: "140px",
              borderRadius: "20px",
              padding: "0 20px",
              background: isActive ? "#2985CB" : "#EBF8FF",
              color: isActive ? "#ffffff" : "#1a1a1a",
              border: isActive ? "none" : "1px solid #2985CB",
            }}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  </div>
</section>

    </>
  );
};

export default Header;
