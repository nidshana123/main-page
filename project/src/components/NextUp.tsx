import React from 'react';
import { Clock } from 'lucide-react';

export const NextUp = () => {
  const [notifications, setNotifications] = React.useState<string[]>([]);
  const [lastWaterReminder, setLastWaterReminder] = React.useState(Date.now());
  const [lastEyeReminder, setLastEyeReminder] = React.useState(Date.now());
  const [currentReminder, setCurrentReminder] = React.useState<any>(null);

  React.useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      
      if (now - lastWaterReminder >= 1500000) {
        triggerReminder({
          time: "Now",
          activity: "Water Reminder",
          icon: "💧",
          message: "💧 Time to drink water! Stay hydrated!"
        });
        setLastWaterReminder(now);
      }
      
      if (now - lastEyeReminder >= 900000) {
        triggerReminder({
          time: "Now",
          activity: "Eye Rest Break",
          icon: "👀",
          message: "👀 Take a break! Rest your eyes for 20 seconds."
        });
        setLastEyeReminder(now);
      }
    }, 60000);

    return () => clearInterval(interval);
  }, [lastWaterReminder, lastEyeReminder]);

  const triggerReminder = (reminder) => {
    setCurrentReminder(reminder);
    showNotification(reminder.message);
  };

  const showNotification = (message: string) => {
    if (Notification.permission === 'granted') {
      new Notification('Health Reminder', { body: message });
    } else if (Notification.permission !== 'denied') {
      Notification.requestPermission().then(permission => {
        if (permission === 'granted') {
          new Notification('Health Reminder', { body: message });
        }
      });
    }
    setNotifications(prev => [message, ...prev.slice(0, 2)]);
    setTimeout(() => {
      setNotifications(prev => prev.slice(0, -1));
    }, 5000);
  };

  return (
    <div className="bg-blue-900/40 backdrop-blur-md rounded-2xl p-4 border border-blue-700/30 shadow-lg flex items-center justify-between relative">
      {/* Notification popup */}
      {notifications.length > 0 && (
        <div className="absolute -top-2 right-0 z-50">
          {notifications.map((n, i) => (
            <div
              key={i}
              className="bg-blue-600 text-white p-2 rounded-lg shadow-lg mb-1 animate-bounce text-sm max-w-xs"
            >
              {n}
            </div>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2">
        <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
          <Clock className="w-4 h-4 text-white" />
        </div>
        <h3 className="text-lg font-semibold text-white">Next up:</h3>
      </div>

      {currentReminder ? (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center text-lg">
            {currentReminder.icon}
          </div>
          <div>
            <h4 className="text-white font-medium text-sm">{currentReminder.activity}</h4>
            <p className="text-blue-200 text-xs">{currentReminder.time}</p>
          </div>
          <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
        </div>
      ) : (
        <p className="text-blue-200 text-sm">No reminders right now</p>
      )}
    </div>
  );
};
