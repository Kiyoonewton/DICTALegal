'use client';

import { useState } from 'react';
import Layout from '../components/Layout';

export default function SettingsPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const usedMinutes = 120;
  const totalMinutes = 300;
  const usagePercentage = (usedMinutes / totalMinutes) * 100;

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">My Account</h2>

        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <form className="space-y-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-2 pt-4">
              <a
                href="#"
                className="block text-blue-600 hover:text-blue-700 transition-colors"
              >
                Forgot password?
              </a>
              <a
                href="#"
                className="block text-blue-600 hover:text-blue-700 transition-colors"
              >
                Need Help?
              </a>
              <a
                href="#"
                className="block text-red-600 hover:text-red-700 transition-colors"
              >
                Cancel Subscription
              </a>
            </div>
          </form>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-700 font-semibold mb-4">
            Current Plan: SOLO — {usedMinutes} of {totalMinutes} mins used
          </p>
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div
              className="bg-blue-600 h-4 rounded-full transition-all"
              style={{ width: `${usagePercentage}%` }}
            ></div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
