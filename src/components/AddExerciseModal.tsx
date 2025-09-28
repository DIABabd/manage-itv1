'use client';

import React, { useState } from 'react';
import { Exercise } from '@/lib/database';
import { exerciseIcons, muscleGroups, getIconsByCategory } from '@/lib/exerciseIcons';

interface AddExerciseModalProps {
  onClose: () => void;
  onExerciseAdded: (exercise: Exercise) => void;
}

export default function AddExerciseModal({ onClose, onExerciseAdded }: AddExerciseModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    muscle_group: '',
    icon: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('generic');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch('/api/exercises', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const newExercise = await response.json();
        onExerciseAdded(newExercise);
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to add exercise');
      }
    } catch (error) {
      console.error('Error adding exercise:', error);
      alert('Failed to add exercise');
    } finally {
      setSubmitting(false);
    }
  };

  const handleIconSelect = (iconId: string) => {
    setFormData({ ...formData, icon: iconId });
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const currentIcons = getIconsByCategory(selectedCategory);

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom-4 duration-300">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 rounded-t-xl">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-black">Add New Exercise</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors duration-200 text-2xl"
            >
              ✕
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Exercise Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-black mb-2">
              Exercise Name *
            </label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="e.g., Bench Press, Squats, Push-ups"
              required
            />
          </div>

          {/* Target Muscle */}
          <div>
            <label htmlFor="muscle_group" className="block text-sm font-medium text-black mb-2">
              Target Muscle Group *
            </label>
            <select
              id="muscle_group"
              value={formData.muscle_group}
              onChange={(e) => setFormData({ ...formData, muscle_group: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              required
            >
              <option value="">Select muscle group</option>
              {muscleGroups.map((group) => (
                <option key={group} value={group} className="capitalize">
                  {group}
                </option>
              ))}
            </select>
          </div>

          {/* Icon Selection */}
          <div>
            <label className="block text-sm font-medium text-black mb-2">
              Choose an Icon
            </label>

            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2 mb-4">
              {muscleGroups.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1 text-xs rounded-full transition-all duration-200 capitalize ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Icon Grid */}
            <div className="grid grid-cols-6 md:grid-cols-8 gap-2 max-h-48 overflow-y-auto border border-gray-200 rounded-lg p-3">
              {currentIcons.map((icon) => (
                <button
                  key={icon.id}
                  type="button"
                  onClick={() => handleIconSelect(icon.id)}
                  className={`p-3 rounded-lg text-2xl hover:bg-gray-100 transition-all duration-200 ${
                    formData.icon === icon.id
                      ? 'bg-blue-100 ring-2 ring-blue-500'
                      : 'hover:scale-110'
                  }`}
                  title={icon.name}
                >
                  {icon.emoji}
                </button>
              ))}
            </div>

            {formData.icon && (
              <div className="mt-3 p-3 bg-blue-50 rounded-lg flex items-center gap-3">
                <span className="text-2xl">
                  {exerciseIcons.find(icon => icon.id === formData.icon)?.emoji}
                </span>
                <span className="text-sm text-black">
                  Selected: {exerciseIcons.find(icon => icon.id === formData.icon)?.name}
                </span>
              </div>
            )}
          </div>

          {/* Submit Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting || !formData.name || !formData.muscle_group}
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-md hover:shadow-lg"
            >
              {submitting ? 'Adding...' : 'Add Exercise'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}