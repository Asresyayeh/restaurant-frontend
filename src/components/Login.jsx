import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import {
  FaArrowLeft,
  FaEnvelope,
  FaEye,
  FaEyeSlash,
  FaLock,
  FaUtensils,
} from "react-icons/fa";
import PizzaImage from "../assets/Pizza.jpg";

const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed");
        return;
      }

      localStorage.setItem("token", data.token);
      const user = jwtDecode(data.token);

      if (user.role === "admin") {
        navigate("/admin-management");
      } else if (user.role === "restaurant_admin") {
        navigate("/restaurant-admin");
      } else {
        const redirectPath =
          sessionStorage.getItem("redirectAfterLogin") || "/";
        navigate(redirectPath);
        sessionStorage.removeItem("redirectAfterLogin");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f7f4ed] px-4 py-24 sm:px-6">
      <div className="absolute left-[-8rem] top-[-8rem] h-80 w-80 rounded-full bg-amber-300/20 blur-3xl" />
      <div className="absolute bottom-[-10rem] right-[-8rem] h-96 w-96 rounded-full bg-orange-300/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-5xl overflow-hidden rounded-[2rem] border border-stone-200/70 bg-white shadow-[0_24px_70px_rgba(41,37,36,0.14)] lg:grid-cols-[0.95fr_1.05fr]">
        <section className="relative hidden min-h-[590px] overflow-hidden lg:block">
          <img
            src={PizzaImage}
            alt="Fresh food"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/5" />

          <div className="absolute left-8 top-8 flex h-12 w-12 items-center justify-center rounded-full bg-amber-400 text-stone-950 shadow-xl">
            <FaUtensils />
          </div>

          <div className="absolute bottom-0 left-0 p-9 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
              Welcome back
            </p>
            <h2 className="mt-3 max-w-sm text-4xl font-black leading-tight">
              Your favorite meal is closer than ever.
            </h2>
          </div>
        </section>

        <section className="flex min-h-[590px] flex-col justify-center px-6 py-10 sm:px-10 lg:px-12">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mb-8 flex w-fit items-center gap-2 text-sm font-semibold text-stone-500 transition hover:text-stone-950"
          >
            <FaArrowLeft /> Back
          </button>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-600">
              Member access
            </p>
            <h1 className="mt-2 text-4xl font-black text-stone-950">
              Welcome back
            </h1>
            <p className="mt-2 text-sm text-stone-500">
              Sign in to continue to your account.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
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
                  className="h-12 w-full rounded-xl border border-stone-200 bg-stone-50 pl-11 pr-4 text-sm text-stone-950 outline-none transition placeholder:text-stone-400 focus:border-amber-400 focus:bg-white focus:ring-4 focus:ring-amber-100"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-sm font-bold text-stone-800"
                >
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs font-bold text-orange-600 transition hover:text-orange-700"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-stone-400" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  autoComplete="current-password"
                  className="h-12 w-full rounded-xl border border-stone-200 bg-stone-50 pl-11 pr-12 text-sm text-stone-950 outline-none transition placeholder:text-stone-400 focus:border-amber-400 focus:bg-white focus:ring-4 focus:ring-amber-100"
                  placeholder="Enter your password"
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
                "Sign in"
              )}
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-stone-500">
            New to Foodosta?{" "}
            <Link
              to="/register"
              className="font-bold text-stone-950 hover:text-orange-600"
            >
              Create an account
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
};

export default LoginPage;
