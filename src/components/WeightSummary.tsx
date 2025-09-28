'use client';

import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { WeightEntry } from '@/lib/database';

ChartJS.register(ArcElement, Tooltip, Legend);

interface WeightSummaryProps {
  entries: WeightEntry[];
}

export default function WeightSummary({ entries }: WeightSummaryProps) {
  if (entries.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow text-center">
        <h3 className="text-lg font-semibold mb-4">Weight Summary</h3>
        <p className="text-gray-500">No weight data available</p>
      </div>
    );
  }

  const sortedEntries = [...entries].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const currentWeight = sortedEntries[sortedEntries.length - 1]?.weight || 0;
  const startWeight = sortedEntries[0]?.weight || 0;
  const weightChange = currentWeight - startWeight;
  const progress = Math.abs(weightChange);

  const targetWeight = 70; // Example target
  const remaining = Math.abs(targetWeight - currentWeight);

  const data = {
    labels: ['Progress', 'Remaining'],
    datasets: [
      {
        data: [progress, remaining],
        backgroundColor: [
          weightChange >= 0 ? '#10b981' : '#ef4444',
          '#e5e7eb',
        ],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    cutout: '70%',
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function(context: unknown) {
            return `${context.label}: ${context.parsed}kg`;
          },
        },
      },
    },
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h3 className="text-lg font-semibold mb-4 text-center">Weight Summary</h3>
      <div className="flex items-center justify-center mb-4">
        <div className="relative w-32 h-32">
          <Doughnut data={data} options={options} />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl font-bold">{currentWeight}kg</div>
              <div className="text-sm text-gray-500">Current</div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 text-center">
        <div>
          <div className="text-sm text-gray-500">Start</div>
          <div className="font-semibold">{startWeight}kg</div>
        </div>
        <div>
          <div className="text-sm text-gray-500">Change</div>
          <div className={`font-semibold ${weightChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {weightChange >= 0 ? '+' : ''}{weightChange.toFixed(1)}kg
          </div>
        </div>
        <div>
          <div className="text-sm text-gray-500">Entries</div>
          <div className="font-semibold">{entries.length}</div>
        </div>
      </div>
    </div>
  );
}