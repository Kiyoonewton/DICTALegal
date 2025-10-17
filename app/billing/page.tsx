'use client';

import { useState } from 'react';
import Layout from '../components/Layout';

export default function BillingPage() {
  const [selectedPlan, setSelectedPlan] = useState('SOLO');

  const plans = [
    { name: 'FREE', minutes: '30 mins/month', price: '$0 inc GST' },
    { name: 'SOLO', minutes: '300 mins/month', price: '$49 inc GST' },
    { name: 'PROFESSIONAL', minutes: '1,000 mins/month', price: '$119 inc GST' },
  ];

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">
          Manage Subscription
        </h2>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`bg-white rounded-xl shadow-md p-6 text-center cursor-pointer transition-all ${
                selectedPlan === plan.name
                  ? 'ring-4 ring-blue-500 transform scale-105'
                  : 'hover:shadow-lg'
              }`}
              onClick={() => setSelectedPlan(plan.name)}
            >
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {plan.name}
              </h3>
              <p className="text-gray-600 mb-2">{plan.minutes}</p>
              <p className="text-2xl font-bold text-blue-900">{plan.price}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
            Upgrade Now
          </button>
        </div>
      </div>
    </Layout>
  );
}
