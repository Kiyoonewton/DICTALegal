"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/dashboard");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ backgroundColor: "#FAFAFA" }}
    >
      <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-md">
        <h1
          className="text-3xl font-bold text-center mb-8 font-[var(--font-manrope)]"
          style={{ color: "#0B132B" }}
        >
          DICTALegal
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 font-[var(--font-source-sans)]"
              style={{
                borderColor: "#0B132B33",
                color: "#3D251E",
              }}
              required
            />
          </div>

          <div>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 font-[var(--font-source-sans)]"
              style={{
                borderColor: "#0B132B33",
                color: "#3D251E",
              }}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full text-white py-3 rounded-lg font-semibold transition-colors font-[var(--font-source-sans)]"
            style={{
              backgroundColor: "#0B132B",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor = "#1a2447")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = "#0B132B")
            }
          >
            Sign In
          </button>
        </form>

        <div className="mt-4 text-center">
          <a
            href="#"
            className="text-sm font-[var(--font-source-sans)]"
            style={{ color: "#0B132B" }}
          >
            Forgot Password?
          </a>
        </div>
      </div>
    </div>
  );
}
