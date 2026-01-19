export interface TimeLeft {
  months: number;
  weeks: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalDays: number;
}

export function calculateTimeLeft(targetDate: Date): TimeLeft {
  const now = new Date();
  const difference = targetDate.getTime() - now.getTime();
  
  if (difference > 0) {
    // Calculate total days first
    const totalDays = Math.floor(difference / (1000 * 60 * 60 * 24));
    
    // Calculate months based on the difference in months between dates
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    const targetYear = targetDate.getFullYear();
    const targetMonth = targetDate.getMonth();
    
    let months = (targetYear - currentYear) * 12 + (targetMonth - currentMonth);
    
    // Adjust months if the day of month is less than the target day
    if (now.getDate() > targetDate.getDate()) {
      months--;
    }
    
    // Calculate remaining days after accounting for months
    const dateAfterMonths = new Date(now);
    dateAfterMonths.setMonth(dateAfterMonths.getMonth() + months);
    const remainingDaysAfterMonths = Math.floor((targetDate.getTime() - dateAfterMonths.getTime()) / (1000 * 60 * 60 * 24));
    
    // Calculate weeks from remaining days
    const weeks = Math.floor(remainingDaysAfterMonths / 7);
    
    // Calculate remaining days after accounting for weeks
    const days = remainingDaysAfterMonths % 7;
    
    return {
      months,
      weeks,
      days,
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      totalDays,
    };
  }
  
  return {
    months: 0,
    weeks: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    totalDays: 0,
  };
}

export function formatNumber(num: number): string {
  return num.toString().padStart(2, '0');
}