export const getCurrentTime = () => {
  const now = new Date();
  return now.toTimeString().slice(0, 5);
};

export const getCurrentDate = () => {
  const now = new Date();
  return now.toISOString().split('T')[0];
};

export const timeToMinutes = (timeStr) => {
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + minutes;
};

export const minutesToTime = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
};

export const timeDifferenceInMinutes = (startTime, endTime) => {
  const startMinutes = timeToMinutes(startTime);
  const endMinutes = timeToMinutes(endTime);
  
  if (endMinutes < startMinutes) {
    return (24 * 60) - startMinutes + endMinutes;
  }
  
  return endMinutes - startMinutes;
};

export const formatDuration = (totalMinutes) => {
  if (totalMinutes === 0) return '0 hrs';
  
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  
  if (minutes === 0) {
    return `${hours} hrs`;
  }
  
  return `${hours} hrs ${minutes} mins`;
};

export const formatExtraShortTime = (extraMinutes, shortMinutes) => {
  if (extraMinutes === 0 && shortMinutes === 0) {
    return '0h 0m';
  }
  
  if (extraMinutes > 0) {
    const hours = Math.floor(extraMinutes / 60);
    const minutes = extraMinutes % 60;
    return `+${hours}h ${minutes}m`;
  }
  
  if (shortMinutes > 0) {
    const hours = Math.floor(shortMinutes / 60);
    const minutes = shortMinutes % 60;
    return `-${hours}h ${minutes}m`;
  }
  
  return '0h 0m';
};