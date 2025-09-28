import { NextRequest, NextResponse } from 'next/server';
import { getDatabase, WeightEntry } from '@/lib/database';

export async function GET() {
  try {
    const db = getDatabase();
    const stmt = db.prepare('SELECT * FROM weight_entries ORDER BY date DESC');
    const entries = stmt.all() as WeightEntry[];

    return NextResponse.json(entries);
  } catch (error) {
    console.error('Error fetching weight entries:', error);
    return NextResponse.json(
      { error: 'Failed to fetch weight entries' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { date, weight, note } = await request.json();

    if (!date || !weight) {
      return NextResponse.json(
        { error: 'Date and weight are required' },
        { status: 400 }
      );
    }

    const db = getDatabase();
    const stmt = db.prepare(`
      INSERT INTO weight_entries (date, weight, note)
      VALUES (?, ?, ?)
    `);

    const result = stmt.run(date, weight, note || null);

    const newEntry: WeightEntry = {
      id: result.lastInsertRowid as number,
      date,
      weight,
      note,
      created_at: new Date().toISOString(),
    };

    return NextResponse.json(newEntry, { status: 201 });
  } catch (error: unknown) {
    console.error('Error creating weight entry:', error);

    if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      return NextResponse.json(
        { error: 'Weight entry for this date already exists' },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to create weight entry' },
      { status: 500 }
    );
  }
}