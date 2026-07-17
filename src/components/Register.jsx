import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaEnvelope,
  FaEye,
  FaEyeSlash,
  FaLock,
  FaUser,
  FaUtensils,
} from "react-icons/fa";
import PizzaImage from "../assets/Pizza.jpg";

const API_URL = import.meta.env.VITE_API_URL;

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Registration failed");
        return;
      }

      localStorage.setItem("token", data.token);
      const redirectPath =
        sessionStorage.getItem("redirectAfterRegister") || "/restaurant";
      sessionStorage.removeItem("redirectAfterRegister");
      navigate(redirectPath);
    } catch (error) {
      console.error(error);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f7f4ed] px-4 py-24 sm:px-6">
      <div className="absolute right-[-8rem] top-[-8rem] h-80 w-80 rounded-full bg-amber-300/20 blur-3xl" />
      <div className="absolute bottom-[-10rem] left-[-8rem] h-96 w-96 rounded-full bg-orange-300/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-5xl overflow-hidden rounded-[2rem] border border-stone-200/70 bg-white shadow-[0_24px_70px_rgba(41,37,36,0.14)] lg:grid-cols-[1.05fr_0.95fr]">
        <section className="flex min-h-[610px] flex-col justify-center px-6 py-10 sm:px-10 lg:px-12">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mb-7 flex w-fit items-center gap-2 text-sm font-semibold text-stone-500 transition hover:text-stone-950"
          >
            <FaArrowLeft /> Back
          </button>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-600">
              Join Foodosta
            </p>
            <h1 className="mt-2 text-4xl font-black text-stone-950">
              Create your account
            </h1>
            <p className="mt-2 text-sm text-stone-500">
              Save favorites, order quickly, and enjoy every meal.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-bold text-stone-800"
              >
                Full name
              </label>
              <div className="relative">
                <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-stone-400" />
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                  placeholder="John Doe"
                  className="h-12 w-full rounded-xl border border-stone-200 bg-stone-50 pl-11 pr-4 text-sm text-stone-950 outline-none transition placeholder:text-stone-400 focus:border-amber-400 focus:bg-white focus:ring-4 focus:ring-amber-100"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-bold text-stone-800"
              >
                Email address
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-stone-400" />
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="h-12 w-full rounded-xl border border-stone-200 bg-stone-50 pl-11 pr-4 text-sm text-stone-950 outline-none transition placeholder:text-stone-400 focus:border-amber-400 focus:bg-white focus:ring-4 focus:ring-amber-100"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-bold text-stone-800"
              >
                Password
              </label>
              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-stone-400" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={6}
                  autoComplete="new-password"
                  placeholder="Create a password"
                  className="h-12 w-full rounded-xl border border-stone-200 bg-stone-50 pl-11 pr-12 text-sm text-stone-950 outline-none transition placeholder:text-stone-400 focus:border-amber-400 focus:bg-white focus:ring-4 focus:ring-amber-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 transition hover:text-stone-700"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex h-12 w-full items-center justify-center rounded-xl bg-stone-950 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              ) : (
                "Create account"
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-stone-500">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-bold text-stone-950 hover:text-orange-600"
            >
              Sign in
            </Link>
          </p>
        </section>

        <section className="relative hidden min-h-[610px] overflow-hidden lg:block">
          <img
            src={PizzaImage}
            alt="Fresh pizza"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/5" />

          <div className="absolute left-8 top-8 flex h-12 w-12 items-center justify-center rounded-full bg-amber-400 text-stone-950 shadow-xl">
            <FaUtensils />
          </div>

          <div className="absolute bottom-0 left-0 p-9 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
              Made for food lovers
            </p>
            <h2 className="mt-3 max-w-sm text-4xl font-black leading-tight">
              Discover something delicious today.
            </h2>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Register;
