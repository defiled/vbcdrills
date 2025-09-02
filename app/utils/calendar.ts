import { format, setHours, setMinutes } from 'date-fns';
import { getNextWeekday } from './dates';
import { env } from './env.server';
import { siteConfig, getFullLocation } from '../config/site';

interface CalendarEvent {
  title: string;
  description: string;
  location: string;
  startTime: Date;
  endTime: Date;
  recurrence?: string;
  weekday?: string;
}

export function getNextSessionDrill(): { start: Date; end: Date; weekday: string } {
  const sessionWeekday = env.SESSION_WEEKDAY || 3; // Default to Wednesday
  
  // Get next occurrence of the session day at 6 PM
  let start = getNextWeekday(sessionWeekday);
  start = setHours(start, 18);
  start = setMinutes(start, 0);
  
  // End at 9 PM
  let end = setHours(start, 21);
  end = setMinutes(end, 0);
  
  // Get weekday abbreviation for calendar recurrence rules
  const weekdayMap: { [key: number]: string } = {
    0: 'SU',
    1: 'MO', 
    2: 'TU',
    3: 'WE',
    4: 'TH',
    5: 'FR',
    6: 'SA'
  };
  
  return { start, end, weekday: weekdayMap[sessionWeekday] || 'WE' };
}

// Keep the old function name for backward compatibility, but use the new logic
export function getNextWednesdayDrill(): { start: Date; end: Date } {
  const { start, end } = getNextSessionDrill();
  return { start, end };
}

export function generateICSFile(event: CalendarEvent): string {
  const formatDate = (date: Date) => {
    return format(date, "yyyyMMdd'T'HHmmss");
  };
  
  const uid = `${Date.now()}@volleyballdrills.com`;
  const dtstamp = formatDate(new Date());
  const dtstart = formatDate(event.startTime);
  const dtend = formatDate(event.endTime);
  
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Volleyball Drills//EN',
    'METHOD:REQUEST',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${dtstamp}`,
    `DTSTART:${dtstart}`,
    `DTEND:${dtend}`,
    `SUMMARY:${event.title}`,
    `DESCRIPTION:${event.description.replace(/\n/g, '\\n')}`,
    `LOCATION:${event.location}`,
    `RRULE:FREQ=WEEKLY;BYDAY=${event.weekday || 'WE'}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');
  
  return icsContent;
}

export function getCalendarLinks() {
  const { start, end, weekday } = getNextSessionDrill();
  
  const event = {
    title: siteConfig.eventName,
    details: `Professional volleyball coaching session. All skill levels welcome. Pre-registration saves ${siteConfig.pricing.currency}${siteConfig.pricing.walkIn - siteConfig.pricing.preRegister}!`,
    location: getFullLocation(),
    startTime: format(start, "yyyyMMdd'T'HHmmss"),
    endTime: format(end, "yyyyMMdd'T'HHmmss"),
  };
  
  // Google Calendar link
  const googleParams = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    details: event.details,
    location: event.location,
    dates: `${event.startTime}/${event.endTime}`,
    recur: `RRULE:FREQ=WEEKLY;BYDAY=${weekday}`
  });
  const googleCalendarUrl = `https://calendar.google.com/calendar/render?${googleParams.toString()}`;
  
  // Outlook Web link
  const outlookParams = new URLSearchParams({
    path: '/calendar/action/compose',
    rru: 'addevent',
    subject: event.title,
    body: event.details,
    location: event.location,
    startdt: event.startTime,
    enddt: event.endTime,
  });
  const outlookUrl = `https://outlook.live.com/calendar/0/deeplink/compose?${outlookParams.toString()}`;
  
  // Office 365 link
  const office365Params = new URLSearchParams({
    path: '/calendar/action/compose',
    rru: 'addevent',
    subject: event.title,
    body: event.details,
    location: event.location,
    startdt: event.startTime,
    enddt: event.endTime,
  });
  const office365Url = `https://outlook.office.com/calendar/0/deeplink/compose?${office365Params.toString()}`;
  
  return {
    google: googleCalendarUrl,
    outlook: outlookUrl,
    office365: office365Url,
    icsContent: generateICSFile({
      title: event.title,
      description: event.details,
      location: event.location,
      startTime: start,
      endTime: end,
      recurrence: 'WEEKLY',
      weekday: weekday
    })
  };
}

export function createICSDownloadLink(icsContent: string): string {
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  return URL.createObjectURL(blob);
}