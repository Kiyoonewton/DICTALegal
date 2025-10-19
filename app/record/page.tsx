"use client";

import { useState, useEffect } from "react";
import Layout from "../../components/Layout";
import { useRouter } from "next/navigation";

export default function RecordPage() {
  const router = useRouter();
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording && !isPaused) {
      interval = setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording, isPaused]);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${String(mins).padStart(2, "0")}:${String(remainingSecs).padStart(
      2,
      "0"
    )}`;
  };

  const handlePlay = () => {
    setIsRecording(true);
    setIsPaused(false);
  };

  const handlePause = () => {
    setIsPaused(true);
  };

  const handleStop = () => {
    setIsRecording(false);
    setIsPaused(false);
    router.push("/download");
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <h2
          className="text-3xl font-bold mb-4 font-[var(--font-manrope)]"
          style={{ color: "#3D251E" }}
        >
          Record Audio
        </h2>
        <p
          className="mb-8 font-[var(--font-source-sans)]"
          style={{ color: "#3D251E" }}
        >
          Simply click play to start dictating, pause if needed and stop once
          you are finished.
        </p>

        <div className="bg-white rounded-xl shadow-md p-8">
          <div className="flex justify-center gap-4 mb-6">
            <button
              onClick={handlePlay}
              disabled={isRecording && !isPaused}
              className="w-16 h-16 text-white rounded-full flex items-center justify-center text-2xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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
              ▶
            </button>

            <button
              onClick={handlePause}
              disabled={!isRecording || isPaused}
              className="w-16 h-16 text-white rounded-full flex items-center justify-center text-2xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: "#3D251E" }}
              onMouseOver={(e) =>
                !e.currentTarget.disabled &&
                (e.currentTarget.style.backgroundColor = "#584537")
              }
              onMouseOut={(e) =>
                !e.currentTarget.disabled &&
                (e.currentTarget.style.backgroundColor = "#3D251E")
              }
            >
              ⏸
            </button>

            <button
              onClick={handleStop}
              disabled={!isRecording}
              className="w-16 h-16 text-white rounded-full flex items-center justify-center text-2xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: "#8B0000" }}
              onMouseOver={(e) =>
                !e.currentTarget.disabled &&
                (e.currentTarget.style.backgroundColor = "#a50000")
              }
              onMouseOut={(e) =>
                !e.currentTarget.disabled &&
                (e.currentTarget.style.backgroundColor = "#8B0000")
              }
            >
              ⏹
            </button>
          </div>

          <div className="text-center">
            <p
              className="mb-2 font-[var(--font-source-sans)]"
              style={{ color: "#3D251E" }}
            >
              Recording Time:
            </p>
            <p
              className="text-4xl font-bold font-[var(--font-manrope)]"
              style={{ color: "#0B132B" }}
            >
              {formatTime(seconds)}
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
