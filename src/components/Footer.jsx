import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaShieldAlt,
  FaTwitter,
  FaUtensils,
} from "react-icons/fa";
import ChapaLogo from "../assets/chapa-log.png";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const API_URL = import.meta.env.VITE_API_URL;

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/subscribers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        setSubscribed(true);
        setMessage("You’re on the list! Check your inbox.");
        setEmail("");
      } else {
        setMessage(data.message || "Something went wrong. Please try again.");
      }

      window.setTimeout(() => {
        setMessage("");
        setSubscribed(false);
      }, 5000);
    } catch (error) {
      setMessage("Network error. Please try again later.");
      window.setTimeout(() => setMessage(""), 5000);
    }
  };

  const socialLinks = [
    { label: "Facebook", icon: FaFacebookF, href: "https://facebook.com" },
    { label: "Instagram", icon: FaInstagram, href: "https://instagram.com" },
    { label: "LinkedIn", icon: FaLinkedinIn, href: "https://linkedin.com" },
    { label: "Twitter", icon: FaTwitter, href: "https://twitter.com" },
  ];

  return (
    <footer className="overflow-hidden bg-[#11110f] text-white">
      <section className="border-b border-white/10">
        <div className="mx-auto grid w-full max-w-[1480px] gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[1.3fr_0.7fr_0.9fr_1.1fr] lg:px-10">
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-400 text-lg text-stone-950">
                <FaUtensils />
              </span>
              <span className="text-3xl font-black tracking-tight">
                Foodosta
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-stone-400">
              Fresh flavors, local favorites, and memorable meals delivered with
              care across your city.
            </p>

            <div className="mt-6 flex items-center gap-2">
              {socialLinks.map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm text-stone-300 transition hover:-translate-y-1 hover:border-amber-400 hover:bg-amber-400 hover:text-stone-950"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.18em] text-amber-400">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link
                  to="/restaurant"
                  className="text-stone-300 transition hover:text-amber-400"
                >
                  Restaurants
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className="text-stone-300 transition hover:text-amber-400"
                >
                  My cart
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-stone-300 transition hover:text-amber-400"
                >
                  About us
                </Link>
              </li>
              <li>
                <Link
                  to="/profile"
                  className="text-stone-300 transition hover:text-amber-400"
                >
                  My account
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.18em] text-amber-400">
              Contact
            </h3>
            <div className="mt-5 space-y-4 text-sm">
              <div className="flex items-start gap-3 text-stone-300">
                <FaMapMarkerAlt className="mt-1 flex-none text-amber-400" />
                <p>Bahirdar, Giorgis Street</p>
              </div>
              <a
                href="tel:+251962710015"
                className="flex items-center gap-3 text-stone-300 transition hover:text-amber-400"
              >
                <FaPhoneAlt className="flex-none text-amber-400" />
                +251 962 710 015
              </a>
              <a
                href="mailto:support@asru@gmail.com"
                className="flex items-start gap-3 break-all text-stone-300 transition hover:text-amber-400"
              >
                <FaEnvelope className="mt-1 flex-none text-amber-400" />
                support@asru@gmail.com
              </a>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-stone-400">
                Support hours
              </p>
              <p className="mt-2 text-sm font-bold text-white">
                Every day · 8 AM–12 AM
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.18em] text-amber-400">
              Stay updated
            </h3>
            <p className="mt-5 max-w-sm text-sm leading-6 text-stone-400">
              Get new restaurant picks, special offers, and weekly menu updates.
            </p>

            <form onSubmit={handleSubscribe} className="mt-5">
              <div className="flex overflow-hidden rounded-full border border-white/10 bg-white/5 p-1.5 focus-within:border-amber-400/70">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Email address"
                  className="min-w-0 flex-1 bg-transparent px-4 text-sm text-white outline-none placeholder:text-stone-500"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-amber-400 text-stone-950 transition hover:bg-amber-300"
                >
                  <FaArrowRight />
                </button>
              </div>
              {message && (
                <p
                  className={`mt-3 text-sm ${subscribed ? "text-emerald-400" : "text-stone-300"}`}
                >
                  {message}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      <div className="mx-auto flex w-full max-w-[1480px] flex-col gap-5 px-5 py-7 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <p className="text-xs text-stone-500">
          © {new Date().getFullYear()} Foodosta Restaurant. All rights reserved.
        </p>

        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
          <Link
            to="/privacy-policy"
            className="text-stone-400 transition hover:text-amber-400"
          >
            Privacy
          </Link>
          <Link
            to="/terms-of-service"
            className="text-stone-400 transition hover:text-amber-400"
          >
            Terms
          </Link>
          <Link
            to="/refund-policy"
            className="text-stone-400 transition hover:text-amber-400"
          >
            Refunds
          </Link>
          <Link
            to="/accessibility"
            className="text-stone-400 transition hover:text-amber-400"
          >
            Accessibility
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-white/10 bg-white px-2 py-1">
            <img
              src={ChapaLogo}
              alt="Chapa"
              className="h-7 w-auto object-contain"
            />
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-[10px] font-bold text-emerald-400">
            <FaShieldAlt /> Secure payments
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
