import { format, addDays, startOfDay, getDay } from 'date-fns';
import { env } from './env.server';

/**
 * Get the next occurrence of a specific weekday
 * @param targetWeekday - Day of week (0=Sunday, 1=Monday, ..., 6=Saturday)
 * @param fromDate - Starting date (defaults to today)
 * @returns Date of the next occurrence of that weekday
 */
export function getNextWeekday(targetWeekday: number, fromDate: Date = new Date()): Date {
  const start = startOfDay(fromDate);
  const currentWeekday = getDay(start);
  
  // Calculate days until target weekday
  let daysToAdd = targetWeekday - currentWeekday;
  
  // If the target day has already passed this week, or it's today but past signup time,
  // move to next week's occurrence
  if (daysToAdd <= 0) {
    daysToAdd += 7;
  }
  
  return addDays(start, daysToAdd);
}

/**
 * Get the sheet title for the next session
 * Uses the configured SESSION_WEEKDAY from environment
 */
export function getWeekSheetTitle(): string {
  const sessionWeekday = env.SESSION_WEEKDAY || 3; // Default to Wednesday
  
  const nextSession = getNextWeekday(sessionWeekday);
  
  // Format as "Wed Jan 15, 2025"
  return format(nextSession, 'EEE MMM dd, yyyy');
}

/**
 * Format a datetime for spreadsheet timestamp
 */
export function formatDateTime(date: Date = new Date()): string {
  return format(date, 'yyyy-MM-dd HH:mm:ss');
}

/**
 * Get a human-readable weekday name
 */
export function getWeekdayName(weekday: number): string {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return days[weekday] || 'Wednesday';
}