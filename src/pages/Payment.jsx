// src/pages/Payment.jsx
import React, { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

export default function Payment() {
  const [searchParams] = useSearchParams();
  const plan = searchParams.get("plan") || "premium";

  useEffect(() => {
    const startCheckout = async () => {
      try {
        const res = await fetch("/.netlify/functions/create-checkout-session", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ plan }), // optional, can pass plan info
        });
        const data = await res.json();

        if (data.url) {
          window.location.href = data.url; // ✅ send user to Stripe Checkout
        } else {
          alert("Error: " + data.error);
        }
      } catch (err) {
        console.error("Checkout error", err);
        alert("Something went wrong.");
      }
    };

    startCheckout();
  }, [plan]);

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Redirecting to Stripe Checkout...</h2>
    </div>
  );
}
