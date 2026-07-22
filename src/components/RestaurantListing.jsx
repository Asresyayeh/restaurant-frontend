import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaClock, FaStar, FaUtensils } from "react-icons/fa";

const API_URL = import.meta.env.VITE_API_URL;

const RestaurantListing = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const res = await fetch(`${API_URL}/restaurants`);
        if (!res.ok) throw new Error("Failed to load restaurants");

        const data = await res.json();
        setRestaurants(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error(error);
        setError("We couldn’t load restaurants right now.");
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  if (loading) {
    return (
      <section className="bg-[#f8f6f1] px-5 py-20 sm:px-8">
        <div className="mx-auto w-full animate-pulse">
          <div className="h-10 w-64 rounded-full bg-stone-200" />
          <div className="mt-4 h-16 w-full max-w-2xl rounded-2xl bg-stone-200" />
          <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-5">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-[430px] rounded-[2rem] bg-stone-200"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="bg-[#f8f6f1] px-5 py-20">
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-red-100 bg-white p-10 text-center shadow-sm">
          <FaUtensils className="mx-auto text-5xl text-stone-300" />
          <h2 className="mt-5 text-2xl font-black text-stone-950">
            Restaurants unavailable
          </h2>
          <p className="mt-2 text-sm text-stone-500">{error}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative w-full overflow-hidden bg-[#f8f6f1] px-5 py-20 sm:px-8 lg:px-10">
      <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-orange-300/10 blur-3xl" />
      <div className="absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-amber-300/10 blur-3xl" />

      <div className="relative mx-auto w-full">
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-orange-600">
              Popular picks
            </p>
            <h2 className="mt-2 max-w-3xl text-4xl font-black leading-tight text-stone-950 sm:text-5xl lg:text-6xl">
              Restaurants near you
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-stone-500 sm:text-right">
            Discover trusted local favorites and enjoy fresh food delivered
            straight to your door.
          </p>
        </div>

        {restaurants.length === 0 ? (
          <div className="rounded-[2rem] border border-dashed border-stone-300 bg-white/70 py-16 text-center">
            <FaUtensils className="mx-auto text-5xl text-stone-300" />
            <p className="mt-5 text-lg font-bold text-stone-700">
              No restaurants found right now.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5">
            {restaurants.map((restaurant, index) => (
              <Link
                key={restaurant._id}
                to={`/menu/${restaurant._id}`}
                className="group relative w-full overflow-hidden rounded-[2rem] border border-white/10 bg-stone-950 shadow-[0_18px_50px_rgba(41,37,36,0.10)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_28px_70px_rgba(41,37,36,0.18)]"
              >
                <article className="relative h-[430px] w-full overflow-hidden">
                  {restaurant.image ? (
                    <img
                      src={restaurant.image}
                      alt={restaurant.name}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-stone-200 text-stone-400">
                      <FaUtensils size={52} />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-black/5" />

                  <div className="absolute left-5 top-5 flex items-center gap-2">
                    <span className="rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-xs font-bold text-white backdrop-blur">
                      {restaurant.cuisine || "Featured"}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1.5 text-xs font-black text-stone-950">
                      <FaStar className="text-[10px]" />{" "}
                      {restaurant.rating || "4.8"}
                    </span>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7">
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-400">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="text-3xl font-black leading-tight text-white">
                      {restaurant.name}
                    </h3>

                    <div className="mt-3 flex items-center gap-2 text-sm text-stone-200">
                      <FaClock className="text-amber-400" />
                      <span>{restaurant.deliveryTime || "25–35 min"}</span>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-4">
                      <p className="truncate pr-3 text-sm text-stone-300">
                        {restaurant.location || "Local favorite"}
                      </p>
                      <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-amber-400 text-stone-950 transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:bg-white">
                        <FaArrowRight />
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default RestaurantListing;
