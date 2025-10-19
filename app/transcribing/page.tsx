"use client";

import { useState, useEffect } from "react";
import Layout from "../../components/Layout";
import { useRouter } from "next/navigation";

export default function TranscribingPage() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <h2
          className="text-3xl font-bold mb-8 font-[var(--font-manrope)]"
          style={{ color: "#3D251E" }}
        >
          Transcription in Progress
        </h2>

        <div className="bg-white rounded-xl shadow-md p-8">
          <div
            className="w-full rounded-full h-4 mb-6"
            style={{ backgroundColor: "#0B132B20" }}
          >
            <div
              className="h-4 rounded-full transition-all duration-300"
              style={{
                width: `${progress}%`,
                backgroundColor: "#0B132B",
              }}
            ></div>
          </div>

          <p
            className="text-center mb-8 font-[var(--font-source-sans)]"
            style={{ color: "#3D251E" }}
          >
            The transcript of your dictation will be available shortly, please
            don't close this browser.
          </p>

          <div className="text-center">
            <button
              onClick={() => router.push("/download")}
              disabled={progress < 100}
              className="text-white px-8 py-3 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-[var(--font-source-sans)]"
              style={{ backgroundColor: "#0B132B" }}
              onMouseOver={(e) =>
                !e.currentTarget.disabled &&
                (e.currentTarget.style.backgroundColor = "#1a2447")
              }
              onMouseOut={(e) =>
                !e.currentTarget.disabled &&
                (e.currentTarget.style.backgroundColor = "#0B132B")
              }
            >
              Continue to Download Page
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
