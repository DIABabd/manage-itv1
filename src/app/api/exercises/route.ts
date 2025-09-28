import { NextRequest, NextResponse } from 'next/server';
import { getDatabase, Exercise } from '@/lib/database';

export async function GET() {
  try {
    const db = getDatabase();
    const stmt = db.prepare('SELECT * FROM exercises ORDER BY created_at DESC');
    const exercises = stmt.all() as Exercise[];

    return NextResponse.json(exercises);
  } catch (error) {
    console.error('Error fetching exercises:', error);
    return NextResponse.json(
      { error: 'Failed to fetch exercises' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, muscle_group, icon } = await request.json();

    if (!name || !muscle_group) {
      return NextResponse.json(
        { error: 'Name and muscle group are required' },
        { status: 400 }
      );
    }

    const db = getDatabase();
    const stmt = db.prepare(`
      INSERT INTO exercises (name, muscle_group, icon)
      VALUES (?, ?, ?)
    `);

    const result = stmt.run(name, muscle_group, icon || null);

    const newExercise: Exercise = {
      id: result.lastInsertRowid as number,
      name,
      muscle_group,
      icon,
      created_at: new Date().toISOString(),
    };

    return NextResponse.json(newExercise, { status: 201 });
  } catch (error: unknown) {
    console.error('Error creating exercise:', error);

    if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      return NextResponse.json(
        { error: 'Exercise with this name already exists' },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to create exercise' },
      { status: 500 }
    );
  }
}