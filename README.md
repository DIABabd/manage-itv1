# Manage It - Personal Life Management App

A simple, private, and modular web application for managing different aspects of your personal life. Built with Next.js, TypeScript, and SQLite for complete local control and privacy.

## Features

### ✅ Weight Tracking (Implemented)
- Log daily weight with optional notes
- View weight trends with interactive charts
- Circular progress diagram showing current status
- Export data to CSV format
- Full history tracking with recent entries view

### 🚧 Gym Tracking (Coming Soon)
- Log workouts with exercises, sets, reps, and weight
- Track RPE (Rate of Perceived Exertion)
- Reuse exercises from a built-in database
- View personal records and basic statistics
- Workout templates and progress tracking

### 🚧 Salary Management (Coming Soon)
- Track multiple income sources
- Envelope budgeting system
- Log and categorize expenses
- Monthly spending summaries
- Budget vs actual analysis

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Database**: SQLite with better-sqlite3
- **Charts**: Chart.js with react-chartjs-2
- **Styling**: Tailwind CSS for responsive, mobile-first design

## Installation & Setup

### Prerequisites
- Node.js (version 18 or higher)
- npm, yarn, pnpm, or bun

### Quick Start

1. **Clone and Install**
   ```bash
   git clone <your-repo-url>
   cd manage-it
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   ```
   http://localhost:3000
   ```

### First Time Setup

The application will automatically:
- Create a `data/` directory in the project root
- Initialize the SQLite database with all required tables
- Set up the database schema for all modules

No additional configuration is required!

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── weight/          # Weight tracking API endpoints
│   ├── weight/              # Weight tracking pages
│   ├── gym/                 # Gym tracking pages (placeholder)
│   ├── salary/              # Salary management pages (placeholder)
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Homepage with tool cards
├── components/
│   ├── WeightChart.tsx      # Line chart for weight trends
│   └── WeightSummary.tsx    # Circular progress diagram
└── lib/
    └── database.ts          # Database setup and types
```

## Data Storage & Privacy

- **Local Storage**: All data is stored locally in SQLite database
- **No Cloud Sync**: Data never leaves your device
- **File Location**: `data/manage-it.db` in project root
- **Privacy First**: Complete control over your personal data

## Backup & Data Management

### Manual Backup
```bash
# Copy the database file
cp data/manage-it.db backups/manage-it-$(date +%Y%m%d).db
```

### Automated Backup Script (Optional)
Create a backup script:
```bash
#!/bin/bash
# backup.sh
BACKUP_DIR="./backups"
DATE=$(date +%Y%m%d_%H%M%S)
mkdir -p $BACKUP_DIR
cp data/manage-it.db "$BACKUP_DIR/manage-it-$DATE.db"
echo "Backup created: $BACKUP_DIR/manage-it-$DATE.db"
```

### Restore from Backup
```bash
# Stop the application first, then:
cp backups/manage-it-YYYYMMDD.db data/manage-it.db
```

### Data Export
- **Weight Data**: Use the built-in CSV export feature in the Weight Tracking page
- **Full Database**: Copy the `data/manage-it.db` file directly

## Available Commands

```bash
# Development
npm run dev          # Start development server with hot reload

# Production
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint for code quality checks
```

## API Endpoints

### Weight Tracking
- `GET /api/weight` - Fetch all weight entries
- `POST /api/weight` - Create new weight entry
- `GET /api/weight/export` - Export weight data as CSV

### Future Endpoints (Planned)
- `GET/POST /api/exercises` - Exercise database management
- `GET/POST /api/workouts` - Workout tracking
- `GET/POST /api/income` - Income tracking
- `GET/POST /api/expenses` - Expense management
- `GET/POST /api/envelopes` - Budget envelope management

## Mobile Support

- Responsive design optimized for mobile devices
- Touch-friendly interface with large tap targets
- Fast loading with minimal dependencies
- Works offline (data is local)

## Customization & Extension

### Adding New Tools
1. Create a new page in `src/app/[tool-name]/`
2. Add API routes in `src/app/api/[tool-name]/`
3. Update the homepage (`src/app/page.tsx`) to include the new tool card
4. Add database tables in `src/lib/database.ts`

### Styling
- Tailwind CSS classes can be customized in `tailwind.config.js`
- Color scheme and component styles are easily adjustable
- Mobile-first responsive design patterns are established

## Troubleshooting

### Database Issues
```bash
# If database gets corrupted, delete and restart:
rm data/manage-it.db
npm run dev  # Will recreate the database
```

### Module Not Found Errors
```bash
# Clear node_modules and reinstall:
rm -rf node_modules package-lock.json
npm install
```

### Port Already in Use
```bash
# Use a different port:
npm run dev -- -p 3001
```

## Contributing

This is a personal project template, but you can:
1. Fork the repository
2. Add new tracking modules
3. Improve existing features
4. Submit pull requests

## License

This project is for personal use. Modify and distribute as needed for your own life management needs.
