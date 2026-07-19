import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaCheckCircle,
  FaLock,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaShieldAlt,
  FaUser,
  FaEnvelope,
  FaCreditCard,
  FaUtensils,
} from "react-icons/fa";
import ChapaPayment from "./ChapaPayment";

const API_URL = import.meta.env.VITE_API_URL;

const CheckoutPage = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showChapaPayment, setShowChapaPayment] = useState(false);
  const [currentOrder, setCurrentOrder] = useState(null);

  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    paymentMethod: "chapa",
  });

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

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = getUserIdFromToken(token);

    const fetchCart = async () => {
      try {
        const res = await fetch(`${API_URL}/cart/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error("Failed to fetch cart");

        const data = await res.json();
        setCartItems(data.data?.items || data.items || []);
      } catch (err) {
        console.error("Error fetching cart:", err);
      }
    };

    if (userId && token) fetchCart();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomerInfo({ ...customerInfo, [name]: value });
  };

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + (item.menuItem?.price || item.price || 0) * item.quantity,
    0,
  );

  const validateForm = () => {
    if (!customerInfo.name.trim()) return false;
    if (!customerInfo.email.trim() || !customerInfo.email.includes("@"))
      return false;
    if (!customerInfo.phone.trim()) return false;
    if (!customerInfo.address.trim()) return false;
    if (!cartItems.length) return false;
    return true;
  };

  const placeCashOrder = async () => {
    const token = localStorage.getItem("token");
    const userId = getUserIdFromToken(token);
    const restaurantId =
      cartItems[0]?.menuItem?.restaurant?._id ||
      cartItems[0]?.menuItem?.restaurant;

    const items = cartItems.map((item) => ({
      menuItem: item.menuItem?._id || item._id,
      quantity: item.quantity,
    }));

    const orderData = {
      user: userId,
      restaurant: restaurantId,
      items,
      totalPrice,
      paymentMethod: "cash",
      deliveryAddress: customerInfo.address,
      customerName: customerInfo.name,
      customerPhone: customerInfo.phone,
    };

    try {
      const res = await fetch(`${API_URL}/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(orderData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to place order");

      await clearCart();
      navigate("/order-confirmation", { state: { order: data.data } });
    } catch (err) {
      console.error("Error placing order:", err);
      alert("Error placing order. Try again.");
    }
  };

  const prepareChapaOrder = () => {
    const token = localStorage.getItem("token");
    const userId = getUserIdFromToken(token);
    const restaurantId = cartItems[0]?.menuItem?.restaurant?._id;

    const items = cartItems.map((item) => ({
      menuItem: item.menuItem?._id || item._id,
      quantity: item.quantity,
    }));

    const orderData = {
      userId,
      restaurantId,
      items,
      totalPrice,
      deliveryAddress: customerInfo.address,
      email: customerInfo.email.trim(),
      phone: customerInfo.phone.trim(),
      name: customerInfo.name.trim(),
    };

    setCurrentOrder(orderData);
    setShowChapaPayment(true);
  };

  const clearCart = async () => {
    try {
      const token = localStorage.getItem("token");
      const userId = getUserIdFromToken(token);
      await fetch(`${API_URL}/cart/clear/${userId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      setCartItems([]);
    } catch (err) {
      console.error("Error clearing cart:", err);
    }
  };

  const handlePlaceOrder = async () => {
    if (!validateForm()) {
      alert(
        "Please complete all delivery details and ensure your cart is not empty.",
      );
      return;
    }

    setLoading(true);
    try {
      if (customerInfo.paymentMethod === "chapa") {
        prepareChapaOrder();
      } else {
        await placeCashOrder();
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChapaSuccess = (paymentData) => {
    clearCart();
    navigate("/order-confirmation", {
      state: { order: currentOrder, payment: paymentData },
    });
  };

  const handleChapaCancel = () => {
    setShowChapaPayment(false);
    setCurrentOrder(null);
  };

  if (showChapaPayment && currentOrder) {
    return (
      <ChapaPayment
        order={currentOrder}
        customerInfo={customerInfo}
        onSuccess={handleChapaSuccess}
        onCancel={handleChapaCancel}
      />
    );
  }

  const inputClass =
    "h-12 w-full rounded-xl border border-stone-200 bg-stone-50 pl-11 pr-4 text-sm text-stone-950 outline-none transition placeholder:text-stone-400 focus:border-amber-400 focus:bg-white focus:ring-4 focus:ring-amber-100";

  return (
    <main className="min-h-screen bg-[#f8f6f1] pb-16 pt-24">
      <section className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => navigate("/cart")}
          className="mb-6 inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-stone-500 transition hover:bg-white hover:text-stone-950"
        >
          <FaArrowLeft /> Back to cart
        </button>

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-600">
              Secure checkout
            </p>
            <h1 className="mt-1 text-4xl font-black text-stone-950">
              Checkout
            </h1>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-700">
            <FaLock /> Secure payment
          </div>
        </div>

        <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="space-y-6">
            <section className="rounded-[1.75rem] border border-stone-100 bg-white p-5 shadow-[0_12px_35px_rgba(41,37,36,0.06)] sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-400 text-sm font-black text-stone-950">
                  1
                </div>
                <div>
                  <h2 className="text-xl font-black text-stone-950">
                    Delivery information
                  </h2>
                  <p className="text-sm text-stone-500">
                    Where should we bring your order?
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="sm:col-span-1">
                  <span className="mb-2 block text-sm font-bold text-stone-800">
                    Full name
                  </span>
                  <span className="relative block">
                    <FaUser className="absolute left-4 top-1/2 z-10 -translate-y-1/2 text-sm text-stone-400" />
                    <input
                      type="text"
                      name="name"
                      value={customerInfo.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      required
                      className={inputClass}
                    />
                  </span>
                </label>

                <label className="sm:col-span-1">
                  <span className="mb-2 block text-sm font-bold text-stone-800">
                    Email address
                  </span>
                  <span className="relative block">
                    <FaEnvelope className="absolute left-4 top-1/2 z-10 -translate-y-1/2 text-sm text-stone-400" />
                    <input
                      type="email"
                      name="email"
                      value={customerInfo.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      required
                      className={inputClass}
                    />
                  </span>
                </label>

                <label className="sm:col-span-2">
                  <span className="mb-2 block text-sm font-bold text-stone-800">
                    Phone number
                  </span>
                  <span className="relative block">
                    <FaPhoneAlt className="absolute left-4 top-1/2 z-10 -translate-y-1/2 text-sm text-stone-400" />
                    <input
                      type="tel"
                      name="phone"
                      value={customerInfo.phone}
                      onChange={handleChange}
                      placeholder="+251 9XX XXX XXX"
                      required
                      className={inputClass}
                    />
                  </span>
                </label>

                <label className="sm:col-span-2">
                  <span className="mb-2 block text-sm font-bold text-stone-800">
                    Delivery address
                  </span>
                  <span className="relative block">
                    <FaMapMarkerAlt className="absolute left-4 top-4 z-10 text-sm text-stone-400" />
                    <textarea
                      name="address"
                      value={customerInfo.address}
                      onChange={handleChange}
                      placeholder="House number, street, area and nearby landmark"
                      rows="3"
                      required
                      className="w-full resize-none rounded-xl border border-stone-200 bg-stone-50 py-3 pl-11 pr-4 text-sm text-stone-950 outline-none transition placeholder:text-stone-400 focus:border-amber-400 focus:bg-white focus:ring-4 focus:ring-amber-100"
                    />
                  </span>
                </label>
              </div>
            </section>

            <section className="rounded-[1.75rem] border border-stone-100 bg-white p-5 shadow-[0_12px_35px_rgba(41,37,36,0.06)] sm:p-7">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-400 text-sm font-black text-stone-950">
                  2
                </div>
                <div>
                  <h2 className="text-xl font-black text-stone-950">
                    Payment method
                  </h2>
                  <p className="text-sm text-stone-500">
                    Choose how you want to pay
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-2xl border-2 border-amber-400 bg-amber-50 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-lg text-emerald-600 shadow-sm">
                    <FaCreditCard />
                  </div>
                  <div>
                    <p className="font-black text-stone-950">Chapa payment</p>
                    <p className="mt-0.5 text-xs text-stone-500">
                      Secure online card payment
                    </p>
                  </div>
                </div>
                <FaCheckCircle className="text-xl text-amber-500" />
              </div>

              <div className="mt-4 flex items-start gap-3 rounded-xl bg-stone-50 px-4 py-3 text-xs leading-5 text-stone-500">
                <FaShieldAlt className="mt-0.5 flex-none text-emerald-600" />
                Your payment is processed securely through Chapa. Test mode is
                active for this project.
              </div>
            </section>
          </div>

          <aside className="rounded-[1.75rem] bg-stone-950 p-6 text-white shadow-[0_20px_55px_rgba(41,37,36,0.18)] lg:sticky lg:top-24">
            <h2 className="text-xl font-black">Order summary</h2>

            <div className="mt-5 max-h-72 space-y-3 overflow-y-auto border-b border-white/10 pb-5">
              {cartItems.length ? (
                cartItems.map((item) => {
                  const menuItem = item.menuItem || item;
                  return (
                    <div key={item._id} className="flex items-center gap-3">
                      <div className="h-12 w-12 flex-none overflow-hidden rounded-xl bg-white/10">
                        {menuItem.image ? (
                          <img
                            src={menuItem.image}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-stone-500">
                            <FaUtensils />
                          </div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold">
                          {menuItem.name || item.name}
                        </p>
                        <p className="mt-0.5 text-xs text-stone-400">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <p className="text-sm font-bold text-amber-400">
                        ETB{" "}
                        {(
                          (menuItem.price || item.price || 0) * item.quantity
                        ).toFixed(2)}
                      </p>
                    </div>
                  );
                })
              ) : (
                <p className="py-4 text-center text-sm text-stone-400">
                  Your cart is empty.
                </p>
              )}
            </div>

            <div className="py-5">
              <div className="flex items-end justify-between">
                <span className="font-bold text-stone-300">Total</span>
                <span className="text-3xl font-black text-amber-400">
                  ETB {totalPrice.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handlePlaceOrder}
              disabled={loading || !cartItems.length}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-amber-400 text-sm font-black text-stone-950 transition hover:-translate-y-0.5 hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
            >
              {loading ? (
                <>
                  <span className="h-5 w-5 animate-spin rounded-full border-2 border-stone-900/30 border-t-stone-900" />{" "}
                  Processing
                </>
              ) : (
                <>
                  <FaLock /> Continue to payment
                </>
              )}
            </button>
          </aside>
        </div>
      </section>
    </main>
  );
};

export default CheckoutPage;
