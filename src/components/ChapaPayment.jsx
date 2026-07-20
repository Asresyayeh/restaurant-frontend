import React, { useState } from "react";
import {
  FaArrowRight,
  FaCheckCircle,
  FaLock,
  FaShieldAlt,
  FaTimes,
  FaUser,
  FaPhoneAlt,
  FaEnvelope,
  FaBoxOpen,
  FaExclamationCircle,
} from "react-icons/fa";

const API_URL = import.meta.env.VITE_API_URL;

const ChapaPayment = ({ order, customerInfo, onSuccess, onCancel }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const totalAmount = Number(order?.totalPrice || 0);
  const orderItems = Array.isArray(order?.items) ? order.items : [];
  const customerEmail = (customerInfo?.email || "").trim();
  const customerName = (customerInfo?.name || "").trim();
  const customerPhone = (customerInfo?.phone || "").trim();
  const customerAddress = (customerInfo?.address || "").trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const initializeChapaPayment = async () => {
    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      const tx_ref = `test-${order?.userId || "guest"}-${Date.now()}`;

      if (!customerEmail || !emailRegex.test(customerEmail)) {
        throw new Error(
          "Please provide a valid email address before continuing.",
        );
      }

      const firstName = customerName.split(" ")[0] || "Test";
      const lastName = customerName.split(" ").slice(1).join(" ") || "User";
      const backendBaseUrl = API_URL.replace(/\/api$/, "");

      const requestData = {
        amount: totalAmount,
        currency: "ETB",
        email: customerEmail,
        first_name: firstName,
        last_name: lastName,
        phone_number: customerPhone,
        tx_ref,
        callback_url: `${backendBaseUrl}/api/payment/chapa/webhook`,
        return_url: `${window.location.origin}/order-confirmation`,
        customization: {
          title: "Student Project - Test Payment",
          description: `Test payment for order from ${customerName}`,
        },
        order_data: {
          orderId: order?._id || order?.orderId || tx_ref,
          userId: order?.userId || "",
          restaurantId: order?.restaurantId || "",
          items: orderItems,
          totalPrice: totalAmount,
          deliveryAddress: customerAddress,
          isTest: true,
        },
      };

      const response = await fetch(`${API_URL}/payment/initialize`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token ? `Bearer ${token}` : undefined,
        },
        body: JSON.stringify({
          paymentData: requestData,
          orderData: requestData.order_data,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data?.message || data?.error || "Failed to initialize test payment",
        );
      }

      if (data.success && data.data?.checkout_url) {
        window.location.href = data.data.checkout_url;
      } else {
        throw new Error("Failed to get test checkout URL");
      }
    } catch (err) {
      console.error("Chapa test payment error:", err);
      setError(
        err.message || "Payment initialization failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-950/70 p-4 backdrop-blur-sm">
      <section
        role="dialog"
        aria-modal="true"
        aria-label="Chapa payment"
        className="relative max-h-[94vh] w-full max-w-[720px] overflow-y-auto rounded-[2rem] border border-white/10 bg-[#f8f6f1] shadow-[0_30px_90px_rgba(0,0,0,0.35)]"
      >
        <header className="relative overflow-hidden rounded-t-[2rem] bg-stone-950 px-6 py-7 text-white sm:px-8">
          <div className="absolute right-[-4rem] top-[-5rem] h-44 w-44 rounded-full bg-amber-400/15 blur-2xl" />
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-stone-300 transition hover:bg-white hover:text-stone-950 disabled:opacity-50"
            aria-label="Close payment"
          >
            <FaTimes />
          </button>

          <div className="relative flex items-center gap-4 pr-12">
            <div className="flex h-14 w-14 flex-none items-center justify-center rounded-2xl bg-amber-400 text-2xl text-stone-950 shadow-[0_12px_30px_rgba(251,191,36,0.18)]">
              <FaLock />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
                Secure checkout
              </p>
              <h1 className="mt-1 text-2xl font-black sm:text-3xl">
                Complete your payment
              </h1>
            </div>
          </div>
        </header>

        <div className="p-5 sm:p-8">
          {error ? (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-2xl text-red-500">
                <FaExclamationCircle />
              </div>
              <h2 className="mt-5 text-2xl font-black text-stone-950">
                Payment could not start
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-stone-500">
                {error}
              </p>
              <div className="mx-auto mt-6 flex max-w-sm flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={initializeChapaPayment}
                  disabled={loading}
                  className="flex h-12 flex-1 items-center justify-center rounded-xl bg-stone-950 text-sm font-bold text-white transition hover:bg-orange-600 disabled:opacity-60"
                >
                  {loading ? (
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  ) : (
                    "Try again"
                  )}
                </button>
                <button
                  type="button"
                  onClick={onCancel}
                  className="h-12 flex-1 rounded-xl border border-stone-200 bg-white text-sm font-bold text-stone-700 transition hover:bg-stone-100"
                >
                  Go back
                </button>
              </div>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_240px]">
              <div className="space-y-5">
                <section className="rounded-[1.5rem] border border-stone-100 bg-white p-5 shadow-[0_12px_35px_rgba(41,37,36,0.05)]">
                  <div className="flex items-center justify-between">
                    <h2 className="font-black text-stone-950">
                      Customer details
                    </h2>
                    <FaCheckCircle className="text-emerald-500" />
                  </div>

                  <div className="mt-4 space-y-3 text-sm">
                    <div className="flex items-center gap-3 text-stone-600">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-stone-100 text-stone-400">
                        <FaUser />
                      </span>
                      <span className="font-bold text-stone-900">
                        {customerName || "Customer"}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-stone-600">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-stone-100 text-stone-400">
                        <FaEnvelope />
                      </span>
                      <span className="truncate">
                        {customerEmail || "Email not provided"}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-stone-600">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-stone-100 text-stone-400">
                        <FaPhoneAlt />
                      </span>
                      <span>{customerPhone || "Phone not provided"}</span>
                    </div>
                  </div>
                </section>

                <section className="rounded-[1.5rem] border border-stone-100 bg-white p-5 shadow-[0_12px_35px_rgba(41,37,36,0.05)]">
                  <div className="mb-4 flex items-center gap-2">
                    <FaBoxOpen className="text-orange-600" />
                    <h2 className="font-black text-stone-950">Order summary</h2>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between text-stone-500">
                      <span>Items in order</span>
                      <span className="font-bold text-stone-900">
                        {orderItems.length}
                      </span>
                    </div>
                    <div className="flex justify-between text-stone-500">
                      <span>Delivery address</span>
                      <span className="max-w-[180px] truncate text-right font-bold text-stone-900">
                        {customerAddress || "Not provided"}
                      </span>
                    </div>
                  </div>
                </section>

                <div className="flex items-start gap-3 rounded-2xl border border-amber-100 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-800">
                  <FaShieldAlt className="mt-0.5 flex-none text-amber-600" />
                  Test mode: no real money will be charged. This page
                  demonstrates the secure Chapa payment flow.
                </div>
              </div>

              <aside className="rounded-[1.5rem] bg-stone-950 p-5 text-white md:flex md:flex-col md:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-stone-400">
                    Amount due
                  </p>
                  <p className="mt-2 text-4xl font-black text-amber-400">
                    ETB {totalAmount.toFixed(2)}
                  </p>

                  <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm">
                    <div className="flex justify-between text-stone-400">
                      <span>Order total</span>
                      <span className="font-bold text-white">
                        ETB {totalAmount.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-stone-400">
                      <span>Payment mode</span>
                      <span className="font-bold text-emerald-400">Test</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={initializeChapaPayment}
                  disabled={loading}
                  className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-amber-400 text-sm font-black text-stone-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-stone-900/30 border-t-stone-900" />{" "}
                      Opening payment
                    </>
                  ) : (
                    <>
                      Pay securely <FaArrowRight />
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onCancel}
                  disabled={loading}
                  className="mt-3 h-10 w-full text-xs font-bold text-stone-400 transition hover:text-white disabled:opacity-50"
                >
                  Cancel payment
                </button>
              </aside>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default ChapaPayment;
