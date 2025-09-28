'use client';

import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

interface WorkoutData {
  date: string;
  weight: number;
  sets: number;
  reps: number;
  rpe?: number;
}

interface ExerciseProgressChartProps {
  workouts: WorkoutData[];
  exerciseName: string;
}

export default function ExerciseProgressChart({ workouts, exerciseName }: ExerciseProgressChartProps) {
  if (workouts.length === 0) {
    return (
      <div className="bg-white p-8 rounded-lg shadow text-center">
        <div className="text-6xl mb-4">📊</div>
        <h3 className="text-xl font-semibold mb-2">No workout data yet</h3>
        <p className="text-gray-600">Start logging workouts to see your progress</p>
      </div>
    );
  }

  const sortedWorkouts = [...workouts].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  // Progress Line Chart Data
  const lineData = {
    labels: sortedWorkouts.map(workout =>
      new Date(workout.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    ),
    datasets: [
      {
        label: 'Weight (kg)',
        data: sortedWorkouts.map(workout => workout.weight),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.1,
      },
    ],
  };

  const lineOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: `${exerciseName} Progress`,
      },
    },
    scales: {
      y: {
        beginAtZero: false,
      },
    },
  };

  // Summary Stats for Doughnut Chart
  const totalWorkouts = workouts.length;
  const currentWeight = sortedWorkouts[sortedWorkouts.length - 1]?.weight || 0;
  const startWeight = sortedWorkouts[0]?.weight || 0;
  const weightIncrease = currentWeight - startWeight;

  // Doughnut Chart Data
  const doughnutData = {
    labels: ['Current Weight', 'Starting Weight'],
    datasets: [
      {
        data: [currentWeight, Math.max(startWeight, 1)],
        backgroundColor: [
          weightIncrease >= 0 ? '#10b981' : '#ef4444',
          '#e5e7eb',
        ],
        borderWidth: 0,
      },
    ],
  };

  const doughnutOptions = {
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
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Progress Line Chart */}
      <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow">
        <Line data={lineData} options={lineOptions} />
      </div>

      {/* Progress Summary Doughnut */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold mb-4 text-center">Progress Summary</h3>
        <div className="flex items-center justify-center mb-4">
          <div className="relative w-32 h-32">
            <Doughnut data={doughnutData} options={doughnutOptions} />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-2xl font-bold">{currentWeight}kg</div>
                <div className="text-sm text-gray-500">Current</div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 text-center text-sm">
          <div>
            <div className="text-gray-500">Workouts</div>
            <div className="font-semibold">{totalWorkouts}</div>
          </div>
          <div>
            <div className="text-gray-500">Progress</div>
            <div className={`font-semibold ${weightIncrease >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {weightIncrease >= 0 ? '+' : ''}{weightIncrease.toFixed(1)}kg
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}