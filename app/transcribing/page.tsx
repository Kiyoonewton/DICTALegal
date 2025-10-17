'use client';

import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { useRouter } from 'next/navigation';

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
        <h2 className="text-3xl font-bold text-gray-800 mb-8">
          Transcription in Progress
        </h2>

        <div className="bg-white rounded-xl shadow-md p-8">
          <div className="w-full bg-gray-200 rounded-full h-4 mb-6">
            <div
              className="bg-blue-600 h-4 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          <p className="text-gray-600 text-center mb-8">
            The transcript of your dictation will be available shortly, please
            don't close this browser.
          </p>

          <div className="text-center">
            <button
              onClick={() => router.push('/download')}
              disabled={progress < 100}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue to Download Page
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
