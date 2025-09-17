'use client';

import { useState, useEffect, useCallback } from 'react';
import { WeatherData } from '@/types/weather';
import { simpleWeatherAI, WeatherInsight } from '@/services/simpleWeatherAI';
import { 
  Brain, 
  Lightbulb, 
  Shirt, 
  Activity, 
  Heart, 
  Loader2, 
  MessageCircle,
  Send,
  X
} from 'lucide-react';

interface WeatherAIProps {
  weather: WeatherData;
  location: string;
  isDayTime: boolean;
}

export default function WeatherAI({ weather, location, isDayTime }: WeatherAIProps) {
  const [insights, setInsights] = useState<WeatherInsight | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showChat, setShowChat] = useState(false);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [chatLoading, setChatLoading] = useState(false);

  const generateInsights = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const aiInsights = await simpleWeatherAI.generateWeatherInsights(weather, location);
      setInsights(aiInsights);
    } catch (err) {
      setError('Failed to generate AI insights');
      console.error('AI insights error:', err);
    } finally {
      setLoading(false);
    }
  }, [weather, location]);

  useEffect(() => {
    generateInsights();
  }, [generateInsights]);

  const handleAskQuestion = async () => {
    if (!question.trim()) return;

    try {
      setChatLoading(true);
      setAnswer('');
      const response = await simpleWeatherAI.generateWeatherAdvice(weather, location, question);
      setAnswer(response);
    } catch (err) {
      setAnswer('Sorry, I encountered an error processing your question.');
      console.error('AI chat error:', err);
    } finally {
      setChatLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAskQuestion();
    }
  };

  if (loading) {
    return (
      <div className={`weather-card p-6 ${isDayTime ? 'bg-white/90' : 'bg-slate-800/90'}`}>
        <div className="flex items-center justify-center space-x-2">
          <Loader2 className="h-5 w-5 animate-spin text-blue-500" />
          <span className={`${isDayTime ? 'text-slate-700' : 'text-slate-300'}`}>
            AI is analyzing weather data...
          </span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`weather-card p-6 ${isDayTime ? 'bg-white/90' : 'bg-slate-800/90'}`}>
        <div className="text-center">
          <Brain className="h-8 w-8 mx-auto mb-2 text-red-500" />
          <p className={`${isDayTime ? 'text-slate-700' : 'text-slate-300'}`}>{error}</p>
          <button
            onClick={generateInsights}
            className="mt-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!insights) return null;

  return (
    <div className="space-y-4">
      {/* AI Insights Card */}
      <div className={`weather-card p-6 ${isDayTime ? 'bg-white/90' : 'bg-slate-800/90'}`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Brain className="h-6 w-6 text-blue-500" />
            <h3 className={`text-lg font-semibold ${isDayTime ? 'text-slate-800' : 'text-white'}`}>
              AI Weather Insights
            </h3>
          </div>
          <button
            onClick={() => setShowChat(!showChat)}
            className={`p-2 rounded-lg transition-colors ${
              showChat 
                ? 'bg-blue-500 text-white' 
                : isDayTime 
                  ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' 
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            <MessageCircle className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4">
          {/* Summary */}
          <div>
            <p className={`text-sm ${isDayTime ? 'text-slate-600' : 'text-slate-300'}`}>
              {insights.summary}
            </p>
          </div>

          {/* Recommendations */}
          {insights.recommendations.length > 0 && (
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Lightbulb className="h-4 w-4 text-yellow-500" />
                <h4 className={`font-medium ${isDayTime ? 'text-slate-700' : 'text-slate-200'}`}>
                  Recommendations
                </h4>
              </div>
              <ul className="space-y-1">
                {insights.recommendations.map((rec, index) => (
                  <li key={index} className={`text-sm ${isDayTime ? 'text-slate-600' : 'text-slate-300'}`}>
                    • {rec}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Clothing */}
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <Shirt className="h-4 w-4 text-green-500" />
              <h4 className={`font-medium ${isDayTime ? 'text-slate-700' : 'text-slate-200'}`}>
                What to Wear
              </h4>
            </div>
            <p className={`text-sm ${isDayTime ? 'text-slate-600' : 'text-slate-300'}`}>
              {insights.clothing}
            </p>
          </div>

          {/* Activities */}
          {insights.activities.length > 0 && (
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Activity className="h-4 w-4 text-purple-500" />
                <h4 className={`font-medium ${isDayTime ? 'text-slate-700' : 'text-slate-200'}`}>
                  Suggested Activities
                </h4>
              </div>
              <div className="flex flex-wrap gap-2">
                {insights.activities.map((activity, index) => (
                  <span
                    key={index}
                    className={`px-3 py-1 rounded-full text-xs ${
                      isDayTime 
                        ? 'bg-blue-100 text-blue-700' 
                        : 'bg-blue-900/50 text-blue-300'
                    }`}
                  >
                    {activity}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Health */}
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <Heart className="h-4 w-4 text-red-500" />
              <h4 className={`font-medium ${isDayTime ? 'text-slate-700' : 'text-slate-200'}`}>
                Health Tips
              </h4>
            </div>
            <p className={`text-sm ${isDayTime ? 'text-slate-600' : 'text-slate-300'}`}>
              {insights.health}
            </p>
          </div>
        </div>
      </div>

      {/* AI Chat */}
      {showChat && (
        <div className={`weather-card p-6 ${isDayTime ? 'bg-white/90' : 'bg-slate-800/90'}`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className={`text-lg font-semibold ${isDayTime ? 'text-slate-800' : 'text-white'}`}>
              Ask AI About Weather
            </h3>
            <button
              onClick={() => setShowChat(false)}
              className={`p-1 rounded ${isDayTime ? 'hover:bg-slate-100' : 'hover:bg-slate-700'}`}
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-4">
            <div className="flex space-x-2">
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about weather, clothing, activities..."
                className={`flex-1 px-3 py-2 rounded-lg border ${
                  isDayTime 
                    ? 'bg-white border-slate-300 text-slate-800' 
                    : 'bg-slate-700 border-slate-600 text-white'
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              />
              <button
                onClick={handleAskQuestion}
                disabled={chatLoading || !question.trim()}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {chatLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </button>
            </div>

            {answer && (
              <div className={`p-3 rounded-lg ${
                isDayTime ? 'bg-slate-50' : 'bg-slate-700/50'
              }`}>
                <p className={`text-sm ${isDayTime ? 'text-slate-700' : 'text-slate-300'}`}>
                  {answer}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
