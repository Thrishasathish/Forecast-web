'use client';

import { AlertTriangle, X, ExternalLink } from 'lucide-react';

interface WeatherAlert {
  headline: string;
  msgtype: string;
  severity: string;
  urgency: string;
  areas: string;
  category: string;
  certainty: string;
  event: string;
  note: string;
  effective: string;
  expires: string;
  desc: string;
  instruction: string;
}

interface WeatherAlertsProps {
  alerts: WeatherAlert[];
  onDismiss: (index: number) => void;
}

export default function WeatherAlerts({ alerts, onDismiss }: WeatherAlertsProps) {
  if (!alerts || alerts.length === 0) {
    return null;
  }

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'extreme':
        return 'border-red-500 bg-red-500/20 text-red-400';
      case 'severe':
        return 'border-orange-500 bg-orange-500/20 text-orange-400';
      case 'moderate':
        return 'border-yellow-500 bg-yellow-500/20 text-yellow-400';
      case 'minor':
        return 'border-blue-500 bg-blue-500/20 text-blue-400';
      default:
        return 'border-slate-500 bg-slate-500/20 text-slate-400';
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency.toLowerCase()) {
      case 'immediate':
        return 'bg-red-500 text-white';
      case 'expected':
        return 'bg-orange-500 text-white';
      case 'future':
        return 'bg-yellow-500 text-white';
      case 'past':
        return 'bg-slate-500 text-white';
      default:
        return 'bg-slate-600 text-white';
    }
  };

  return (
    <div className="space-y-4 mb-6">
      {alerts.map((alert, index) => (
        <div
          key={index}
          className={`border-l-4 rounded-lg p-4 shadow-lg ${getSeverityColor(alert.severity)}`}
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-lg">{alert.headline}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getUrgencyColor(alert.urgency)}`}>
                    {alert.urgency.toUpperCase()}
                  </span>
                  <span className="text-sm opacity-75">{alert.category}</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => onDismiss(index)}
              className="p-1 hover:bg-white/10 rounded-full transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3">
            {alert.desc && (
              <p className="text-sm opacity-90 leading-relaxed">{alert.desc}</p>
            )}

            {alert.instruction && (
              <div className="bg-black/20 rounded-lg p-3">
                <h4 className="font-semibold text-sm mb-2">Instructions:</h4>
                <p className="text-sm opacity-90">{alert.instruction}</p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium">Affected Areas:</span>
                <p className="opacity-75">{alert.areas}</p>
              </div>
              <div>
                <span className="font-medium">Event:</span>
                <p className="opacity-75">{alert.event}</p>
              </div>
              <div>
                <span className="font-medium">Effective:</span>
                <p className="opacity-75">
                  {new Date(alert.effective).toLocaleString()}
                </p>
              </div>
              <div>
                <span className="font-medium">Expires:</span>
                <p className="opacity-75">
                  {new Date(alert.expires).toLocaleString()}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-white/10">
              <div className="text-xs opacity-75">
                Certainty: {alert.certainty} | Type: {alert.msgtype}
              </div>
              <button className="flex items-center gap-1 text-xs hover:underline">
                <ExternalLink className="w-3 h-3" />
                More Details
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
