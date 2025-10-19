"use client";

import Layout from "../../components/Layout";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();

  return (
    <Layout>
      <div className="space-y-8">
        {/* Action Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3
              className="text-xl mb-3 font-[var(--font-manrope)]"
              style={{ color: "#3D251E" }}
            >
              Start Recording
            </h3>
            <p
              className="mb-4 font-[var(--font-source-sans)]"
              style={{ color: "#3D251E" }}
            >
              Record audio directly in the browser. Files are stored temporarily
              and auto-deleted after 7 days.
            </p>
            <button
              onClick={() => router.push("/record")}
              className="text-white px-6 py-2 rounded-lg font-semibold transition-colors"
              style={{ backgroundColor: "#0B132B" }}
              onMouseOver={(e) =>
                (e.currentTarget.style.backgroundColor = "#1a2447")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.backgroundColor = "#0B132B")
              }
            >
              Record
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h3
              className="text-xl mb-3 font-[var(--font-manrope)]"
              style={{ color: "#3D251E" }}
            >
              Upload File
            </h3>
            <p
              className="mb-4 font-[var(--font-source-sans)]"
              style={{ color: "#3D251E" }}
            >
              Upload an audio file (WAV/MP3). The system will transcribe and
              post-process with legal correction.
            </p>
            <button
              onClick={() => router.push("/upload")}
              className="text-white px-6 py-2 rounded-lg font-semibold transition-colors"
              style={{ backgroundColor: "#0B132B" }}
              onMouseOver={(e) =>
                (e.currentTarget.style.backgroundColor = "#1a2447")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.backgroundColor = "#0B132B")
              }
            >
              Upload
            </button>
          </div>
        </div>

        {/* Recent Transcriptions */}
        <div>
          <h3
            className="text-xl mb-4 font-[var(--font-manrope)]"
            style={{ color: "#3D251E" }}
          >
            Recent Transcriptions
          </h3>
          <div className="bg-white rounded-xl shadow-md divide-y">
            <div className="p-4 flex justify-between items-center">
              <div
                className="font-[var(--font-source-sans)]"
                style={{ color: "#3D251E" }}
              >
                Hearing_2025-10-01.mp3 • Completed • 12 mins
              </div>
              <div className="flex gap-2">
                <button
                  className="px-4 py-2 rounded-lg transition-colors font-[var(--font-source-sans)]"
                  style={{
                    backgroundColor: "#FAFAFA",
                    color: "#3D251E",
                  }}
                >
                  Export .docx
                </button>
                <button
                  className="px-4 py-2 rounded-lg transition-colors font-[var(--font-source-sans)]"
                  style={{
                    backgroundColor: "#8B000010",
                    color: "#8B0000",
                  }}
                >
                  Delete
                </button>
              </div>
            </div>

            <div className="p-4 flex justify-between items-center">
              <div
                className="font-[var(--font-source-sans)]"
                style={{ color: "#3D251E" }}
              >
                Interview_2025-09-28.wav • In progress • 4 mins
              </div>
              <div className="flex gap-2">
                <button
                  className="px-4 py-2 rounded-lg transition-colors font-[var(--font-source-sans)]"
                  style={{
                    backgroundColor: "#FAFAFA",
                    color: "#3D251E",
                  }}
                >
                  Export .docx
                </button>
                <button
                  className="px-4 py-2 rounded-lg transition-colors font-[var(--font-source-sans)]"
                  style={{
                    backgroundColor: "#8B000010",
                    color: "#8B0000",
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
