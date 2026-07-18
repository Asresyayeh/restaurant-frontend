import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaMinus,
  FaPlus,
  FaShoppingBag,
  FaTrash,
  FaUtensils,
} from "react-icons/fa";

const API_URL = import.meta.env.VITE_API_URL;

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const getUserIdFromToken = (token) => {
    try {
      if (!token) return null;
      const payload = token.split(".")[1];
      const decodedPayload = JSON.parse(atob(payload));
      return decodedPayload.id || decodedPayload.userId || decodedPayload._id;
    } catch (error) {
      console.error("Error decoding token:", error);
      return null;
    }
  };

  const userId = getUserIdFromToken(token);

  const fetchCart = async () => {
    if (!token || !userId) {
      setError(
        !token
          ? "Please log in to view your cart"
          : "Unable to identify user. Please log in again.",
      );
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`${API_URL}/cart/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error(`Failed to fetch cart: ${res.status}`);

      const result = await res.json();
      if (!result.success)
        throw new Error(result.message || "Failed to fetch cart");

      setCartItems(result.data?.items || []);
      setError("");
    } catch (err) {
      console.error("Error fetching cart:", err);
      setError(err.message || "Failed to load cart");
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [userId, token]);

  const removeItem = async (menuItemId) => {
    if (!menuItemId) return;
    setUpdatingId(menuItemId);

    try {
      const res = await fetch(`${API_URL}/cart/remove/${menuItemId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("Failed to remove item");
      await fetchCart();
    } catch (err) {
      console.error("Error removing item:", err);
      setError("Failed to remove item");
    } finally {
      setUpdatingId(null);
    }
  };

  const changeQuantity = async (menuItemId, increase) => {
    if (!menuItemId) return;
    setUpdatingId(menuItemId);

    try {
      const res = await fetch(`${API_URL}/cart/quantity/${menuItemId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ increase }),
      });

      if (!res.ok) throw new Error("Failed to update quantity");
      await fetchCart();
    } catch (err) {
      console.error("Error updating quantity:", err);
      setError("Failed to update quantity");
    } finally {
      setUpdatingId(null);
    }
  };

  const totalPrice = cartItems.reduce((total, item) => {
    const price = item.menuItem?.price || item.price || 0;
    return total + price * (item.quantity || 0);
  }, 0);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f8f6f1] px-5 pt-20">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-stone-200 border-t-amber-500" />
          <p className="mt-4 font-semibold text-stone-500">
            Loading your cart...
          </p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f8f6f1] px-5 pt-20">
        <div className="w-full max-w-md rounded-[2rem] border border-red-100 bg-white p-8 text-center shadow-[0_20px_60px_rgba(41,37,36,0.10)]">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-xl text-red-500">
            <FaShoppingBag />
          </div>
          <h1 className="mt-5 text-2xl font-black text-stone-950">
            Couldn’t open your cart
          </h1>
          <p className="mt-2 text-sm text-stone-500">{error}</p>
          <button
            onClick={() =>
              !userId || !token ? navigate("/login") : fetchCart()
            }
            className="mt-6 h-12 w-full rounded-xl bg-stone-950 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            {!userId || !token ? "Go to login" : "Try again"}
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8f6f1] pb-16 pt-24">
      <section className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-stone-500 transition hover:bg-white hover:text-stone-950"
        >
          <FaArrowLeft /> Continue shopping
        </button>

        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-600">
            Your order
          </p>
          <h1 className="mt-1 text-4xl font-black text-stone-950">
            Shopping cart
          </h1>
        </div>

        {cartItems.length === 0 ? (
          <div className="rounded-[2rem] border border-dashed border-stone-300 bg-white px-5 py-16 text-center shadow-sm">
            <FaUtensils className="mx-auto text-5xl text-stone-300" />
            <h2 className="mt-5 text-2xl font-black text-stone-950">
              Your cart is empty
            </h2>
            <p className="mt-2 text-sm text-stone-500">
              Explore the menu and find something delicious.
            </p>
            <button
              onClick={() => navigate("/restaurant")}
              className="mt-6 h-12 rounded-full bg-amber-400 px-7 text-sm font-bold text-stone-950 transition hover:bg-amber-300"
            >
              Browse restaurants
            </button>
          </div>
        ) : (
          <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div className="space-y-4">
              {cartItems.map((item) => {
                const menuItem = item.menuItem || item;
                const itemId = menuItem._id;
                const isUpdating = updatingId === itemId;

                return (
                  <article
                    key={item._id || itemId}
                    className="flex flex-col gap-4 rounded-[1.5rem] border border-stone-100 bg-white p-4 shadow-[0_12px_35px_rgba(41,37,36,0.06)] sm:flex-row sm:items-center"
                  >
                    <div className="h-32 w-full overflow-hidden rounded-2xl bg-stone-100 sm:h-24 sm:w-24 sm:flex-none">
                      {menuItem.image ? (
                        <img
                          src={menuItem.image}
                          alt={menuItem.name || "Menu item"}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-stone-300">
                          <FaUtensils size={28} />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h2 className="truncate text-lg font-extrabold text-stone-950">
                        {menuItem.name || "Menu item"}
                      </h2>
                      <p className="mt-1 text-sm font-bold text-orange-600">
                        ${Number(menuItem.price || item.price || 0).toFixed(2)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-5 sm:justify-end">
                      <div className="flex h-11 items-center rounded-full border border-stone-200 bg-stone-50 p-1">
                        <button
                          type="button"
                          onClick={() => changeQuantity(itemId, false)}
                          disabled={item.quantity <= 1 || isUpdating}
                          className="flex h-9 w-9 items-center justify-center rounded-full text-stone-600 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-30"
                          aria-label="Decrease quantity"
                        >
                          <FaMinus className="text-xs" />
                        </button>
                        <span className="w-9 text-center text-sm font-black text-stone-950">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => changeQuantity(itemId, true)}
                          disabled={isUpdating}
                          className="flex h-9 w-9 items-center justify-center rounded-full text-stone-600 transition hover:bg-white disabled:opacity-50"
                          aria-label="Increase quantity"
                        >
                          <FaPlus className="text-xs" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(itemId)}
                        disabled={isUpdating}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 text-red-500 transition hover:bg-red-500 hover:text-white disabled:opacity-50"
                        aria-label="Remove item"
                      >
                        <FaTrash className="text-sm" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            <aside className="sticky top-24 rounded-[1.75rem] bg-stone-950 p-6 text-white shadow-[0_20px_55px_rgba(41,37,36,0.18)]">
              <h2 className="text-xl font-black">Order summary</h2>
              <div className="mt-5 space-y-3 border-b border-white/10 pb-5 text-sm">
                <div className="flex justify-between text-stone-300">
                  <span>Subtotal</span>
                  <span className="font-bold text-white">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-stone-300">
                  <span>Delivery</span>
                  <span className="font-bold text-emerald-400">
                    Calculated next
                  </span>
                </div>
              </div>
              <div className="flex items-end justify-between py-5">
                <span className="font-bold text-stone-300">Total</span>
                <span className="text-3xl font-black text-amber-400">
                  ${totalPrice.toFixed(2)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => navigate("/checkout")}
                className="h-12 w-full rounded-xl bg-amber-400 text-sm font-black text-stone-950 transition hover:-translate-y-0.5 hover:bg-amber-300"
              >
                Proceed to checkout
              </button>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
};

export default CartPage;
