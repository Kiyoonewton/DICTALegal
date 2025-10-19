"use client";

import { useState } from "react";
import Layout from "../../components/Layout";

export default function BillingPage() {
  const [selectedPlan, setSelectedPlan] = useState("SOLO");

  const plans = [
    { name: "FREE", minutes: "30 mins/month", price: "$0 inc GST" },
    { name: "SOLO", minutes: "300 mins/month", price: "$49 inc GST" },
    {
      name: "PROFESSIONAL",
      minutes: "1,000 mins/month",
      price: "$119 inc GST",
    },
  ];

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <h2
          className="text-3xl font-bold mb-8 font-[var(--font-manrope)]"
          style={{ color: "#3D251E" }}
        >
          Manage Subscription
        </h2>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`bg-white rounded-xl shadow-md p-6 text-center cursor-pointer transition-all ${
                selectedPlan === plan.name
                  ? "transform scale-105"
                  : "hover:shadow-lg"
              }`}
              style={{
                border:
                  selectedPlan === plan.name ? "4px solid #0B132B" : "none",
              }}
              onClick={() => setSelectedPlan(plan.name)}
            >
              <h3
                className="text-xl font-bold mb-2 font-[var(--font-manrope)]"
                style={{ color: "#3D251E" }}
              >
                {plan.name}
              </h3>
              <p
                className="mb-2 font-[var(--font-source-sans)]"
                style={{ color: "#3D251E" }}
              >
                {plan.minutes}
              </p>
              <p
                className="text-2xl font-bold font-[var(--font-manrope)]"
                style={{ color: "#0B132B" }}
              >
                {plan.price}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            className="text-white px-8 py-3 rounded-lg font-semibold transition-colors font-[var(--font-source-sans)]"
            style={{ backgroundColor: "#0B132B" }}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor = "#1a2447")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = "#0B132B")
            }
          >
            Upgrade Now
          </button>
        </div>
      </div>
    </Layout>
  );
}
