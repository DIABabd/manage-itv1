import { NextResponse } from 'next/server';
import { getDatabase, WeightEntry } from '@/lib/database';

export async function GET() {
  try {
    const db = getDatabase();
    const stmt = db.prepare('SELECT date, weight, note FROM weight_entries ORDER BY date ASC');
    const entries = stmt.all() as WeightEntry[];

    let csv = 'Date,Weight,Note\n';
    entries.forEach(entry => {
      const note = entry.note ? `"${entry.note.replace(/"/g, '""')}"` : '';
      csv += `${entry.date},${entry.weight},${note}\n`;
    });

    return new NextResponse(csv, {
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': 'attachment; filename="weight-data.csv"',
      },
    });
  } catch (error) {
    console.error('Error exporting weight data:', error);
    return NextResponse.json(
      { error: 'Failed to export weight data' },
      { status: 500 }
    );
  }
}