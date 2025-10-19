"use client";

import { useState } from "react";
import Layout from "../../components/Layout";

export default function SettingsPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const usedMinutes = 120;
  const totalMinutes = 300;
  const usagePercentage = (usedMinutes / totalMinutes) * 100;

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <h2
          className="text-3xl font-bold mb-8 font-[var(--font-manrope)]"
          style={{ color: "#3D251E" }}
        >
          My Account
        </h2>

        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <form className="space-y-4">
            <div>
              <label
                className="block font-semibold mb-2 font-[var(--font-source-sans)]"
                style={{ color: "#3D251E" }}
              >
                Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 font-[var(--font-source-sans)]"
                style={{
                  borderColor: "#0B132B33",
                  color: "#3D251E",
                }}
              />
            </div>

            <div>
              <label
                className="block font-semibold mb-2 font-[var(--font-source-sans)]"
                style={{ color: "#3D251E" }}
              >
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 font-[var(--font-source-sans)]"
                style={{
                  borderColor: "#0B132B33",
                  color: "#3D251E",
                }}
              />
            </div>

            <div className="space-y-2 pt-4">
              <a
                href="#"
                className="block transition-colors font-[var(--font-source-sans)]"
                style={{ color: "#0B132B" }}
              >
                Forgot password?
              </a>
              <a
                href="#"
                className="block transition-colors font-[var(--font-source-sans)]"
                style={{ color: "#0B132B" }}
              >
                Need Help?
              </a>
              <a
                href="#"
                className="block transition-colors font-[var(--font-source-sans)]"
                style={{ color: "#8B0000" }}
              >
                Cancel Subscription
              </a>
            </div>
          </form>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <p
            className="font-semibold mb-4 font-[var(--font-source-sans)]"
            style={{ color: "#3D251E" }}
          >
            Current Plan: SOLO – {usedMinutes} of {totalMinutes} mins used
          </p>
          <div
            className="w-full rounded-full h-4"
            style={{ backgroundColor: "#0B132B20" }}
          >
            <div
              className="h-4 rounded-full transition-all"
              style={{
                width: `${usagePercentage}%`,
                backgroundColor: "#0B132B",
              }}
            ></div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
