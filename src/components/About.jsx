import React from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaBolt,
  FaHeart,
  FaShieldAlt,
  FaUtensils,
} from "react-icons/fa";
import EthiopianImage from "../assets/Ethiopian.jpg";

const AboutSection = () => {
  const values = [
    {
      icon: FaBolt,
      title: "Our mission",
      text: "Deliver fresh, flavorful meals quickly while making every order feel simple and joyful.",
      accent: "bg-amber-400",
    },
    {
      icon: FaShieldAlt,
      title: "Our vision",
      text: "Create a future where great food is easy to discover, order, and enjoy anywhere.",
      accent: "bg-emerald-500",
    },
    {
      icon: FaHeart,
      title: "Our values",
      text: "Quality, care, and community-first service guide every bite we deliver.",
      accent: "bg-orange-500",
    },
  ];

  const impact = [
    { value: "5+", label: "Partner restaurants", detail: "Growing each week" },
    { value: "1.5K+", label: "Curated dishes", detail: "Fresh every day" },
    { value: "10K+", label: "Happy customers", detail: "98% satisfaction" },
    { value: "25m", label: "Avg. delivery", detail: "Fast and reliable" },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f8f6f1] pb-16 pt-20">
      <div className="absolute -left-32 top-40 h-80 w-80 rounded-full bg-orange-300/10 blur-3xl" />
      <div className="absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-amber-300/10 blur-3xl" />

      <section className="relative mx-auto max-w-[1480px] px-5 pt-8 sm:px-8 lg:px-10">
        <div className="relative min-h-[520px] overflow-hidden rounded-[2.25rem] bg-stone-950 shadow-[0_24px_70px_rgba(41,37,36,0.16)]">
          {EthiopianImage && (
            <img
              src={EthiopianImage}
              alt="Foodosta Ethiopian cuisine"
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

          <div className="relative flex min-h-[520px] items-end px-6 py-10 sm:px-10 sm:py-14 lg:px-14">
            <div className="max-w-3xl text-white">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] backdrop-blur">
                <FaUtensils className="text-amber-400" /> About Foodosta
              </div>
              <h1 className="text-5xl font-black leading-[0.95] sm:text-6xl lg:text-7xl">
                Bringing flavor
                <br />
                <span className="text-amber-400">to your doorstep.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-stone-200 sm:text-lg">
                We connect food lovers with the best local restaurants, turning
                every order into a fresh and memorable moment.
              </p>
            </div>
          </div>

          <div className="absolute right-5 top-5 rounded-2xl border border-white/15 bg-black/25 px-4 py-3 text-right backdrop-blur sm:right-8 sm:top-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-400">
              Our promise
            </p>
            <p className="mt-1 text-xl font-black text-white">
              Fresh · Fast · Local
            </p>
          </div>
        </div>

        <section className="py-14">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-orange-600">
                What drives us
              </p>
              <h2 className="mt-2 text-3xl font-black text-stone-950 sm:text-4xl">
                Purpose in every order
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-stone-500 sm:text-right">
              From comfort food to chef favorites, we make local dining simple,
              dependable, and joyful.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <article
                  key={value.title}
                  className="group rounded-[1.75rem] border border-stone-100 bg-white p-7 shadow-[0_16px_45px_rgba(41,37,36,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_55px_rgba(41,37,36,0.12)]"
                >
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl text-xl text-stone-950 ${value.accent}`}
                  >
                    <Icon />
                  </div>
                  <h3 className="mt-6 text-2xl font-black capitalize text-stone-950">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-stone-600">
                    {value.text}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="rounded-[2.25rem] bg-stone-950 px-6 py-10 text-white sm:px-10 sm:py-12">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-amber-400">
                Our impact
              </p>
              <h2 className="mt-2 text-3xl font-black sm:text-4xl">
                One meal at a time
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-stone-400 sm:text-right">
              Growing through local partnerships and every memorable delivery we
              complete.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {impact.map((item) => (
              <article
                key={item.label}
                className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-1 hover:bg-white/10"
              >
                <p className="text-4xl font-black text-amber-400">
                  {item.value}
                </p>
                <h3 className="mt-5 text-lg font-black">{item.label}</h3>
                <p className="mt-2 text-sm text-stone-400">{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-12 text-center">
          <Link
            to="/story"
            className="group inline-flex h-14 items-center gap-3 rounded-full bg-amber-400 px-7 text-sm font-black text-stone-950 shadow-[0_12px_35px_rgba(251,191,36,0.20)] transition hover:-translate-y-0.5 hover:bg-amber-300"
          >
            Discover our story
            <FaArrowRight className="transition group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default AboutSection;
