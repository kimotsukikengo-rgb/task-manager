import { useState, useEffect } from 'react';

interface CountdownProps {
  dueDate: string;
  dueTime?: string;
  completed: boolean;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
}

function calculateTimeLeft(dueDate: string, dueTime?: string): TimeLeft {
  const targetDate = new Date(dueDate);
  if (dueTime) {
    const [hours, minutes] = dueTime.split(':').map(Number);
    targetDate.setHours(hours, minutes, 0, 0);
  } else {
    targetDate.setHours(23, 59, 59, 999);
  }

  const now = new Date();
  const difference = targetDate.getTime() - now.getTime();

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, total: difference };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    total: difference,
  };
}

export function Countdown({ dueDate, dueTime, completed }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(dueDate, dueTime));

  useEffect(() => {
    if (completed) return;

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(dueDate, dueTime));
    }, 1000);

    return () => clearInterval(timer);
  }, [dueDate, dueTime, completed]);

  if (completed) {
    return null;
  }

  const isOverdue = timeLeft.total < 0;
  const isUrgent = !isOverdue && timeLeft.days === 0 && timeLeft.hours < 3;
  const isWarning = !isOverdue && !isUrgent && timeLeft.days === 0;

  if (isOverdue) {
    return (
      <div className="inline-flex items-center gap-1 px-2 py-1 bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300 rounded-lg text-xs font-medium animate-pulse">
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        期限切れ
      </div>
    );
  }

  const bgColor = isUrgent
    ? 'bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300'
    : isWarning
    ? 'bg-yellow-100 dark:bg-yellow-900/50 text-yellow-700 dark:text-yellow-300'
    : 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300';

  return (
    <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs font-mono ${bgColor}`}>
      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      {timeLeft.days > 0 && (
        <span>{timeLeft.days}日</span>
      )}
      <span>
        {String(timeLeft.hours).padStart(2, '0')}:
        {String(timeLeft.minutes).padStart(2, '0')}:
        {String(timeLeft.seconds).padStart(2, '0')}
      </span>
    </div>
  );
}
