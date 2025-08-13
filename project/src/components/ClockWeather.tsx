import{ useState, useEffect } from 'react';
import { Cloud, Sun, CloudRain, SunSnow as Snow } from 'lucide-react';

type Weather = {
  temperature: number;
  description: string;
  icon: string;
} | null;

export const ClockWeather = () => {
  const [time, setTime] = useState(new Date());
  const [weather, setWeather] = useState<Weather>(null);

  const API_KEY = "3e4e0e7df3efe113c1647f6180816c45"; // Replace with your OpenWeatherMap API key
  const CITY = "Coimbatore";
  const UNITS = "metric"; // Celsius

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${CITY}&appid=${API_KEY}&units=${UNITS}`
    )
      .then((res) => res.json())
      .then((data) => {
        setWeather({
          temperature: Math.round(data.main.temp),
          description: data.weather[0].description,
          icon: data.weather[0].main.toLowerCase()
        });
      })
      .catch((err) => console.error("Error fetching weather:", err));
  }, []);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const getWeatherIcon = () => {
    if (!weather) return <Cloud className="w-6 h-6 text-pink-300" />;

    if (weather.icon.includes("clear")) {
      return <Sun className="w-6 h-6 text-yellow-400" />;
    } else if (weather.icon.includes("rain")) {
      return <CloudRain className="w-6 h-6 text-blue-400" />;
    } else if (weather.icon.includes("snow")) {
      return <Snow className="w-6 h-6 text-white" />;
    } else {
      return <Cloud className="w-6 h-6 text-blue-300" />;
    }
  };

  return (
    <div className="bg-blue-900/40 backdrop-blur-md rounded-2xl p-5 border border-blue-700/30 shadow-lg ">
      {/* Time & Date */}
      <div className="text-center mb-4">
        <div className="text-5xl font-extrabold text-white tracking-wide">
          {formatTime(time)}
        </div>
        <h3 className="text-base font-medium text-blue-100 mt-1">
          {formatDate(time)}
        </h3>
      </div>

      {/* Weather */}
      <div className="border-t border-blue-700/30 pt-3">
        <div className="flex items-center justify-between">
          {getWeatherIcon()}
          <div className="text-right">
            <div className="text-xl font-bold text-white">
              {weather ? `${weather.temperature}°C` : '--°'}
            </div>
            <div className="text-sm text-blue-100 leading-tight capitalize">
              {weather ? weather.description : 'Loading...'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
