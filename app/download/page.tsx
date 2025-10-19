"use client";

import Layout from "../../components/Layout";

export default function DownloadPage() {
  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          Download Transcript
        </h2>

        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="mb-4">
            <p className="text-gray-700">
              <strong>File Name:</strong> Hearing_2025-10-01.mp3
            </p>
            <p className="text-gray-700">
              <strong>Date:</strong> 10 Oct 2025
            </p>
          </div>

          <audio controls className="w-full mt-4">
            <source src="/sample.mp3" type="audio/mpeg" />
            Your browser does not support the audio element.
          </audio>
        </div>

        <div className="text-center">
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
            Export to Word
          </button>
        </div>
      </div>
    </Layout>
  );
}
