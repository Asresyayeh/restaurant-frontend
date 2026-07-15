import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaCheck,
  FaSearch,
  FaShoppingCart,
  FaStar,
  FaUtensils,
} from "react-icons/fa";

const MenuPage = () => {
  const { id: restaurantId } = useParams();
  const navigate = useNavigate();
  const [restaurant, setRestaurant] = useState({ menuItem: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [addedItemId, setAddedItemId] = useState(null);
  const [cartMessage, setCartMessage] = useState(""); // State for cart confirmation message

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchRestaurant = async () => {
      try {
        const res = await fetch(`${API_URL}/restaurants/${restaurantId}`);
        const data = await res.json();

        if (!res.ok) {
          setError(data.message || "Restaurant not found");
        } else {
          setRestaurant({ ...data, menuItem: data.menuItem || [] });
        }
      } catch (err) {
        console.error(err);
        setError("Failed to fetch restaurant data.");
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurant();
  }, [restaurantId, API_URL]);

  const handleAddToCart = async (item) => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please log in or register before adding items to your cart.");
      sessionStorage.setItem("redirectAfterLogin", `/menu/${restaurant._id}`);
      navigate("/login");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/cart/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          menuItemId: item._id,
          quantity: 1,
        }),
      });

      const result = await response.json();
      if (!result.success)
        throw new Error(result.message || "Failed to add item to cart");

      setAddedItemId(item._id);
      setCartMessage(`${item.name} added to your cart!`); // Set cart confirmation message
      window.setTimeout(() => setAddedItemId(null), 1500);
      window.setTimeout(() => setCartMessage(""), 3000); // Clear message after 3 seconds
    } catch (err) {
      console.error("Error adding item to cart:", err);
      alert("Failed to add item to cart. Please try again.");
    }
  };

  const filteredItems = restaurant.menuItem.filter((item) =>
    item.name?.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );

  if (loading) {
    return (
      <main className="min-h-screen bg-[#fbfaf7] pt-24 px-5">
        <div className="mx-auto max-w-7xl animate-pulse">
          <div className="h-80 rounded-[2rem] bg-stone-200" />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-3xl bg-white p-3"
              >
                <div className="h-48 rounded-2xl bg-stone-200" />
                <div className="mt-4 h-5 rounded bg-stone-200" />
                <div className="mt-3 h-10 rounded-xl bg-stone-200" />
              </div>
            ))}
          </div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#fbfaf7] px-5 pt-20">
        <div className="rounded-3xl border border-red-100 bg-white p-10 text-center shadow-xl">
          <p className="text-lg font-semibold text-red-600">{error}</p>
          <button
            onClick={() => navigate("/restaurant")}
            className="mt-5 rounded-full bg-stone-900 px-5 py-3 text-sm font-semibold text-white"
          >
            Browse restaurants
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8f6f1] pb-16 pt-20">
      {cartMessage && (
        <div className="fixed bottom-5 right-5 z-50 rounded-full bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-2xl">
          {cartMessage}
        </div>
      )}

      <section className="mx-auto max-w-7xl px-5 pt-6 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-5 inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-stone-600 transition hover:bg-white hover:text-stone-950"
        >
          <FaArrowLeft /> Back
        </button>

        <div className="relative min-h-[330px] overflow-hidden rounded-[2rem] bg-stone-950 shadow-[0_22px_60px_rgba(41,37,36,0.18)]">
          {restaurant.image && (
            <img
              src={restaurant.image}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-45"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/5" />
          <div className="relative flex min-h-[330px] items-end px-6 py-9 sm:px-10 sm:py-12">
            <div className="max-w-2xl text-white">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] backdrop-blur">
                  {restaurant.cuisine || "Restaurant"}
                </span>
                <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-stone-950">
                  ★ {restaurant.rating || "4.8"}
                </span>
              </div>
              <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
                {restaurant.name}
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-6 text-stone-200 sm:text-base">
                {restaurant.description ||
                  "Fresh flavors, carefully prepared and ready to enjoy."}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-stone-900">
                  {restaurant.deliveryTime || "25–35 min"} delivery
                </span>
                {restaurant._id && (
                  <Link
                    to={`/restaurant/${restaurant._id}/catering`}
                    className="rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white hover:text-stone-950"
                  >
                    Catering menu
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-600">
              Discover the menu
            </p>
            <h2 className="mt-1 text-3xl font-black text-stone-950 sm:text-4xl">
              Our dishes
            </h2>
          </div>

          <label className="relative block w-full sm:w-80">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search the menu"
              className="h-12 w-full rounded-full border border-stone-200 bg-white pl-11 pr-4 text-sm text-stone-900 shadow-sm outline-none transition placeholder:text-stone-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
            />
          </label>
        </div>

        {filteredItems.length > 0 ? (
          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredItems.map((item) => {
              const isAdded = addedItemId === item._id;
              return (
                <article
                  key={item._id}
                  className="group overflow-hidden rounded-[1.5rem] border border-stone-100 bg-white shadow-[0_12px_35px_rgba(41,37,36,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(41,37,36,0.13)]"
                >
                  <div className="relative h-52 overflow-hidden bg-stone-100">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-stone-300">
                        <FaUtensils size={42} />
                      </div>
                    )}
                    <div className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-sm font-black text-stone-950 shadow-md backdrop-blur">
                      ${Number(item.price || 0).toFixed(2)}
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="min-h-14 text-xl font-extrabold leading-7 text-stone-950">
                      {item.name}
                    </h3>
                    {item.description && (
                      <p className="mt-1 min-h-10 text-sm leading-5 text-stone-500">
                        {item.description}
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={() => handleAddToCart(item)}
                      className={`mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold transition active:scale-[0.98] ${
                        isAdded
                          ? "bg-emerald-500 text-white"
                          : "bg-amber-400 text-stone-950 hover:bg-amber-300"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <FaCheck /> Added
                        </>
                      ) : (
                        <>
                          <FaShoppingCart /> Add to cart
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-7 rounded-[2rem] border border-dashed border-stone-300 bg-white py-16 text-center">
            <FaUtensils className="mx-auto text-4xl text-stone-300" />
            <h3 className="mt-4 text-xl font-bold text-stone-900">
              {searchQuery ? "No matching dishes" : "The menu is empty"}
            </h3>
            <p className="mt-2 text-sm text-stone-500">
              {searchQuery
                ? "Try a different dish name."
                : "Please check back soon for new items."}
            </p>
          </div>
        )}
      </section>
    </main>
  );
};

export default MenuPage;
