# Attendance Monitoring Web Application

A simple, spreadsheet-like attendance tracking system for 20-50 employees built with React and localStorage.

## Features

- **Simple Punch System**: Employees can punch IN and OUT multiple times per day
- **Automatic Calculations**: 
  - In Time (first IN of the day)
  - Last Out (last OUT of the day)
  - Total working hours
  - Extra time (over 8 hours)
- **Spreadsheet-like UI**: Clean table interface similar to Google Sheets/Excel
- **Date Selection**: View attendance for any date
- **No Authentication**: Direct access without login requirements

## Project Structure

```
src/
├── data/
│   ├── employees.js          # Static employee list (20 employees)
│   └── constants.js          # Application constants (8-hour workday)
├── storage/
│   └── punchStorage.js       # localStorage operations for punch records
├── utils/
│   ├── timeUtils.js          # Time parsing, formatting, and calculations
│   └── attendanceCalc.js     # Core attendance calculation engine
├── components/
│   ├── AttendanceSheet.jsx   # Main attendance table component
│   ├── AttendanceRow.jsx     # Individual employee row component
│   └── DatePicker.jsx        # Date selection component
├── App.jsx                   # Main application component
└── main.jsx                  # Application entry point
```

## File Responsibilities

### Data Layer
- **employees.js**: Contains static list of 20 employees with ID and name
- **constants.js**: Defines workday duration (8 hours = 480 minutes)

### Storage Layer
- **punchStorage.js**: Handles all localStorage operations
  - `getAllPunches()`: Retrieve all punch records
  - `getPunchesByDate(date)`: Get punches for specific date
  - `savePunch(punch)`: Save new punch record
  - `clearAllPunches()`: Clear all data (for testing)

### Utility Layer
- **timeUtils.js**: Time manipulation functions
  - `getCurrentTime()`: Get current time as HH:MM
  - `getCurrentDate()`: Get current date as YYYY-MM-DD
  - `timeToMinutes()`: Convert HH:MM to minutes since midnight
  - `minutesToTime()`: Convert minutes to HH:MM format
  - `timeDifferenceInMinutes()`: Calculate time difference
  - `formatDuration()`: Format minutes as "X hrs Y mins"

- **attendanceCalc.js**: Core calculation logic
  - `calculateAttendanceSummary()`: Calculate all metrics for an employee
  - `groupPunchesByEmployee()`: Group punch records by employee ID

### Component Layer
- **DatePicker.jsx**: Date selection input with validation
- **AttendanceRow.jsx**: Individual employee row with punch buttons
- **AttendanceSheet.jsx**: Main table component with data management

## Data Model

### Punch Record Structure
Each punch is stored as a simple object:
```javascript
{
  employeeId: "EMP001",
  date: "2026-01-08",        // YYYY-MM-DD format
  type: "IN" | "OUT",        // Punch type
  time: "09:30"              // HH:MM format
}
```

### Calculation Rules

1. **In Time**: Earliest IN punch of the day
2. **Last Out**: Latest OUT punch of the day
3. **Total Hours**: Sum of all valid IN-OUT pairs
   - OUT without previous IN → ignored
   - IN without following OUT → ignored
4. **Extra Time**: Total hours - 8 hours (if positive)
5. **Status**: 
   - Present: Total hours > 0
   - Absent: Total hours = 0

## How Calculations Work

### Punch Pairing Algorithm
1. Sort all punches by time
2. Iterate through sorted punches
3. For each IN punch, find the next OUT punch
4. Calculate working time for each IN-OUT pair
5. Sum all working periods

### Example Calculation
```
Punches: IN 09:00, OUT 12:00, IN 13:00, OUT 18:00
Pairs: (09:00-12:00) + (13:00-18:00)
Total: 3 hours + 5 hours = 8 hours
Extra: 8 - 8 = 0 hours
```

## Installation & Setup

1. **Clone/Download** the project
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start development server**:
   ```bash
   npm run dev
   ```
4. **Open browser** to `http://localhost:5173`

## Usage

1. **Select Date**: Use the date picker to choose attendance date
2. **Punch In/Out**: Click IN/OUT buttons for employees
3. **View Summary**: Table automatically updates with calculations
4. **Change Dates**: Switch dates to view different days

## Technical Notes

- **No Backend**: All data stored in browser localStorage
- **Real-time Updates**: Calculations performed on every punch
- **No Caching**: Summaries recalculated from raw data each time
- **Responsive Design**: Works on desktop and mobile devices
- **Data Persistence**: Data survives browser refresh but not clearing localStorage

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Limitations

- Data stored locally (not shared between devices/browsers)
- No data backup/export functionality
- No user management or permissions
- Maximum recommended: 50 employees for optimal performance