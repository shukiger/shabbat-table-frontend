'use client';

import { StarIcon, ShieldCheckIcon, CheckBadgeIcon } from '@heroicons/react/24/solid';

interface KosherBadgeProps {
  level: 'glatt' | 'regular' | 'any' | 'dairy' | 'pareve' | 'meat';
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export function KosherBadge({ level, size = 'md', showText = true }: KosherBadgeProps) {
  const getBadgeConfig = () => {
    switch (level) {
      case 'glatt':
        return {
          icon: ShieldCheckIcon,
          color: 'bg-green-100 text-green-800 border-green-200',
          text: 'Glatt Kosher',
          description: 'Highest kosher standard'
        };
      case 'regular':
        return {
          icon: CheckBadgeIcon,
          color: 'bg-blue-100 text-blue-800 border-blue-200',
          text: 'Kosher',
          description: 'Standard kosher certification'
        };
      case 'dairy':
        return {
          icon: StarIcon,
          color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
          text: 'Dairy',
          description: 'Dairy kosher'
        };
      case 'pareve':
        return {
          icon: StarIcon,
          color: 'bg-purple-100 text-purple-800 border-purple-200',
          text: 'Pareve',
          description: 'Neutral (neither meat nor dairy)'
        };
      case 'meat':
        return {
          icon: StarIcon,
          color: 'bg-red-100 text-red-800 border-red-200',
          text: 'Meat',
          description: 'Meat kosher'
        };
      default:
        return {
          icon: StarIcon,
          color: 'bg-gray-100 text-gray-800 border-gray-200',
          text: 'Kosher',
          description: 'Kosher certified'
        };
    }
  };

  const config = getBadgeConfig();
  const Icon = config.icon;

  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base'
  };

  const iconSizes = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5'
  };

  return (
    <div className="inline-flex items-center space-x-1">
      <span className={`inline-flex items-center space-x-1 rounded-full border font-medium ${config.color} ${sizeClasses[size]}`}>
        <Icon className={iconSizes[size]} />
        {showText && <span>{config.text}</span>}
      </span>
      {showText && (
        <span className="text-xs text-gray-500" title={config.description}>
          ℹ️
        </span>
      )}
    </div>
  );
}

export function KosherLevelDisplay({ level, showDescription = false }: { level: string; showDescription?: boolean }) {
  const getLevelInfo = () => {
    switch (level.toLowerCase()) {
      case 'glatt':
        return {
          title: 'Glatt Kosher',
          description: 'The highest standard of kosher certification. Meat comes from animals with smooth, defect-free lungs.',
          icon: ShieldCheckIcon,
          color: 'text-green-600'
        };
      case 'regular':
        return {
          title: 'Kosher',
          description: 'Standard kosher certification meeting all basic requirements of Jewish dietary laws.',
          icon: CheckBadgeIcon,
          color: 'text-blue-600'
        };
      case 'dairy':
        return {
          title: 'Dairy Kosher',
          description: 'Kosher dairy products that contain no meat ingredients.',
          icon: StarIcon,
          color: 'text-yellow-600'
        };
      case 'pareve':
        return {
          title: 'Pareve',
          description: 'Neutral foods that contain neither meat nor dairy ingredients.',
          icon: StarIcon,
          color: 'text-purple-600'
        };
      case 'meat':
        return {
          title: 'Meat Kosher',
          description: 'Kosher meat products that contain no dairy ingredients.',
          icon: StarIcon,
          color: 'text-red-600'
        };
      default:
        return {
          title: 'Kosher Certified',
          description: 'This establishment has kosher certification.',
          icon: StarIcon,
          color: 'text-gray-600'
        };
    }
  };

  const info = getLevelInfo();
  const Icon = info.icon;

  return (
    <div className="flex items-start space-x-2">
      <Icon className={`h-5 w-5 ${info.color} mt-0.5`} />
      <div>
        <p className={`font-medium ${info.color}`}>{info.title}</p>
        {showDescription && (
          <p className="text-sm text-gray-600 mt-1">{info.description}</p>
        )}
      </div>
    </div>
  );
}
