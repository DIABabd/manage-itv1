export type ExerciseIcon = {
  id: string;
  emoji: string;
  name: string;
  category: string;
};

export const exerciseIcons: ExerciseIcon[] = [
  // Upper Chest
  { id: 'incline-press', emoji: '📐', name: 'Incline Press', category: 'upper chest' },
  { id: 'incline-fly', emoji: '🦅', name: 'Incline Fly', category: 'upper chest' },
  { id: 'upper-push', emoji: '⬆️', name: 'Incline Push Up', category: 'upper chest' },

  // Mid Chest
  { id: 'bench-press', emoji: '🏋️', name: 'Bench Press', category: 'mid chest' },
  { id: 'push-up', emoji: '🤸‍♂️', name: 'Push Up', category: 'mid chest' },
  { id: 'chest-fly', emoji: '🦋', name: 'Chest Fly', category: 'mid chest' },
  { id: 'dumbbell-press', emoji: '🏋️‍♀️', name: 'Dumbbell Press', category: 'mid chest' },

  // Lower Chest
  { id: 'decline-press', emoji: '📉', name: 'Decline Press', category: 'lower chest' },
  { id: 'dips', emoji: '⬇️', name: 'Dips', category: 'lower chest' },
  { id: 'decline-fly', emoji: '🔻', name: 'Decline Fly', category: 'lower chest' },

  // Front Deltoids
  { id: 'front-raise', emoji: '🙋‍♂️', name: 'Front Raise', category: 'front deltoids' },
  { id: 'military-press', emoji: '🎖️', name: 'Military Press', category: 'front deltoids' },
  { id: 'overhead-press', emoji: '🙌', name: 'Overhead Press', category: 'front deltoids' },

  // Side Deltoids
  { id: 'lateral-raise', emoji: '🤲', name: 'Lateral Raise', category: 'side deltoids' },
  { id: 'upright-row', emoji: '⬆️', name: 'Upright Row', category: 'side deltoids' },
  { id: 'arnold-press', emoji: '💪', name: 'Arnold Press', category: 'side deltoids' },

  // Rear Deltoids
  { id: 'rear-fly', emoji: '🔙', name: 'Rear Fly', category: 'rear deltoids' },
  { id: 'face-pull', emoji: '👤', name: 'Face Pull', category: 'rear deltoids' },
  { id: 'reverse-fly', emoji: '↩️', name: 'Reverse Fly', category: 'rear deltoids' },

  // Traps
  { id: 'shrug', emoji: '🤷‍♂️', name: 'Shrug', category: 'traps' },
  { id: 'upright-row-trap', emoji: '⬆️', name: 'Upright Row', category: 'traps' },
  { id: 'deadlift-trap', emoji: '⚡', name: 'Deadlift', category: 'traps' },

  // Lateral Head (Triceps)
  { id: 'tricep-extension', emoji: '🔥', name: 'Tricep Extension', category: 'lateral head' },
  { id: 'close-grip-press', emoji: '🤏', name: 'Close Grip Press', category: 'lateral head' },
  { id: 'diamond-pushup', emoji: '💎', name: 'Diamond Push Up', category: 'lateral head' },

  // Long Head (Triceps)
  { id: 'overhead-extension', emoji: '🔝', name: 'Overhead Extension', category: 'long head' },
  { id: 'skull-crusher', emoji: '💀', name: 'Skull Crusher', category: 'long head' },
  { id: 'pullover', emoji: '🔄', name: 'Pullover', category: 'long head' },

  // Medial Head (Triceps)
  { id: 'tricep-kickback', emoji: '🦵', name: 'Tricep Kickback', category: 'medial head' },
  { id: 'reverse-grip', emoji: '🔄', name: 'Reverse Grip', category: 'medial head' },
  { id: 'tricep-dip', emoji: '⬇️', name: 'Tricep Dip', category: 'medial head' },

  // Bicep Short Head
  { id: 'preacher-curl', emoji: '📚', name: 'Preacher Curl', category: 'bicep short head' },
  { id: 'concentration-curl', emoji: '🎯', name: 'Concentration Curl', category: 'bicep short head' },
  { id: 'spider-curl', emoji: '🕷️', name: 'Spider Curl', category: 'bicep short head' },

  // Bicep Long Head
  { id: 'hammer-curl', emoji: '🔨', name: 'Hammer Curl', category: 'bicep long head' },
  { id: 'incline-curl', emoji: '📐', name: 'Incline Curl', category: 'bicep long head' },
  { id: 'drag-curl', emoji: '⬆️', name: 'Drag Curl', category: 'bicep long head' },

  // Brachialis
  { id: 'neutral-grip-curl', emoji: '🤝', name: 'Neutral Grip Curl', category: 'brachialis' },
  { id: 'reverse-curl', emoji: '🔄', name: 'Reverse Curl', category: 'brachialis' },
  { id: 'cross-body-curl', emoji: '↗️', name: 'Cross Body Curl', category: 'brachialis' },

  // Brachioradialis
  { id: 'hammer-curl-brachio', emoji: '🔨', name: 'Hammer Curl', category: 'brachioradialis' },
  { id: 'reverse-curl-brachio', emoji: '🔄', name: 'Reverse Curl', category: 'brachioradialis' },
  { id: 'zottman-curl', emoji: '🌀', name: 'Zottman Curl', category: 'brachioradialis' },

  // Upper Back
  { id: 'pull-up', emoji: '🧗‍♂️', name: 'Pull Up', category: 'upper back' },
  { id: 'face-pull-back', emoji: '👤', name: 'Face Pull', category: 'upper back' },
  { id: 'reverse-fly-back', emoji: '🔙', name: 'Reverse Fly', category: 'upper back' },

  // Lower Back
  { id: 'deadlift', emoji: '⚡', name: 'Deadlift', category: 'lower back' },
  { id: 'good-morning', emoji: '🌅', name: 'Good Morning', category: 'lower back' },
  { id: 'hyperextension', emoji: '📈', name: 'Hyperextension', category: 'lower back' },

  // Upper Lats
  { id: 'wide-grip-pullup', emoji: '🌊', name: 'Wide Grip Pull Up', category: 'upper lats' },
  { id: 'lat-pulldown', emoji: '⬇️', name: 'Lat Pulldown', category: 'upper lats' },
  { id: 'straight-arm-pulldown', emoji: '📏', name: 'Straight Arm Pulldown', category: 'upper lats' },

  // Lower Lats
  { id: 'close-grip-pulldown', emoji: '🤏', name: 'Close Grip Pulldown', category: 'lower lats' },
  { id: 'cable-row', emoji: '🚣‍♂️', name: 'Cable Row', category: 'lower lats' },
  { id: 'v-bar-pulldown', emoji: '📐', name: 'V-Bar Pulldown', category: 'lower lats' },

  // Quadriceps
  { id: 'squat', emoji: '🏃‍♂️', name: 'Squat', category: 'quadriceps' },
  { id: 'leg-press', emoji: '🦵', name: 'Leg Press', category: 'quadriceps' },
  { id: 'leg-extension', emoji: '📏', name: 'Leg Extension', category: 'quadriceps' },
  { id: 'lunge', emoji: '🤺', name: 'Lunge', category: 'quadriceps' },

  // Hamstrings
  { id: 'rdl', emoji: '📐', name: 'Romanian Deadlift', category: 'hamstrings' },
  { id: 'leg-curl', emoji: '🌀', name: 'Leg Curl', category: 'hamstrings' },
  { id: 'stiff-deadlift', emoji: '📏', name: 'Stiff Leg Deadlift', category: 'hamstrings' },

  // Glutes
  { id: 'hip-thrust', emoji: '🍑', name: 'Hip Thrust', category: 'glutes' },
  { id: 'glute-bridge', emoji: '🌉', name: 'Glute Bridge', category: 'glutes' },
  { id: 'bulgarian-split', emoji: '🇧🇬', name: 'Bulgarian Split Squat', category: 'glutes' },

  // Calves
  { id: 'calf-raise', emoji: '🦶', name: 'Calf Raise', category: 'calves' },
  { id: 'seated-calf-raise', emoji: '🪑', name: 'Seated Calf Raise', category: 'calves' },
  { id: 'donkey-calf-raise', emoji: '🐴', name: 'Donkey Calf Raise', category: 'calves' },

  // Upper Abs
  { id: 'crunch', emoji: '🌀', name: 'Crunch', category: 'upper abs' },
  { id: 'sit-up', emoji: '⬆️', name: 'Sit Up', category: 'upper abs' },
  { id: 'cable-crunch', emoji: '🔌', name: 'Cable Crunch', category: 'upper abs' },

  // Lower Abs
  { id: 'leg-raise', emoji: '🦵', name: 'Leg Raise', category: 'lower abs' },
  { id: 'reverse-crunch', emoji: '🔄', name: 'Reverse Crunch', category: 'lower abs' },
  { id: 'knee-raise', emoji: '🦴', name: 'Knee Raise', category: 'lower abs' },

  // Obliques
  { id: 'side-plank', emoji: '📐', name: 'Side Plank', category: 'obliques' },
  { id: 'russian-twist', emoji: '🌪️', name: 'Russian Twist', category: 'obliques' },
  { id: 'wood-chop', emoji: '🪓', name: 'Wood Chop', category: 'obliques' },

  // Generic
  { id: 'weight', emoji: '⚖️', name: 'Weight', category: 'generic' },
  { id: 'strength', emoji: '💪', name: 'Strength', category: 'generic' },
  { id: 'fitness', emoji: '🏃‍♀️', name: 'Fitness', category: 'generic' },
  { id: 'gym', emoji: '🏋️‍♂️', name: 'Gym', category: 'generic' },
];

export const muscleGroups = [
  'upper chest',
  'mid chest',
  'lower chest',
  'front deltoids',
  'side deltoids',
  'rear deltoids',
  'traps',
  'lateral head',
  'long head',
  'medial head',
  'bicep short head',
  'bicep long head',
  'brachialis',
  'brachioradialis',
  'upper back',
  'lower back',
  'upper lats',
  'lower lats',
  'quadriceps',
  'hamstrings',
  'glutes',
  'calves',
  'upper abs',
  'lower abs',
  'obliques',
  'generic'
];

export const getIconsByCategory = (category: string): ExerciseIcon[] => {
  return exerciseIcons.filter(icon => icon.category === category);
};

export const getIconById = (id: string): ExerciseIcon | undefined => {
  return exerciseIcons.find(icon => icon.id === id);
};