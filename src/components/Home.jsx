import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowRight,
  FaBolt,
  FaClock,
  FaStar,
  FaUtensils,
} from "react-icons/fa";
import PizzaImage from "../assets/Pizza.jpg";

const API_URL = import.meta.env.VITE_API_URL;

const Home = () => {
  const [restaurants, setRestaurants] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const res = await fetch(`${API_URL}/restaurants`);
        const data = await res.json();
        setRestaurants(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Failed to fetch restaurants:", error);
      }
    };

    fetchRestaurants();
  }, []);

  return (
    <main className="relative h-[calc(100dvh-80px)] min-h-[560px] overflow-hidden bg-[#11110f] text-white">
      <div className="absolute left-[55%] top-[-12rem] h-[35rem] w-[35rem] rounded-full bg-amber-400/10 blur-3xl" />
      <div className="absolute bottom-[-12rem] right-[-8rem] h-[30rem] w-[30rem] rounded-full bg-orange-600/10 blur-3xl" />

      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-6 lg:min-h-[680px] lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:py-16">
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-300">
            <FaBolt className="text-[10px]" /> Fast · Fresh · Delicious
          </div>

          <h1 className="max-w-3xl text-5xl font-black leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
            Good food,
            <span className="block text-amber-400">delivered happy.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-7 text-stone-300 sm:text-lg">
            Discover local favorites and traditional Ethiopian flavors, prepared
            fresh and delivered straight to your door.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => navigate("/restaurant")}
              className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-amber-400 px-7 font-bold text-stone-950 shadow-[0_12px_35px_rgba(251,191,36,0.22)] transition hover:-translate-y-0.5 hover:bg-amber-300"
            >
              Explore restaurants
              <FaArrowRight className="transition group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={() => navigate("/restaurant")}
              className="inline-flex h-14 items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 font-bold text-white backdrop-blur transition hover:border-white/30 hover:bg-white/10"
            >
              View all menus
            </button>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.04] py-4 backdrop-blur">
            <div className="px-3 text-center sm:px-5">
              <div className="flex items-center justify-center gap-1 text-lg font-black text-amber-400">
                <FaStar className="text-sm" /> 4.9
              </div>
              <p className="mt-1 text-xs text-stone-400">Top rating</p>
            </div>
            <div className="px-3 text-center sm:px-5">
              <div className="flex items-center justify-center gap-1 text-lg font-black text-white">
                <FaClock className="text-sm text-amber-400" /> 25m
              </div>
              <p className="mt-1 text-xs text-stone-400">Avg. delivery</p>
            </div>
            <div className="px-3 text-center sm:px-5">
              <div className="flex items-center justify-center gap-1 text-lg font-black text-white">
                <FaUtensils className="text-sm text-amber-400" />{" "}
                {restaurants.length || "30"}+
              </div>
              <p className="mt-1 text-xs text-stone-400">Local spots</p>
            </div>
          </div>

          {restaurants.length > 0 && (
            <div className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-3">
                {restaurants.slice(0, 4).map((restaurant) => (
                  <button
                    type="button"
                    key={restaurant._id}
                    onClick={() => navigate(`/menu/${restaurant._id}`)}
                    className="h-12 w-12 overflow-hidden rounded-full border-2 border-[#11110f] bg-stone-800 shadow-lg transition hover:z-10 hover:-translate-y-1"
                    title={restaurant.name}
                  >
                    {restaurant.image && (
                      <img
                        src={restaurant.image}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    )}
                  </button>
                ))}
              </div>
              <div>
                <p className="text-sm font-bold">Popular near you</p>
                <p className="text-xs text-stone-400">
                  From neighborhood favorites
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="relative mx-auto w-full max-w-[520px] lg:justify-self-end">
          <div className="absolute inset-8 rounded-full border border-amber-300/20" />
          <div className="absolute inset-16 rounded-full border border-dashed border-amber-300/30" />

          <div className="relative mx-auto h-[390px] w-[390px] max-w-[82vw] overflow-hidden rounded-full border-[10px] border-[#24241f] shadow-[0_30px_90px_rgba(0,0,0,0.55)] sm:h-[480px] sm:w-[480px]">
            <img
              src={PizzaImage}
              alt="Fresh pizza"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
          </div>

          <div className="absolute right-0 top-8 rounded-2xl border border-white/10 bg-[#1b1b18]/95 px-4 py-3 shadow-2xl backdrop-blur sm:right-[-1rem]">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-400 text-lg">
                🔥
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-400">
                  Today’s special
                </p>
                <p className="mt-0.5 font-bold">Spicy Chicken</p>
              </div>
            </div>
          </div>

          <div className="absolute bottom-7 left-0 rounded-2xl border border-white/10 bg-white px-4 py-3 text-stone-950 shadow-2xl sm:left-[-2rem]">
            <p className="text-xs font-bold text-stone-500">Delivery time</p>
            <p className="mt-1 text-xl font-black">25–35 min</p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
