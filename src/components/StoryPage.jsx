import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaArrowRight,
  FaMapMarkerAlt,
  FaQuoteLeft,
  FaUtensils,
} from "react-icons/fa";
import EthiopianImage from "../assets/Ethiopian.jpg";
import ChickenImage from "../assets/Chicken.jpg";

const StoryPage = () => {
  const navigate = useNavigate();

  const milestones = [
    {
      year: "2018",
      title: "The beginning",
      text: "Two local restaurants joined a simple idea: great Ethiopian food should be easy to discover and deliver.",
      accent: "bg-amber-400",
    },
    {
      year: "2019",
      title: "Our community grew",
      text: "The platform reached its first 1,000 customers and expanded throughout the downtown area.",
      accent: "bg-emerald-500",
    },
    {
      year: "2020",
      title: "Support through change",
      text: "Contactless delivery was introduced to help local restaurants and families stay connected.",
      accent: "bg-orange-500",
    },
    {
      year: "2023",
      title: "10,000 happy moments",
      text: "Foodosta became a trusted place for reliable delivery, local flavors, and joyful meals.",
      accent: "bg-sky-500",
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#f8f6f1] pb-16 pt-20">
      <section className="relative mx-auto max-w-[1480px] px-5 pt-8 sm:px-8 lg:px-10">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-stone-500 transition hover:bg-white hover:text-stone-950"
        >
          <FaArrowLeft /> Back
        </button>

        <div className="relative min-h-[520px] overflow-hidden rounded-[2.25rem] bg-stone-950 shadow-[0_24px_70px_rgba(41,37,36,0.16)]">
          {EthiopianImage && (
            <img
              src={EthiopianImage}
              alt="Traditional Ethiopian dining"
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

          <div className="relative flex min-h-[520px] items-end px-6 py-10 sm:px-10 sm:py-14 lg:px-14">
            <div class="max-w-3xl text-white">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] backdrop-blur">
                <FaUtensils className="text-amber-400" /> Our story
              </div>
              <h1 className="text-5xl font-black leading-[0.95] sm:text-6xl lg:text-7xl">
                One late night.
                <br />
                <span className="text-amber-400">A big idea.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-stone-200 sm:text-lg">
                We started with a simple belief: local restaurants deserve to be
                discovered, and every meal should feel special.
              </p>
            </div>
          </div>

          <div className="absolute right-5 top-5 rounded-2xl border border-white/15 bg-black/25 px-4 py-3 text-right backdrop-blur sm:right-8 sm:top-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-400">
              Since
            </p>
            <p className="mt-1 text-3xl font-black text-white">2018</p>
          </div>
        </div>

        <section className="grid gap-6 py-14 lg:grid-cols-[1fr_0.75fr] lg:items-stretch">
          <div className="rounded-[2rem] border border-stone-100 bg-white p-7 shadow-[0_16px_45px_rgba(41,37,36,0.06)] sm:p-10">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-amber-400 text-stone-950">
              <FaQuoteLeft />
            </div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-orange-600">
              How it all began
            </p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-stone-950 sm:text-4xl">
              A craving led to a better connection.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-8 text-stone-600">
              <p>
                In 2018, our founder Senayit was working late and craving
                authentic Ethiopian food. After waiting over an hour for a
                delivery that never arrived, she saw an opportunity to create
                something better.
              </p>
              <p>
                She imagined a reliable platform that could connect food lovers
                with remarkable local restaurants while giving every
                neighborhood more access to fresh, memorable meals.
              </p>
            </div>
          </div>

          <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] bg-stone-950">
            {ChickenImage && (
              <img
                src={ChickenImage}
                alt="Freshly prepared food"
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 p-7 sm:p-9">
              <FaMapMarkerAlt className="mb-4 text-2xl text-amber-400" />
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
                Started locally
              </p>
              <p className="mt-2 text-2xl font-black text-white">
                With 2 neighborhood restaurants
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-[2.25rem] bg-stone-950 px-6 py-10 text-white sm:px-10 sm:py-12">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-amber-400">
                Our journey
              </p>
              <h2 className="mt-2 text-3xl font-black sm:text-4xl">
                Built one meal at a time
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-stone-400 sm:text-right">
              Every milestone represents more local choices, stronger
              relationships, and happier customers.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {milestones.map((milestone) => (
              <article
                key={milestone.year}
                className="group rounded-[1.5rem] border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-1 hover:bg-white/10"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`h-3 w-12 rounded-full ${milestone.accent}`}
                  />
                  <span className="text-sm font-black text-stone-500">
                    {milestone.year}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-black">{milestone.title}</h3>
                <p className="mt-3 text-sm leading-6 text-stone-400">
                  {milestone.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-14 grid gap-5 sm:grid-cols-3">
          <div className="rounded-[1.5rem] border border-stone-100 bg-white p-6 text-center shadow-sm">
            <p className="text-4xl font-black text-stone-950">5+</p>
            <p className="mt-2 text-sm font-bold text-stone-500">
              Partner restaurants
            </p>
          </div>
          <div className="rounded-[1.5rem] border border-stone-100 bg-white p-6 text-center shadow-sm">
            <p className="text-4xl font-black text-stone-950">10K+</p>
            <p className="mt-2 text-sm font-bold text-stone-500">
              Happy customers
            </p>
          </div>
          <div className="rounded-[1.5rem] border border-stone-100 bg-white p-6 text-center shadow-sm">
            <p className="text-4xl font-black text-stone-950">25m</p>
            <p className="mt-2 text-sm font-bold text-stone-500">
              Average delivery
            </p>
          </div>
        </section>

        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => navigate("/restaurant")}
            className="group inline-flex h-14 items-center gap-3 rounded-full bg-amber-400 px-7 text-sm font-black text-stone-950 shadow-[0_12px_35px_rgba(251,191,36,0.20)] transition hover:-translate-y-0.5 hover:bg-amber-300"
          >
            Explore restaurants{" "}
            <FaArrowRight className="transition group-hover:translate-x-1" />
          </button>
        </div>
      </section>
    </main>
  );
};

export default StoryPage;
