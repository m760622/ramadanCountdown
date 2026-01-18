import { DateConfig } from './types';

// Target: Ramadan Start (Feb 18, 2026)
// Start Progress: 1 Rajab 1447 (Dec 21, 2025)

export const CONFIG: DateConfig = {
  // Month is 0-indexed in JS Date (0 = Jan, 11 = Dec)
  startDate: new Date(2025, 11, 21, 0, 0, 0), // Dec 21, 2025
  targetDate: new Date(2026, 1, 18, 0, 0, 0), // Feb 18, 2026
};
