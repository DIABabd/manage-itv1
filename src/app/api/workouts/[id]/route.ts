import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/database';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const workoutId = params.id;
    const db = getDatabase();

    const stmt = db.prepare(`
      SELECT
        ws.*,
        e.name as exercise_name,
        w.date,
        w.notes
      FROM workout_sets ws
      JOIN exercises e ON ws.exercise_id = e.id
      JOIN workouts w ON ws.workout_id = w.id
      WHERE ws.workout_id = ?
    `);

    const workoutDetails = stmt.all(workoutId);

    if (workoutDetails.length === 0) {
      return NextResponse.json(
        { error: 'Workout not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(workoutDetails);
  } catch (error) {
    console.error('Error fetching workout details:', error);
    return NextResponse.json(
      { error: 'Failed to fetch workout details' },
      { status: 500 }
    );
  }
}