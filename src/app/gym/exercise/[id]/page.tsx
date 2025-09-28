'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Exercise } from '@/lib/database';
import { getIconById } from '@/lib/exerciseIcons';
import ExerciseProgressChart from '@/components/ExerciseProgressChart';
import AddWorkoutModal from '@/components/AddWorkoutModal';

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

export default function ExerciseDetailPage() {
  const params = useParams();
  const exerciseId = params.id as string;

  const [exercise, setExercise] = useState<Exercise | null>(null);
  const [workouts, setWorkouts] = useState<WorkoutEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);

  const fetchExerciseData = useCallback(async () => {
    try {
      // Fetch exercise details
      const exerciseResponse = await fetch('/api/exercises');
      if (exerciseResponse.ok) {
        const exercises = await exerciseResponse.json();
        const currentExercise = exercises.find((ex: Exercise) => ex.id === parseInt(exerciseId));
        setExercise(currentExercise || null);
      }

      // Fetch workouts for this exercise
      const workoutsResponse = await fetch(`/api/workouts?exerciseId=${exerciseId}`);
      if (workoutsResponse.ok) {
        const workoutData = await workoutsResponse.json();
        setWorkouts(workoutData);
      }
    } catch (error) {
      console.error('Error fetching exercise data:', error);
    } finally {
      setLoading(false);
    }
  }, [exerciseId]);

  useEffect(() => {
    if (exerciseId) {
      fetchExerciseData();
    }
  }, [exerciseId, fetchExerciseData]);

  const handleWorkoutAdded = (newWorkout: WorkoutEntry) => {
    setWorkouts(prev => [newWorkout, ...prev]);
    setShowAddModal(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (!exercise) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">❌</div>
          <h1 className="text-2xl font-bold text-black mb-2">Exercise not found</h1>
          <Link href="/gym" className="text-blue-600 hover:text-blue-800">
            ← Back to Gym
          </Link>
        </div>
      </div>
    );
  }

  const icon = getIconById(exercise.icon || 'gym');

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/gym" className="text-blue-600 hover:text-blue-800 transition-colors">
              ← Back to Gym
            </Link>
          </div>
          <div className="flex items-center gap-4 mb-4">
            <div className="text-6xl">
              {icon?.emoji || '💪'}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-black">{exercise.name}</h1>
              <p className="text-black capitalize">Target: {exercise.muscle_group}</p>
            </div>
          </div>
        </div>

        {/* Progress Chart */}
        <div className="mb-8">
          <ExerciseProgressChart
            workouts={workouts.map(w => ({
              date: w.date,
              weight: w.weight,
              sets: w.sets,
              reps: w.reps,
              rpe: w.rpe,
            }))}
            exerciseName={exercise.name}
          />
        </div>

        {/* Workout History */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold text-black">Workout History</h2>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              + Add Workout
            </button>
          </div>

          {workouts.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-xl font-semibold text-black mb-2">No workouts logged yet</h3>
              <p className="text-black mb-6">
                Start logging your workouts to track your progress
              </p>
              <button
                onClick={() => setShowAddModal(true)}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                Log Your First Workout
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {workouts.map((workout) => (
                <div
                  key={workout.id}
                  className="bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-all duration-200 cursor-pointer hover:scale-105 shadow-sm hover:shadow-md"
                  onClick={() => {
                    // This will be handled by the workout detail modal
                    alert(`Date: ${workout.date}\nSets: ${workout.sets}\nReps: ${workout.reps}\nWeight: ${workout.weight}kg${workout.rpe ? `\nRPE: ${workout.rpe}` : ''}`);
                  }}
                >
                  <div className="text-center">
                    <div className="text-lg font-semibold text-black mb-2">
                      {new Date(workout.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm text-black">
                      <div>
                        <span className="font-medium">{workout.sets}</span> sets
                      </div>
                      <div>
                        <span className="font-medium">{workout.reps}</span> reps
                      </div>
                      <div className="col-span-2">
                        <span className="font-medium text-blue-600">{workout.weight}kg</span>
                      </div>
                      {workout.rpe && (
                        <div className="col-span-2">
                          RPE: <span className="font-medium">{workout.rpe}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Add Workout Modal */}
      {showAddModal && (
        <AddWorkoutModal
          exerciseId={parseInt(exerciseId)}
          exerciseName={exercise.name}
          onClose={() => setShowAddModal(false)}
          onWorkoutAdded={handleWorkoutAdded}
        />
      )}
    </div>
  );
}