import { useState, useEffect } from 'react';
import { employees } from '../data/employees.js';
import { PUNCH_TYPES } from '../data/constants.js';
import { getPunchesByDate, savePunch } from '../storage/punchStorage.js';
import { getCurrentTime, getCurrentDate } from '../utils/timeUtils.js';
import { calculateAttendanceSummary, groupPunchesByEmployee } from '../utils/attendanceCalc.js';
import DatePicker from './DatePicker.jsx';
import AttendanceRow from './AttendanceRow.jsx';

const AttendanceSheet = () => {
  const [selectedDate, setSelectedDate] = useState(getCurrentDate());
  const [attendanceData, setAttendanceData] = useState({});

  useEffect(() => {
    loadAttendanceData();
  }, [selectedDate]);

  const loadAttendanceData = () => {
    const punches = getPunchesByDate(selectedDate);
    
    const groupedPunches = groupPunchesByEmployee(punches);
    
    const summaries = {};
    employees.forEach(employee => {
      const employeePunches = groupedPunches[employee.id] || [];
      summaries[employee.id] = calculateAttendanceSummary(employeePunches);
    });
    
    setAttendanceData(summaries);
  };

  const handlePunchIn = (employeeId) => {
    const punch = {
      employeeId,
      date: selectedDate,
      type: PUNCH_TYPES.IN,
      time: getCurrentTime()
    };
    
    savePunch(punch);
    loadAttendanceData();
  };

  const handlePunchOut = (employeeId) => {
    const punch = {
      employeeId,
      date: selectedDate,
      type: PUNCH_TYPES.OUT,
      time: getCurrentTime()
    };
    
    savePunch(punch);
    loadAttendanceData();
  };

  const handleDateChange = (newDate) => {
    setSelectedDate(newDate);
  };

  return (
    <div className="attendance-sheet">
      <div className="sheet-header">
        <h1>Attendance Sheet</h1>
        <DatePicker 
          selectedDate={selectedDate}
          onDateChange={handleDateChange}
        />
      </div>

      <div className="table-container">
        <table className="attendance-table">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Employee Name</th>
              <th>In Time</th>
              <th>Last Out</th>
              <th>Total Working Hours</th>
              <th>Extra/Short Time</th>
              <th>Status</th>
              <th>Punch In</th>
              <th>Punch Out</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(employee => (
              <AttendanceRow
                key={employee.id}
                employee={employee}
                summary={attendanceData[employee.id] || {
                  inTime: null,
                  lastOut: null,
                  totalMinutes: 0,
                  extraMinutes: 0,
                  shortMinutes: 0,
                  status: 'Absent'
                }}
                onPunchIn={handlePunchIn}
                onPunchOut={handlePunchOut}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AttendanceSheet;