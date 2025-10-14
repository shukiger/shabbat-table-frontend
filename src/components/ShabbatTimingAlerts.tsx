'use client';

import { useState, useEffect } from 'react';
import { 
  ClockIcon, 
  ExclamationTriangleIcon, 
  CheckCircleIcon,
  CalendarIcon,
  BellIcon
} from '@heroicons/react/24/outline';

interface ShabbatTiming {
  startTime: string;
  endTime: string;
  cutoffTime: string;
  date: string;
}

interface HolidayInfo {
  name: string;
  date: string;
  type: 'major' | 'minor';
  description: string;
}

export default function ShabbatTimingAlerts() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [shabbatInfo, setShabbatInfo] = useState<ShabbatTiming | null>(null);
  const [upcomingHolidays, setUpcomingHolidays] = useState<HolidayInfo[]>([]);
  const [showAlerts, setShowAlerts] = useState(true);

  // Mock Shabbat timing data
  useEffect(() => {
    const mockShabbatInfo: ShabbatTiming = {
      startTime: '18:30',
      endTime: '19:45',
      cutoffTime: '17:00',
      date: '2024-01-27'
    };

    const mockHolidays: HolidayInfo[] = [
      {
        name: 'Tu B\'Shvat',
        date: '2024-01-25',
        type: 'minor',
        description: 'New Year for Trees - Special fruit and nut dishes available'
      },
      {
        name: 'Purim',
        date: '2024-03-24',
        type: 'major',
        description: 'Festival of Lots - Special Purim meals and mishloach manot'
      },
      {
        name: 'Passover',
        date: '2024-04-23',
        type: 'major',
        description: 'Festival of Freedom - Special Passover menus and Seder meals'
      }
    ];

    setShabbatInfo(mockShabbatInfo);
    setUpcomingHolidays(mockHolidays);
  }, []);

  // Update current time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const getTimeUntil = (targetTime: string, targetDate: string) => {
    const target = new Date(`${targetDate}T${targetTime}`);
    const diff = target.getTime() - currentTime.getTime();

    if (diff <= 0) return null;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    return { days, hours, minutes, seconds };
  };

  const getShabbatStatus = () => {
    if (!shabbatInfo) return 'loading';

    const now = currentTime;
    const shabbatStart = new Date(`${shabbatInfo.date}T${shabbatInfo.startTime}`);
    const shabbatEnd = new Date(`${shabbatInfo.date}T${shabbatInfo.endTime}`);
    const cutoff = new Date(`${shabbatInfo.date}T${shabbatInfo.cutoffTime}`);

    if (now >= shabbatStart && now <= shabbatEnd) {
      return 'shabbat';
    } else if (now >= cutoff && now < shabbatStart) {
      return 'cutoff';
    } else if (now < cutoff) {
      return 'ordering';
    } else {
      return 'after';
    }
  };

  const getStatusMessage = () => {
    const status = getShabbatStatus();
    
    switch (status) {
      case 'shabbat':
        return {
          title: 'Shabbat Shalom! 🕯️',
          message: 'Shabbat is here. Enjoy your meals and rest.',
          type: 'success',
          urgent: false
        };
      case 'cutoff':
        return {
          title: 'Ordering Closed ⏰',
          message: 'Shabbat orders are now closed. See you next week!',
          type: 'warning',
          urgent: true
        };
      case 'ordering':
        const timeUntilCutoff = getTimeUntil(shabbatInfo!.cutoffTime, shabbatInfo!.date);
        if (timeUntilCutoff && timeUntilCutoff.hours < 2) {
          return {
            title: 'Last Chance to Order! 🚨',
            message: `Only ${timeUntilCutoff.hours}h ${timeUntilCutoff.minutes}m until Shabbat cutoff`,
            type: 'error',
            urgent: true
          };
        }
        return {
          title: 'Order for Shabbat 📝',
          message: 'Place your Shabbat orders before the cutoff time.',
          type: 'info',
          urgent: false
        };
      case 'after':
        return {
          title: 'Shabbat Ended 🌅',
          message: 'Shabbat has ended. New orders will be available soon.',
          type: 'info',
          urgent: false
        };
      default:
        return {
          title: 'Loading...',
          message: '',
          type: 'info',
          urgent: false
        };
    }
  };

  const getStatusIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircleIcon className="h-6 w-6 text-green-500" />;
      case 'warning':
        return <ExclamationTriangleIcon className="h-6 w-6 text-yellow-500" />;
      case 'error':
        return <ExclamationTriangleIcon className="h-6 w-6 text-red-500" />;
      default:
        return <ClockIcon className="h-6 w-6 text-blue-500" />;
    }
  };

  const getStatusBg = (type: string) => {
    switch (type) {
      case 'success':
        return 'bg-green-50 border-green-200';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200';
      case 'error':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-blue-50 border-blue-200';
    }
  };

  const formatCountdown = (timeUntil: any) => {
    if (!timeUntil) return '00:00:00';
    
    const { days, hours, minutes, seconds } = timeUntil;
    if (days > 0) {
      return `${days}d ${hours}h ${minutes}m`;
    }
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const getNextHoliday = () => {
    const now = new Date();
    return upcomingHolidays.find(holiday => new Date(holiday.date) > now);
  };

  const nextHoliday = getNextHoliday();
  const statusInfo = getStatusMessage();
  const timeUntilCutoff = shabbatInfo ? getTimeUntil(shabbatInfo.cutoffTime, shabbatInfo.date) : null;

  if (!showAlerts) {
    return (
      <button
        onClick={() => setShowAlerts(true)}
        className="fixed bottom-4 right-4 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-colors z-50"
      >
        <BellIcon className="h-6 w-6" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 w-80 z-50">
      {/* Main Alert */}
      <div className={`mb-3 p-4 rounded-lg border ${getStatusBg(statusInfo.type)} shadow-lg`}>
        <div className="flex items-start space-x-3">
          {getStatusIcon(statusInfo.type)}
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-gray-900 mb-1">
              {statusInfo.title}
            </h3>
            <p className="text-sm text-gray-600 mb-2">
              {statusInfo.message}
            </p>
            {timeUntilCutoff && statusInfo.urgent && (
              <div className="bg-white bg-opacity-50 rounded p-2">
                <div className="text-center">
                  <div className="text-lg font-mono font-bold text-red-600">
                    {formatCountdown(timeUntilCutoff)}
                  </div>
                  <div className="text-xs text-gray-600">until cutoff</div>
                </div>
              </div>
            )}
          </div>
          <button
            onClick={() => setShowAlerts(false)}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>
      </div>

      {/* Holiday Alert */}
      {nextHoliday && (
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 shadow-lg">
          <div className="flex items-start space-x-3">
            <CalendarIcon className="h-5 w-5 text-purple-500 mt-0.5" />
            <div className="flex-1">
              <h4 className="text-sm font-semibold text-gray-900 mb-1">
                Upcoming: {nextHoliday.name}
              </h4>
              <p className="text-sm text-gray-600 mb-2">
                {nextHoliday.description}
              </p>
              <div className="text-xs text-purple-600 font-medium">
                {new Date(nextHoliday.date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Shabbat Times */}
      {shabbatInfo && (
        <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-lg mt-3">
          <h4 className="text-sm font-semibold text-gray-900 mb-3">This Week's Shabbat Times</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Start:</span>
              <span className="font-medium">{shabbatInfo.startTime}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">End:</span>
              <span className="font-medium">{shabbatInfo.endTime}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Order Cutoff:</span>
              <span className="font-medium text-red-600">{shabbatInfo.cutoffTime}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


