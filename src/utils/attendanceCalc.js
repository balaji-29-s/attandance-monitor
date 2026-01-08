import { timeToMinutes, timeDifferenceInMinutes } from './timeUtils.js';
import { WORKDAY_MINUTES } from '../data/constants.js';

export const calculateAttendanceSummary = (punches) => {
  const sortedPunches = [...punches].sort((a, b) => 
    timeToMinutes(a.time) - timeToMinutes(b.time)
  );

  const summary = {
    inTime: null,
    lastOut: null,
    totalMinutes: 0,
    extraMinutes: 0,
    shortMinutes: 0,
    status: 'Absent'
  };

  if (sortedPunches.length === 0) {
    return summary;
  }

  const inPunches = sortedPunches.filter(p => p.type === 'IN');
  const outPunches = sortedPunches.filter(p => p.type === 'OUT');

  if (inPunches.length > 0) {
    summary.inTime = inPunches[0].time;
  }

  if (outPunches.length > 0) {
    summary.lastOut = outPunches[outPunches.length - 1].time;
  }

  summary.totalMinutes = calculateTotalWorkingMinutes(sortedPunches);

  if (summary.totalMinutes > WORKDAY_MINUTES) {
    summary.extraMinutes = summary.totalMinutes - WORKDAY_MINUTES;
    summary.shortMinutes = 0;
  } else if (summary.totalMinutes < WORKDAY_MINUTES) {
    summary.extraMinutes = 0;
    summary.shortMinutes = WORKDAY_MINUTES - summary.totalMinutes;
  } else {
    summary.extraMinutes = 0;
    summary.shortMinutes = 0;
  }

  summary.status = summary.totalMinutes > 0 ? 'Present' : 'Absent';

  return summary;
};

const calculateTotalWorkingMinutes = (sortedPunches) => {
  let totalMinutes = 0;
  let currentInTime = null;

  for (const punch of sortedPunches) {
    if (punch.type === 'IN') {
      currentInTime = punch.time;
    } else if (punch.type === 'OUT' && currentInTime) {
      const workingMinutes = timeDifferenceInMinutes(currentInTime, punch.time);
      totalMinutes += workingMinutes;
      currentInTime = null;
    }
  }

  return totalMinutes;
};

export const groupPunchesByEmployee = (punches) => {
  return punches.reduce((groups, punch) => {
    if (!groups[punch.employeeId]) {
      groups[punch.employeeId] = [];
    }
    groups[punch.employeeId].push(punch);
    return groups;
  }, {});
};