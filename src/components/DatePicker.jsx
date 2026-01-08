import { getCurrentDate } from '../utils/timeUtils.js';

const DatePicker = ({ selectedDate, onDateChange }) => {
  return (
    <div className="date-picker">
      <label htmlFor="attendance-date" className="date-label">
        Attendance Date:
      </label>
      <input
        id="attendance-date"
        type="date"
        value={selectedDate}
        onChange={(e) => onDateChange(e.target.value)}
        max={getCurrentDate()}
        className="date-input"
      />
    </div>
  );
};

export default DatePicker;