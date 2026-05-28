import React from 'react';
import { motion } from 'framer-motion';

const RainPredictionCard = ({ weather }) => {
  if (!weather || !weather.hourly || !weather.daily) return null;

  // Extract today's hourly precipitation probabilities (first 24 hours)
  const todayProbabilities = weather.hourly.precipitation_probability?.slice(0, 24) || [];
  const maxProbability = todayProbabilities.length > 0 ? Math.max(...todayProbabilities) : 0;

  // Find peak rain hour
  const peakHourIndex = todayProbabilities.indexOf(maxProbability);
  const peakTimeRaw = weather.hourly.time?.[peakHourIndex];
  const peakTimeFormatted = peakTimeRaw 
    ? new Date(peakTimeRaw).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : 'N/A';

  // HCI Actionable tips based on rain probability
  const getRainInsights = (prob) => {
    if (prob <= 15) {
      return {
        status: "Perfectly Dry Sky",
        emoji: "☀️",
        colorClass: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
        advice: "No rain is predicted today. Excellent weather for outdoor activities, laundry, or washing your car!"
      };
    } else if (prob <= 40) {
      return {
        status: "Slight Shower Risk",
        emoji: "⛅",
        colorClass: "text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20",
        advice: "Minor chance of brief, passing showers. A light jacket is recommended just in case, but no major rain plans should be ruined."
      };
    } else if (prob <= 70) {
      return {
        status: "Showers Expected",
        emoji: "🌧️",
        colorClass: "text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/20",
        advice: "Rain is likely today. Make sure to carry a reliable compact umbrella and expect wet roads during your commute."
      };
    } else {
      return {
        status: "Heavy Downpours Warning",
        emoji: "⛈️",
        colorClass: "text-red-600 dark:text-red-400 bg-red-500/10 border-red-500/20",
        advice: "High risk of heavy rain or thunderstorms! Keep a strong umbrella nearby, wear waterproof gear, and drive slowly to avoid hydroplaning."
      };
    }
  };

  const insights = getRainInsights(maxProbability);

  // Next 3 days forecast summary for quick outlook
  const upcomingRainOutlook = weather.daily.slice(1, 4).map(day => ({
    date: new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' }),
    prob: day.precipitation || 0,
    emoji: day.weather_info?.emoji || '🌡️',
    description: day.weather_info?.description || 'Unknown'
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, type: "spring", stiffness: 90, delay: 0.15 }}
      className="weather-card h-full flex flex-col justify-between"
    >
      <div>
        {/* Header */}
        <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-200/50 dark:border-white/10 select-none">
          <span className="text-2xl">☔</span>
          <h3 className="text-xl font-extrabold text-slate-800 dark:text-white tracking-tight">
            Rain Prediction Radar
          </h3>
        </div>

        {/* Circular Progress Gauge */}
        <div className="flex flex-col items-center my-6 select-none">
          <div className="relative w-36 h-36 flex items-center justify-center">
            {/* Background Circle */}
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="72"
                cy="72"
                r="62"
                className="stroke-slate-200 dark:stroke-slate-800"
                strokeWidth="10"
                fill="transparent"
              />
              {/* Animated Progress Circle */}
              <motion.circle
                cx="72"
                cy="72"
                r="62"
                className="stroke-blue-500 dark:stroke-blue-400"
                strokeWidth="10"
                fill="transparent"
                strokeDasharray={390}
                initial={{ strokeDashoffset: 390 }}
                animate={{ strokeDashoffset: 390 - (390 * maxProbability) / 100 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute text-center">
              <span className="text-4xl font-black text-slate-800 dark:text-white leading-none">
                {maxProbability}%
              </span>
              <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 mt-1">
                Max Chance Today
              </p>
            </div>
          </div>
        </div>

        {/* HCI Actionable Insights Banner */}
        <div className={`p-4 rounded-2xl border ${insights.colorClass} mb-5 transition-all duration-300`}>
          <div className="flex items-center gap-2 mb-1.5 select-none font-bold text-sm">
            <span>{insights.emoji}</span>
            <span>{insights.status}</span>
          </div>
          <p className="text-xs leading-relaxed font-semibold">
            {insights.advice}
          </p>
        </div>

        {/* Peak Timing information */}
        {maxProbability > 15 && (
          <div className="flex items-center justify-between p-3.5 bg-slate-100/60 dark:bg-slate-800/40 border border-slate-200/50 dark:border-white/5 rounded-2xl mb-5 select-none">
            <div className="flex items-center gap-2">
              <span className="text-xl">⏰</span>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Peak Shower Time</p>
            </div>
            <p className="text-sm font-extrabold text-blue-600 dark:text-blue-400">
              {peakTimeFormatted}
            </p>
          </div>
        )}

        {/* Next 3-Day outlook list */}
        <div className="border-t border-slate-200/60 dark:border-white/10 pt-4">
          <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 mb-3 tracking-wider select-none">
            Upcoming Rain Risk Outlook
          </p>
          <div className="space-y-3">
            {upcomingRainOutlook.map((day, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-600 dark:text-slate-300 w-10">{day.date}</span>
                <span className="text-sm select-none" title={day.description}>{day.emoji}</span>
                <div className="flex items-center gap-2">
                  {/* Small progress bar */}
                  <div className="w-16 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden select-none">
                    <div 
                      className="h-full bg-blue-500 dark:bg-blue-400 rounded-full"
                      style={{ width: `${day.prob}%` }}
                    />
                  </div>
                  <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300 w-8 text-right">
                    {day.prob}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default RainPredictionCard;
