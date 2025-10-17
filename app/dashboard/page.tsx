'use client';

import Layout from '../components/Layout';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const router = useRouter();

  return (
    <Layout>
      <div className="space-y-8">
        {/* Action Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-3">
              Start Recording
            </h3>
            <p className="text-gray-600 mb-4">
              Record audio directly in the browser. Files are stored temporarily
              and auto-deleted after 7 days.
            </p>
            <button
              onClick={() => router.push('/record')}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Record
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-3">
              Upload File
            </h3>
            <p className="text-gray-600 mb-4">
              Upload an audio file (WAV/MP3). The system will transcribe and
              post-process with legal correction.
            </p>
            <button
              onClick={() => router.push('/upload')}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Upload
            </button>
          </div>
        </div>

        {/* Recent Transcriptions */}
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Recent Transcriptions
          </h3>
          <div className="bg-white rounded-xl shadow-md divide-y">
            <div className="p-4 flex justify-between items-center">
              <div className="text-gray-700">
                Hearing_2025-10-01.mp3 • Completed • 12 mins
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

            <div className="p-4 flex justify-between items-center">
              <div className="text-gray-700">
                Interview_2025-09-28.wav • In progress • 4 mins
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
          </div>
        </div>
      </div>
    </Layout>
  );
}
