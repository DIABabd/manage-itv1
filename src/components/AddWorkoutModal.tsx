'use client';

import React, { useState } from 'react';

interface WorkoutEntry {
  id: number;
  workout_id: number;
  exercise_id: number;
  date: string;
  sets: number;
  reps: number;
  weight: number;
  rpe?: number;
}

interface AddWorkoutModalProps {
  exerciseId: number;
  exerciseName: string;
  onClose: () => void;
  onWorkoutAdded: (workout: WorkoutEntry) => void;
}

export default function AddWorkoutModal({
  exerciseId,
  exerciseName,
  onClose,
  onWorkoutAdded
}: AddWorkoutModalProps) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    sets: '',
    reps: '',
    weight: '',
    rpe: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch('/api/workouts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          exerciseId,
          date: formData.date,
          sets: parseInt(formData.sets),
          reps: parseInt(formData.reps),
          weight: parseFloat(formData.weight),
          rpe: formData.rpe ? parseInt(formData.rpe) : null,
        }),
      });

      if (response.ok) {
        const newWorkout = await response.json();
        onWorkoutAdded(newWorkout);
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to add workout');
      }
    } catch (error) {
      console.error('Error adding workout:', error);
      alert('Failed to add workout');
    } finally {
      setSubmitting(false);
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full animate-in slide-in-from-bottom-4 duration-300">
        <div className="border-b border-gray-200 px-6 py-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-black">Log Workout</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors duration-200 text-2xl"
            >
              ✕
            </button>
          </div>
          <p className="text-sm text-black mt-1">{exerciseName}</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Date */}
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-black mb-1">
              Date *
            </label>
            <input
              type="date"
              id="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              required
            />
          </div>

          {/* Sets and Reps in one row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="sets" className="block text-sm font-medium text-black mb-1">
                Sets *
              </label>
              <input
                type="number"
                id="sets"
                min="1"
                value={formData.sets}
                onChange={(e) => setFormData({ ...formData, sets: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                placeholder="3"
                required
              />
            </div>
            <div>
              <label htmlFor="reps" className="block text-sm font-medium text-black mb-1">
                Reps *
              </label>
              <input
                type="number"
                id="reps"
                min="1"
                value={formData.reps}
                onChange={(e) => setFormData({ ...formData, reps: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                placeholder="10"
                required
              />
            </div>
          </div>

          {/* Weight and RPE in one row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="weight" className="block text-sm font-medium text-black mb-1">
                Weight (kg) *
              </label>
              <input
                type="number"
                id="weight"
                step="0.5"
                min="0"
                value={formData.weight}
                onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                placeholder="20.0"
                required
              />
            </div>
            <div>
              <label htmlFor="rpe" className="block text-sm font-medium text-black mb-1">
                RPE (1-10)
              </label>
              <input
                type="number"
                id="rpe"
                min="1"
                max="10"
                value={formData.rpe}
                onChange={(e) => setFormData({ ...formData, rpe: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                placeholder="7"
              />
            </div>
          </div>

          {/* RPE Guide */}
          <div className="bg-blue-50 p-3 rounded-lg">
            <p className="text-xs text-blue-700 mb-1 font-medium">RPE Guide (Rate of Perceived Exertion):</p>
            <div className="text-xs text-blue-600 space-y-1">
              <div className="flex justify-between">
                <span>6-7: Light effort</span>
                <span>8: Moderate effort</span>
              </div>
              <div className="flex justify-between">
                <span>9: Hard effort</span>
                <span>10: Maximum effort</span>
              </div>
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting || !formData.date || !formData.sets || !formData.reps || !formData.weight}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-md hover:shadow-lg"
            >
              {submitting ? 'Logging...' : 'Log Workout'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}