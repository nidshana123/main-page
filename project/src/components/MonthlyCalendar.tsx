import React, { useState, useEffect } from 'react';

export const MonthlyCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState<Record<string, string | undefined>>({});

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Load saved events
  useEffect(() => {
    const savedEvents = localStorage.getItem("calendar-events");
    if (savedEvents) {
      setEvents(JSON.parse(savedEvents));
    }
  }, []);

  // Save events whenever they change
  useEffect(() => {
    localStorage.setItem("calendar-events", JSON.stringify(events));
  }, [events]);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleAddEvent = (day: number) => {
    const dateKey = `${year}-${month}-${day}`;
    const existingEvent = events[dateKey] || "";
    const eventText = prompt(
      `Add or edit event for ${day}/${month + 1}/${year}:`,
      existingEvent
    );
    if (eventText !== null) {
      setEvents((prev) => ({
        ...prev,
        [dateKey]: eventText.trim() === "" ? undefined : eventText
      }));
    }
  };

  const renderDays = () => {
    const days = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(
        <div
          key={`empty-${i}`}
          className="p-2 rounded-lg text-center opacity-30"
        ></div>
      );
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const dateKey = `${year}-${month}-${day}`;
      const event = events[dateKey];
      days.push(
        <div
          key={day}
          onClick={() => handleAddEvent(day)}
          className={`cursor-pointer p-2 rounded-lg text-center border border-transparent
            ${event ? "bg-blue-500 text-white" : "hover:bg-blue-800/50"} 
            transition truncate`}
        >
          <div className="text-white font-medium">{day}</div>
          {event && (
            <div className="text-xs text-yellow-300 mt-1 truncate">
              {event}
            </div>
          )}
        </div>
      );
    }
    return days;
  };

  return (
    <div className="bg-blue-900/40 backdrop-blur-md rounded-2xl p-5 border border-blue-700/30 shadow-lg w-80 h-[20rem] flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-4 text-white font-bold">
        <button onClick={handlePrevMonth} className="hover:text-blue-300">◀</button>
        <span>{monthNames[month]} {year}</span>
        <button onClick={handleNextMonth} className="hover:text-blue-300">▶</button>
      </div>

      {/* Days of Week */}
      <div className="grid grid-cols-7 gap-1 text-blue-200 font-medium mb-2">
        {daysOfWeek.map((day) => (
          <div key={day} className="text-center">{day}</div>
        ))}
      </div>

      {/* Days */}
      <div className="grid grid-cols-7 gap-1 flex-grow overflow-y-auto">
        {renderDays()}
      </div>
    </div>
  );
};
