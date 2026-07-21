import React, { useState, useEffect } from "react";
import { FaArrowRight, FaUtensils } from "react-icons/fa";

const API_URL = import.meta.env.VITE_API_URL;

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${API_URL}/categories`);
        if (!response.ok) throw new Error("Failed to fetch categories");

        const data = await response.json();

        if (Array.isArray(data)) setCategories(data);
        else if (Array.isArray(data.categories)) setCategories(data.categories);
        else if (Array.isArray(data.data)) setCategories(data.data);
        else throw new Error("Unexpected response format");
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (loading) {
    return (
      <section className="bg-[#f8f6f1] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-[1480px] animate-pulse">
          <div className="h-10 w-64 rounded-full bg-stone-200" />
          <div className="mt-4 h-16 w-full max-w-2xl rounded-2xl bg-stone-200" />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-[420px] rounded-[2rem] bg-stone-200"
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
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-xl text-red-500">
            <FaUtensils />
          </div>
          <h2 className="mt-5 text-2xl font-black text-stone-950">
            Categories unavailable
          </h2>
          <p className="mt-2 text-sm text-stone-500">{error}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden bg-[#f8f6f1] px-5 py-20 sm:px-8 lg:px-10">
      <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-orange-300/10 blur-3xl" />
      <div className="absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-amber-300/10 blur-3xl" />

      <div className="relative mx-auto max-w-[1480px]">
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-orange-600">
              Explore the menu
            </p>
            <h2 className="mt-2 max-w-3xl text-4xl font-black leading-tight text-stone-950 sm:text-5xl lg:text-6xl">
              Find your perfect flavor
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-stone-500 sm:text-right">
            Browse handcrafted categories and discover a dish for every mood,
            craving, and occasion.
          </p>
        </div>

        {categories.length === 0 ? (
          <div className="rounded-[2rem] border border-dashed border-stone-300 bg-white/70 py-16 text-center">
            <FaUtensils className="mx-auto text-5xl text-stone-300" />
            <p className="mt-5 text-lg font-bold text-stone-700">
              No categories found right now.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categories.map((category, index) => (
              <article
                key={category._id || category.id}
                className="group relative w-full overflow-hidden rounded-[2rem] border border-white/10 bg-stone-950 shadow-[0_18px_50px_rgba(41,37,36,0.10)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_28px_70px_rgba(41,37,36,0.18)]"
              >
                <div className="relative h-[430px] w-full overflow-hidden">
                  {category.image ? (
                    <img
                      src={category.image}
                      alt={category.name}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-stone-200 text-stone-400">
                      <FaUtensils size={52} />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/5" />

                  <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-white backdrop-blur">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7">
                    <h3 className="text-3xl font-black leading-tight text-white">
                      {category.name}
                    </h3>
                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-sm text-stone-200">
                        Discover delicious options
                      </p>
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-400 text-stone-950 transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:bg-white">
                        <FaArrowRight />
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Categories;
