import { NextRequest, NextResponse } from 'next/server';
import { getDatabase, Workout } from '@/lib/database';

export async function GET(request: NextRequest) {
  try {
    const url = new URL(request.url);
    const exerciseId = url.searchParams.get('exerciseId');

    const db = getDatabase();

    if (exerciseId) {
      // Get workouts for specific exercise
      const stmt = db.prepare(`
        SELECT w.*, GROUP_CONCAT(ws.id) as set_ids
        FROM workouts w
        JOIN workout_sets ws ON w.id = ws.workout_id
        WHERE ws.exercise_id = ?
        GROUP BY w.id
        ORDER BY w.date DESC
      `);
      const workouts = stmt.all(exerciseId);

      return NextResponse.json(workouts);
    } else {
      // Get all workouts
      const stmt = db.prepare('SELECT * FROM workouts ORDER BY date DESC');
      const workouts = stmt.all() as Workout[];

      return NextResponse.json(workouts);
    }
  } catch (error) {
    console.error('Error fetching workouts:', error);
    return NextResponse.json(
      { error: 'Failed to fetch workouts' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { exerciseId, date, sets, reps, weight, rpe } = await request.json();

    if (!exerciseId || !date || !sets || !reps || weight === undefined) {
      return NextResponse.json(
        { error: 'Exercise ID, date, sets, reps, and weight are required' },
        { status: 400 }
      );
    }

    const db = getDatabase();

    // Start transaction
    const insertWorkout = db.prepare(`
      INSERT INTO workouts (date, notes)
      VALUES (?, ?)
    `);

    const insertWorkoutSet = db.prepare(`
      INSERT INTO workout_sets (workout_id, exercise_id, sets, reps, weight, rpe)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    const transaction = db.transaction((exerciseId, date, sets, reps, weight, rpe) => {
      const workoutResult = insertWorkout.run(date, null);
      const workoutId = workoutResult.lastInsertRowid;

      const setResult = insertWorkoutSet.run(workoutId, exerciseId, sets, reps, weight, rpe || null);

      return {
        workoutId,
        setId: setResult.lastInsertRowid
      };
    });

    const result = transaction(exerciseId, date, sets, reps, weight, rpe);

    const newWorkoutEntry = {
      id: result.setId,
      workout_id: result.workoutId,
      exercise_id: exerciseId,
      date,
      sets,
      reps,
      weight,
      rpe,
      created_at: new Date().toISOString(),
    };

    return NextResponse.json(newWorkoutEntry, { status: 201 });
  } catch (error: unknown) {
    console.error('Error creating workout:', error);
    return NextResponse.json(
      { error: 'Failed to create workout' },
      { status: 500 }
    );
  }
}