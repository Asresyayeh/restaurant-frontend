import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  FaBars,
  FaChevronDown,
  FaSignOutAlt,
  FaTimes,
  FaUserCircle,
  FaUtensils,
  FaReceipt,
  FaShoppingCart,
} from "react-icons/fa";
import { jwtDecode } from "jwt-decode";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const checkAuthStatus = () => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const user = jwtDecode(token);
        setIsAdmin(user.id === import.meta.env.VITE_ADMIN_ID);
        setIsLoggedIn(true);
      } catch (err) {
        console.error("Failed to decode token:", err);
        setIsAdmin(false);
        setIsLoggedIn(false);
      }
    } else {
      setIsAdmin(false);
      setIsLoggedIn(false);
    }
  };

  useEffect(() => {
    checkAuthStatus();
    window.addEventListener("storage", checkAuthStatus);
    return () => window.removeEventListener("storage", checkAuthStatus);
  }, []);

  useEffect(() => {
    setOpen(false);
    setShowProfileMenu(false);
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    setIsAdmin(false);
    setShowProfileMenu(false);
    navigate("/login");
  };

  const navItems = [
    { label: "Home", to: "/" },
    { label: "Restaurants", to: "/restaurant" },
    { label: "About", to: "/about" },
  ];

  const isActive = (path) =>
    path === "/"
      ? location.pathname === "/" || location.pathname === "/home"
      : location.pathname.startsWith(path);

  return (
    <nav className="fixed left-0 top-0 z-[80] w-full border-b border-white/10 bg-[#11110f]/95 text-white shadow-[0_8px_30px_rgba(0,0,0,0.18)] backdrop-blur-xl">
      <div className="mx-auto flex h-20 w-full max-w-[1480px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link to="/" className="group flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-400 text-stone-950 shadow-[0_8px_25px_rgba(251,191,36,0.18)] transition group-hover:rotate-6">
            <FaUtensils />
          </span>
          <span className="text-xl font-black tracking-tight sm:text-2xl">
            Foodosta
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                isActive(item.to)
                  ? "bg-amber-400 text-stone-950"
                  : "text-stone-300 hover:bg-white/8 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}

          {isAdmin && (
            <Link
              to="/admin-management"
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                isActive("/admin")
                  ? "bg-amber-400 text-stone-950"
                  : "text-stone-300 hover:bg-white/8 hover:text-white"
              }`}
            >
              Admin
            </Link>
          )}

          <Link
            to="/cart"
            className={`ml-2 flex h-11 items-center gap-2 rounded-full px-4 text-sm font-bold transition ${
              isActive("/cart")
                ? "bg-amber-400 text-stone-950"
                : "border border-white/10 bg-white/5 text-stone-200 hover:bg-white/10"
            }`}
          >
            <FaShoppingCart /> Cart
          </Link>

          {isLoggedIn ? (
            <div className="relative ml-2">
              <button
                type="button"
                onClick={() => setShowProfileMenu((visible) => !visible)}
                className="flex h-11 items-center gap-2 rounded-full bg-amber-400 px-4 text-sm font-black text-stone-950 transition hover:bg-amber-300"
              >
                <FaUserCircle className="text-lg" />
                Profile
                <FaChevronDown
                  className={`text-[10px] transition ${
                    showProfileMenu ? "rotate-180" : ""
                  }`}
                />
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 top-[calc(100%+12px)] w-56 overflow-hidden rounded-2xl border border-stone-100 bg-white p-2 shadow-[0_18px_55px_rgba(0,0,0,0.22)]">
                  <Link
                    to="/profile"
                    onClick={() => setShowProfileMenu(false)}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-stone-700 transition hover:bg-stone-100"
                  >
                    <FaUserCircle className="text-orange-500" /> Profile
                  </Link>
                  <Link
                    to="/report"
                    onClick={() => setShowProfileMenu(false)}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-stone-700 transition hover:bg-stone-100"
                  >
                    <FaReceipt className="text-orange-500" /> My reports
                  </Link>
                  <div className="my-1 border-t border-stone-100" />
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-red-600 transition hover:bg-red-50"
                  >
                    <FaSignOutAlt /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="ml-2 flex h-11 items-center rounded-full bg-amber-400 px-5 text-sm font-black text-stone-950 transition hover:-translate-y-0.5 hover:bg-amber-300"
            >
              Login
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((visible) => !visible)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-amber-400 transition hover:bg-white/10 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <FaTimes size={18} /> : <FaBars size={18} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#11110f] px-5 pb-5 pt-3 md:hidden">
          <div className="mx-auto max-w-[1480px] space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={`flex h-12 items-center rounded-xl px-4 text-sm font-bold ${
                  isActive(item.to)
                    ? "bg-amber-400 text-stone-950"
                    : "text-stone-300 hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            ))}

            {isAdmin && (
              <Link
                to="/admin-management"
                onClick={() => setOpen(false)}
                className="flex h-12 items-center rounded-xl px-4 text-sm font-bold text-stone-300 hover:bg-white/5"
              >
                Admin dashboard
              </Link>
            )}

            <Link
              to="/cart"
              onClick={() => setOpen(false)}
              className="flex h-12 items-center gap-2 rounded-xl px-4 text-sm font-bold text-stone-300 hover:bg-white/5"
            >
              <FaShoppingCart /> Cart
            </Link>

            {isLoggedIn ? (
              <>
                <Link
                  to="/profile"
                  onClick={() => setOpen(false)}
                  className="flex h-12 items-center gap-2 rounded-xl px-4 text-sm font-bold text-stone-300 hover:bg-white/5"
                >
                  <FaUserCircle /> Profile
                </Link>
                <Link
                  to="/report"
                  onClick={() => setOpen(false)}
                  className="flex h-12 items-center gap-2 rounded-xl px-4 text-sm font-bold text-stone-300 hover:bg-white/5"
                >
                  <FaReceipt /> My reports
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-red-500 text-sm font-black text-white"
                >
                  <FaSignOutAlt /> Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="mt-2 flex h-12 w-full items-center justify-center rounded-xl bg-amber-400 text-sm font-black text-stone-950"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
