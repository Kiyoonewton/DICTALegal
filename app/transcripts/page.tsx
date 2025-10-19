"use client";

import Layout from "../../components/Layout";

export default function TranscriptsPage() {
  const transcripts = [
    {
      id: 1,
      name: "Hearing_2025-10-01.mp3",
      status: "Completed",
      duration: "12 mins",
    },
    {
      id: 2,
      name: "Interview_2025-09-28.wav",
      status: "In progress",
      duration: "4 mins",
    },
    {
      id: 3,
      name: "BriefNotes_2025-09-20.mp3",
      status: "Completed",
      duration: "6 mins",
    },
  ];

  return (
    <Layout>
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          My Transcripts
        </h2>

        <div className="bg-white rounded-xl shadow-md divide-y">
          {transcripts.map((transcript) => (
            <div
              key={transcript.id}
              className="p-4 flex justify-between items-center"
            >
              <div className="text-gray-700">
                {transcript.name} • {transcript.status} • {transcript.duration}
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                  Export .docx
                </button>
                <button className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
