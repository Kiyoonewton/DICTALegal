'use client';

import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { useRouter } from 'next/navigation';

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
    return `${String(mins).padStart(2, '0')}:${String(remainingSecs).padStart(2, '0')}`;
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
    router.push('/download');
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Record Audio</h2>
        <p className="text-gray-600 mb-8">
          Simply click play to start dictating, pause if needed and stop once you
          are finished.
        </p>

        <div className="bg-white rounded-xl shadow-md p-8">
          <div className="flex justify-center gap-4 mb-6">
            <button
              onClick={handlePlay}
              disabled={isRecording && !isPaused}
              className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center text-2xl hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ▶
            </button>
            
            <button
              onClick={handlePause}
              disabled={!isRecording || isPaused}
              className="w-16 h-16 bg-yellow-500 text-white rounded-full flex items-center justify-center text-2xl hover:bg-yellow-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ⏸
            </button>
            
            <button
              onClick={handleStop}
              disabled={!isRecording}
              className="w-16 h-16 bg-red-500 text-white rounded-full flex items-center justify-center text-2xl hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ⏹
            </button>
          </div>

          <div className="text-center">
            <p className="text-gray-600 mb-2">Recording Time:</p>
            <p className="text-4xl font-bold text-blue-900">{formatTime(seconds)}</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
