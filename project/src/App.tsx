import { ClockWeather } from './components/ClockWeather';
import TodoList from './components/TodoList';
import { InspirationQuote } from './components/InspirationQuote';
import corner from './components/corner.png';
import { NextUp } from './components/NextUp';
import { MonthlyCalendar } from './components/MonthlyCalendar';
import QuickAccessWidget from './components/QuickAccess';
import DidYouKnow from './components/DidYouKnow';
import GoalBox from './components/MyGoal';
import SearchBar from './components/SearchBar';


function App() {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning,';
    if (hour < 17) return 'Good Afternoon,';
    return 'Good Evening,';
  };

  return (
    <div className="bg-gradient-to-br from-pink-800 via-pink-400 to-purple-800 p-4 overflow-hidden">
      <div className="w-[94%] mx-auto">
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          {/* Left Column */}
          <div className="lg:col-span-3 space-y-6">
            <ClockWeather />

           
            
            <TodoList />
            <div className="backdrop-blur-md bg-white/10 rounded-2xl overflow-hidden shadow-lg border border-white/20">
    <img
      src="https://png.pngtree.com/png-clipart/20230710/ourmid/pngtree-flowers-png-image_7506581.png"
      alt="Custom"
      className="w-full h-auto object-cover"
    />
  </div>
          </div>

          {/* Center Column */}
          <div className="lg:col-span-6 space-y-6">
            <InspirationQuote />
            <div className="text-center backdrop-blur-md bg-white/10 p-6 rounded-2xl shadow-lg border border-white/20">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                {getGreeting()}
                <br />
                <span className="text-cyan-400 font-[Great_Vibes]">
                  Nidharshana
                </span>
              </h1>
              <p className="text-pink-100 text-lg italic">✨ Shine bright, lovely soul ✨</p>
            </div>
            <SearchBar/>
            <QuickAccessWidget />
          </div>

          {/* Right Column */}
          <div className="lg:col-span-3 space-y-6">
            <DidYouKnow />
            <MonthlyCalendar />
            <NextUp />
            <GoalBox/>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
