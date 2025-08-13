import React, { useState, useEffect } from 'react';
import { RefreshCw } from 'lucide-react';

interface Quote {
  text: string;
  author: string;
}

export const InspirationQuote: React.FC = () => {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [dailyQuoteIndex, setDailyQuoteIndex] = useState(0);

  const girlPowerQuotes: Quote[] = [
      { text: "Self-belief and hard work will always earn you success.", author: "Virat Kohli" },
  { text: "You don’t play for the crowd. You play for the country.", author: "MS Dhoni" },
  { text: "Enjoy the game and chase your dreams. Dreams do come true.", author: "Sachin Tendulkar" },
  { text: "When people throw stones at you, you turn them into milestones.", author: "Sachin Tendulkar" },
  { text: "Leadership is about keeping your team together even in difficult times.", author: "Ricky Ponting" },
  { text: "The joy of doing well as a team is greater than any individual performance.", author: "Rahul Dravid" },
  { text: "I like people who don’t need everyone to like them.", author: "MS Dhoni" },
  { text: "Every morning you have two choices: continue to sleep with your dreams or wake up and chase them.", author: "K.L. Rahul" },
  { text: "Dream big, stay positive, work hard, and enjoy the journey.", author: "Yuvraj Singh" },
  { text: "There is no limit to what you can achieve, except the limits you place on your own thinking.", author: "Brian Lara" },

  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "Success is not final, failure is not fatal: It is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "The best way to predict the future is to invent it.", author: "Alan Kay" },
  { text: "Stay hungry, stay foolish.", author: "Steve Jobs" },
  { text: "It always seems impossible until it’s done.", author: "Nelson Mandela" },
  { text: "Be the change that you wish to see in the world.", author: "Mahatma Gandhi" },
  { text: "Success usually comes to those who are too busy to be looking for it.", author: "Henry David Thoreau" },
  { text: "Don’t watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { text: "Do one thing every day that scares you.", author: "Eleanor Roosevelt" },
  { text: "Hardships often prepare ordinary people for an extraordinary destiny.", author: "C.S. Lewis" },

  { text: "Push yourself, because no one else is going to do it for you.", author: "Unknown" },
  { text: "Great things never come from comfort zones.", author: "Unknown" },
  { text: "Dream is not that which you see while sleeping; it is something that does not let you sleep.", author: "A.P.J. Abdul Kalam" },
  { text: "Winners are not people who never fail, but people who never quit.", author: "Unknown" },
  { text: "It does not matter how slowly you go, as long as you do not stop.", author: "Confucius" },
  { text: "Your time is limited, so don’t waste it living someone else’s life.", author: "Steve Jobs" },
  { text: "Don’t let yesterday take up too much of today.", author: "Will Rogers" },
  { text: "Act as if what you do makes a difference. It does.", author: "William James" },
  { text: "What you get by achieving your goals is not as important as what you become by achieving your goals.", author: "Zig Ziglar" },
  { text: "Believe you can and you’re halfway there.", author: "Theodore Roosevelt" },

  { text: "Opportunities don't happen. You create them.", author: "Chris Grosser" },
  { text: "Success is walking from failure to failure with no loss of enthusiasm.", author: "Winston Churchill" },
  { text: "Don't be afraid to give up the good to go for the great.", author: "John D. Rockefeller" },
  { text: "If you are not willing to risk the usual, you will have to settle for the ordinary.", author: "Jim Rohn" },
  { text: "Believe in yourself and all that you are.", author: "Christian D. Larson" },
  { text: "Everything you’ve ever wanted is on the other side of fear.", author: "George Addair" },
  { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
  { text: "Success is not how high you have climbed, but how you make a positive difference to the world.", author: "Roy T. Bennett" },
  { text: "Motivation is what gets you started. Habit is what keeps you going.", author: "Jim Ryun" },
  { text: "The harder you work for something, the greater you’ll feel when you achieve it.", author: "Unknown" },

  { text: "Don’t limit your challenges. Challenge your limits.", author: "Jerry Dunn" },
  { text: "Doubt kills more dreams than failure ever will.", author: "Suzy Kassem" },
  { text: "Discipline is the bridge between goals and accomplishment.", author: "Jim Rohn" },
  { text: "I never dreamed about success. I worked for it.", author: "Estée Lauder" },
  { text: "Do not wait to strike till the iron is hot; but make it hot by striking.", author: "William Butler Yeats" },
  { text: "Great minds discuss ideas; average minds discuss events; small minds discuss people.", author: "Eleanor Roosevelt" },
  { text: "To live a creative life, we must lose our fear of being wrong.", author: "Joseph Chilton Pearce" },
  { text: "Failure is not the opposite of success; it’s part of success.", author: "Arianna Huffington" },
  { text: "Go as far as you can see; when you get there, you’ll be able to see further.", author: "Thomas Carlyle" },
  { text: "Success doesn’t just find you. You have to go out and get it.", author: "Unknown" },

    { text: "Calm mind brings inner strength and self-confidence, so that's very important for good health.", author: "Dalai Lama" },
  { text: "Silence is a source of great strength.", author: "Lao Tzu" },
  { text: "Knowing yourself is the beginning of all wisdom.", author: "Aristotle" },
  { text: "The unexamined life is not worth living.", author: "Socrates" },
  { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "Sometimes you win, sometimes you learn.", author: "John C. Maxwell" },
  { text: "If you want to go fast, go alone. If you want to go far, go together.", author: "African Proverb" },
  { text: "You miss 100% of the shots you don’t take.", author: "Wayne Gretzky" },
  { text: "It’s not whether you get knocked down, it’s whether you get up.", author: "Vince Lombardi" },
  { text: "I never lose. I either win or learn.", author: "Nelson Mandela" },

  { text: "Success is a lousy teacher. It seduces smart people into thinking they can’t lose.", author: "Bill Gates" },
  { text: "Your most unhappy customers are your greatest source of learning.", author: "Bill Gates" },
  { text: "Move fast and break things. Unless you are breaking stuff, you are not moving fast enough.", author: "Mark Zuckerberg" },
  { text: "Don’t worry about failure; you only have to be right once.", author: "Drew Houston (Dropbox)" },
  { text: "Make every detail perfect and limit the number of details to perfect.", author: "Jack Dorsey (Twitter)" },
  { text: "It’s not about ideas. It’s about making ideas happen.", author: "Scott Belsky (Behance)" },
  { text: "Risk more than others think is safe. Dream more than others think is practical.", author: "Howard Schultz (Starbucks)" },
  { text: "You can’t connect the dots looking forward; you can only connect them looking backward.", author: "Steve Jobs" },
  { text: "A person who never made a mistake never tried anything new.", author: "Albert Einstein" },
  { text: "Don’t be distracted by criticism. Remember – the only taste of success some people get is to take a bite out of you.", author: "Zig Ziglar" },

  { text: "If you are born poor it's not your mistake, but if you die poor it's your mistake.", author: "Bill Gates" },
  { text: "Be so good they can’t ignore you.", author: "Steve Martin" },
  { text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { text: "Hustle until your haters ask if you’re hiring.", author: "Unknown" },
  { text: "The best revenge is massive success.", author: "Frank Sinatra" },
  { text: "Don’t count the days, make the days count.", author: "Muhammad Ali" },
  { text: "It is not the mountain we conquer but ourselves.", author: "Edmund Hillary" },
  { text: "The difference between ordinary and extraordinary is that little extra.", author: "Jimmy Johnson" },
  { text: "Champions keep playing until they get it right.", author: "Billie Jean King" },
  { text: "Winners embrace hard work. They love the discipline of it.", author: "Lou Holtz" },

  { text: "I've failed over and over and over again in my life and that is why I succeed.", author: "Michael Jordan" },
  { text: "I hated every minute of training, but I said, 'Don’t quit. Suffer now and live the rest of your life as a champion.'", author: "Muhammad Ali" },
  { text: "Pain is temporary. Quitting lasts forever.", author: "Lance Armstrong" },
  { text: "Do not pray for an easy life. Pray for the strength to endure a difficult one.", author: "Bruce Lee" },
  { text: "He who is not courageous enough to take risks will accomplish nothing in life.", author: "Muhammad Ali" },
  { text: "Talent wins games, but teamwork and intelligence win championships.", author: "Michael Jordan" },
  { text: "If you train hard, you’ll not only be hard, you’ll be hard to beat.", author: "Herschel Walker" },
  { text: "Champions aren’t made in gyms. They are made from something they have deep inside them.", author: "Muhammad Ali" },
  { text: "A true champion can adapt to anything.", author: "Floyd Mayweather" },
  { text: "You don’t get what you wish for. You get what you work for.", author: "Unknown" },

  { text: "You can have results or excuses, not both.", author: "Arnold Schwarzenegger" },
  { text: "The successful warrior is the average man, with laser-like focus.", author: "Bruce Lee" },
  { text: "Life begins at the end of your comfort zone.", author: "Neale Donald Walsch" },
  { text: "Discipline equals freedom.", author: "Jocko Willink" },
  { text: "Clarity precedes success.", author: "Robin Sharma" },
  { text: "Energy and persistence conquer all things.", author: "Benjamin Franklin" },
  { text: "You attract what you are, not what you want.", author: "Unknown" },
  { text: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama" },
  { text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.", author: "Aristotle" },
  { text: "The mind is everything. What you think, you become.", author: "Buddha" }
  ];

  useEffect(() => {
    // Get daily quote based on current date
    const today = new Date();
    const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
    const index = dayOfYear % girlPowerQuotes.length;
    setDailyQuoteIndex(index);
    setQuote(girlPowerQuotes[index]);
  }, []);

  const getRandomQuote = () => {
    setIsLoading(true);
    setTimeout(() => {
      const randomQuote = girlPowerQuotes[Math.floor(Math.random() * girlPowerQuotes.length)];
      setQuote(randomQuote);
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="bg-blue-900/40 backdrop-blur-md rounded-2xl p-6 border border-blue-700/30 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
            <span className="text-white text-xs">💡</span>
          </div>
          <h3 className="text-lg font-semibold text-white">
            Inspiration of the Day
          </h3>
        </div>
        <button
          onClick={getRandomQuote}
          disabled={isLoading}
          className="p-2 bg-blue-500 hover:bg-blue-600 rounded-full transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 text-white ${isLoading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {quote && (
        <div className="text-center">
          <blockquote className="text-lg text-white italic mb-4 leading-relaxed">
            "{quote.text}"
          </blockquote>
          <cite className="text-sm text-blue-200 font-medium">
            — {quote.author}
          </cite>
        </div>
      )}

      {isLoading && (
        <div className="text-center text-blue-200">
          <div className="animate-pulse">Loading inspiration...</div>
        </div>
      )}
    </div>
  );
};