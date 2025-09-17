'use client';

import { useEffect, useState } from 'react';

interface WeatherBackgroundAnimationProps {
  weatherCondition: string;
  isActive: boolean;
  localtime?: string;
  onThemeChange?: (isDayTime: boolean) => void;
}

export default function WeatherBackgroundAnimation({ 
  weatherCondition, 
  isActive,
  localtime,
  onThemeChange
}: WeatherBackgroundAnimationProps) {
  const [particles, setParticles] = useState<Array<{
    id: number;
    x: number;
    y: number;
    size: number;
    speed: number;
    delay: number;
  }>>([]);
  const [isDayTime, setIsDayTime] = useState(true);

  // Determine if it's day or night based on localtime
  useEffect(() => {
    if (localtime) {
      const date = new Date(localtime);
      const hour = date.getHours();
      const newIsDayTime = hour >= 6 && hour < 18;
      setIsDayTime(newIsDayTime);
      onThemeChange?.(newIsDayTime);
    } else {
      // Fallback to current time if no localtime provided
      const hour = new Date().getHours();
      const newIsDayTime = hour >= 6 && hour < 18;
      setIsDayTime(newIsDayTime);
      onThemeChange?.(newIsDayTime);
    }
  }, [localtime, onThemeChange]);

  useEffect(() => {
    if (!isActive) return;

    const condition = weatherCondition.toLowerCase();
    let particleCount = 0;
    let particleType = '';

    if (condition.includes('rain')) {
      particleCount = 100;
      particleType = 'rain';
    } else if (condition.includes('snow')) {
      particleCount = 50;
      particleType = 'snow';
    } else if (condition.includes('cloud')) {
      particleCount = 8;
      particleType = 'cloud';
    } else if (condition.includes('sun') || condition.includes('clear')) {
      particleCount = 1;
      particleType = 'sun';
    } else if (condition.includes('night') || !isDayTime) {
      particleCount = 20;
      particleType = 'stars';
    }

    const newParticles = Array.from({ length: particleCount }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: particleType === 'sun' ? 20 : particleType === 'stars' ? Math.random() * 80 + 10 : Math.random() * 100,
      size: particleType === 'rain' ? Math.random() * 2 + 1 : 
            particleType === 'snow' ? Math.random() * 4 + 2 :
            particleType === 'cloud' ? Math.random() * 20 + 10 : 
            particleType === 'stars' ? Math.random() * 3 + 1 : 30,
      speed: particleType === 'rain' ? Math.random() * 2 + 1 :
             particleType === 'snow' ? Math.random() * 1 + 0.5 :
             particleType === 'cloud' ? Math.random() * 0.5 + 0.2 : 
             particleType === 'stars' ? 0 : 0,
      delay: Math.random() * 2
    }));

    setParticles(newParticles);
  }, [weatherCondition, isActive, isDayTime]);

  if (!isActive || particles.length === 0) return null;

  const condition = weatherCondition.toLowerCase();

  return (
    <div className={`fixed inset-0 pointer-events-none overflow-hidden z-0 transition-colors duration-1000 ${
      isDayTime 
        ? 'bg-gradient-to-b from-blue-100 via-blue-200 to-blue-300' 
        : 'bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900'
    }`}>
      {particles.map((particle) => {
        if (condition.includes('rain')) {
          return (
            <div
              key={particle.id}
              className="absolute w-0.5 bg-blue-400 opacity-60 animate-rain"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                height: `${particle.size}px`,
                animationDelay: `${particle.delay}s`,
                animationDuration: `${particle.speed}s`
              }}
            />
          );
        }

        if (condition.includes('snow')) {
          return (
            <div
              key={particle.id}
              className="absolute bg-white rounded-full animate-snow opacity-80"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                animationDelay: `${particle.delay}s`,
                animationDuration: `${particle.speed * 3}s`
              }}
            />
          );
        }

        if (condition.includes('cloud')) {
          return (
            <div
              key={particle.id}
              className="absolute bg-gray-400 rounded-full animate-cloud-float opacity-30"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                width: `${particle.size}px`,
                height: `${particle.size * 0.6}px`,
                animationDelay: `${particle.delay}s`,
                animationDuration: `${particle.speed * 10}s`
              }}
            />
          );
        }

        if (condition.includes('sun') || condition.includes('clear')) {
          return (
            <div
              key={particle.id}
              className="absolute bg-yellow-400 rounded-full animate-weather-pulse opacity-20"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                animationDelay: `${particle.delay}s`
              }}
            />
          );
        }

        if (condition.includes('night') || !isDayTime) {
          return (
            <div
              key={particle.id}
              className="absolute bg-white rounded-full animate-weather-pulse opacity-80"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                animationDelay: `${particle.delay}s`,
                boxShadow: '0 0 6px rgba(255, 255, 255, 0.8)'
              }}
            />
          );
        }

        return null;
      })}
    </div>
  );
}
