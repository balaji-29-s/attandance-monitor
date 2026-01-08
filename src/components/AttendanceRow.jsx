import { formatDuration, formatExtraShortTime } from '../utils/timeUtils.js';

const AttendanceRow = ({ 
  employee, 
  summary, 
  onPunchIn, 
  onPunchOut 
}) => {
  const handlePunchIn = () => {
    onPunchIn(employee.id);
  };

  const handlePunchOut = () => {
    onPunchOut(employee.id);
  };

  return (
    <tr className="attendance-row">
      <td className="employee-id">{employee.id}</td>
      <td className="employee-name">{employee.name}</td>
      <td className="in-time">{summary.inTime || '-'}</td>
      <td className="last-out">{summary.lastOut || '-'}</td>
      <td className="total-hours">{formatDuration(summary.totalMinutes)}</td>
      <td className="extra-time">
        {summary.totalMinutes > 0 ? formatExtraShortTime(summary.extraMinutes, summary.shortMinutes) : '-'}
      </td>
      <td className={`status ${summary.status.toLowerCase()}`}>
        {summary.status}
      </td>
      <td className="punch-buttons">
        <button 
          onClick={handlePunchIn}
          className="punch-btn in-btn"
          type="button"
        >
          IN
        </button>
      </td>
      <td className="punch-buttons">
        <button 
          onClick={handlePunchOut}
          className="punch-btn out-btn"
          type="button"
        >
          OUT
        </button>
      </td>
    </tr>
  );
};

export default AttendanceRow;