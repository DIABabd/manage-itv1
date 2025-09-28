'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Exercise } from '@/lib/database';
import { getIconById } from '@/lib/exerciseIcons';
import BodyDiagram from '@/components/BodyDiagram';
import AddExerciseModal from '@/components/AddExerciseModal';

export default function GymPage() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    fetchExercises();
  }, []);

  const fetchExercises = async () => {
    try {
      const response = await fetch('/api/exercises');
      if (response.ok) {
        const data = await response.json();
        setExercises(data);
      }
    } catch (error) {
      console.error('Error fetching exercises:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExerciseAdded = (newExercise: Exercise) => {
    setExercises(prev => [newExercise, ...prev]);
    setShowAddModal(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/" className="text-blue-600 hover:text-blue-800 transition-colors">
              ← Back to Home
            </Link>
          </div>
          <h1 className="text-3xl font-bold text-black mb-2">Gym Tracking</h1>
          <p className="text-black">Manage your exercises and track your workout progress with detailed analytics.</p>
        </div>

        {/* Body Diagram Section */}
        <div className="mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4 text-center">Body Overview</h2>
            <BodyDiagram className="w-full" />
          </div>
        </div>

        {/* Exercises Section */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold text-black">Your Exercises</h2>
          </div>

          {/* Exercise Cards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {/* Add Exercise Card - Always visible */}
            <div
              onClick={() => setShowAddModal(true)}
              className="bg-white border-2 border-dashed border-gray-300 rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-all duration-300 min-h-[140px] group"
            >
              <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-200">
                ➕
              </div>
              <p className="text-sm text-black font-medium text-center">Add Exercise</p>
            </div>

            {/* Exercise Cards */}
            {exercises.map((exercise) => {
              const icon = getIconById(exercise.icon || 'gym');
              return (
                <Link
                  key={exercise.id}
                  href={`/gym/exercise/${exercise.id}`}
                  className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 flex flex-col items-center justify-center cursor-pointer hover:scale-105 min-h-[140px] group"
                >
                  <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-200">
                    {icon?.emoji || '💪'}
                  </div>
                  <h3 className="font-semibold text-black text-center text-sm mb-1">
                    {exercise.name}
                  </h3>
                  <p className="text-xs text-black capitalize text-center">
                    {exercise.muscle_group}
                  </p>
                </Link>
              );
            })}
          </div>

          {exercises.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">💪</div>
              <h3 className="text-xl font-semibold text-black mb-2">No exercises yet</h3>
              <p className="text-black mb-6">
                Start by adding your first exercise to begin tracking your workouts
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Add Exercise Modal */}
      {showAddModal && (
        <AddExerciseModal
          onClose={() => setShowAddModal(false)}
          onExerciseAdded={handleExerciseAdded}
        />
      )}
    </div>
  );
}