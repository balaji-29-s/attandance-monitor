const STORAGE_KEY = 'attendance_punches';

export const getAllPunches = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading punches from localStorage:', error);
    return [];
  }
};

export const getPunchesByDate = (date) => {
  const allPunches = getAllPunches();
  return allPunches.filter(punch => punch.date === date);
};

export const savePunch = (punch) => {
  try {
    const allPunches = getAllPunches();
    allPunches.push(punch);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allPunches));
  } catch (error) {
    console.error('Error saving punch to localStorage:', error);
  }
};

export const clearAllPunches = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing punches from localStorage:', error);
  }
};