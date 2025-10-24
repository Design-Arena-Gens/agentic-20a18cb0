import { useState, useEffect } from 'react'
import './App.css'
import { Play, Pause, RotateCcw } from 'lucide-react'

function App() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0)
  
  const totalDuration = 600 // 10 minutes in seconds
  
  const motivationalQuotes = [
    {
      text: "Believe you can and you're halfway there.",
      author: "Theodore Roosevelt",
      background: "from-purple-600 to-blue-600"
    },
    {
      text: "The only way to do great work is to love what you do.",
      author: "Steve Jobs",
      background: "from-blue-600 to-cyan-600"
    },
    {
      text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
      author: "Winston Churchill",
      background: "from-cyan-600 to-teal-600"
    },
    {
      text: "Don't watch the clock; do what it does. Keep going.",
      author: "Sam Levenson",
      background: "from-teal-600 to-green-600"
    },
    {
      text: "The future belongs to those who believe in the beauty of their dreams.",
      author: "Eleanor Roosevelt",
      background: "from-green-600 to-lime-600"
    },
    {
      text: "It does not matter how slowly you go as long as you do not stop.",
      author: "Confucius",
      background: "from-lime-600 to-yellow-600"
    },
    {
      text: "Everything you've ever wanted is on the other side of fear.",
      author: "George Addair",
      background: "from-yellow-600 to-orange-600"
    },
    {
      text: "Believe in yourself. You are braver than you think, more talented than you know, and capable of more than you imagine.",
      author: "Roy T. Bennett",
      background: "from-orange-600 to-red-600"
    },
    {
      text: "I learned that courage was not the absence of fear, but the triumph over it.",
      author: "Nelson Mandela",
      background: "from-red-600 to-pink-600"
    },
    {
      text: "The only impossible journey is the one you never begin.",
      author: "Tony Robbins",
      background: "from-pink-600 to-purple-600"
    },
    {
      text: "Your limitation—it's only your imagination.",
      author: "Unknown",
      background: "from-purple-600 to-indigo-600"
    },
    {
      text: "Push yourself, because no one else is going to do it for you.",
      author: "Unknown",
      background: "from-indigo-600 to-blue-600"
    },
    {
      text: "Great things never come from comfort zones.",
      author: "Unknown",
      background: "from-blue-600 to-cyan-600"
    },
    {
      text: "Dream it. Wish it. Do it.",
      author: "Unknown",
      background: "from-cyan-600 to-teal-600"
    },
    {
      text: "Success doesn't just find you. You have to go out and get it.",
      author: "Unknown",
      background: "from-teal-600 to-green-600"
    },
    {
      text: "The harder you work for something, the greater you'll feel when you achieve it.",
      author: "Unknown",
      background: "from-green-600 to-lime-600"
    },
    {
      text: "Dream bigger. Do bigger.",
      author: "Unknown",
      background: "from-lime-600 to-yellow-600"
    },
    {
      text: "Don't stop when you're tired. Stop when you're done.",
      author: "Unknown",
      background: "from-yellow-600 to-orange-600"
    },
    {
      text: "Wake up with determination. Go to bed with satisfaction.",
      author: "Unknown",
      background: "from-orange-600 to-red-600"
    },
    {
      text: "Do something today that your future self will thank you for.",
      author: "Sean Patrick Flanery",
      background: "from-red-600 to-pink-600"
    },
    {
      text: "Little things make big days.",
      author: "Unknown",
      background: "from-pink-600 to-purple-600"
    },
    {
      text: "It's going to be hard, but hard does not mean impossible.",
      author: "Unknown",
      background: "from-purple-600 to-indigo-600"
    },
    {
      text: "Don't wait for opportunity. Create it.",
      author: "Unknown",
      background: "from-indigo-600 to-blue-600"
    },
    {
      text: "Sometimes we're tested not to show our weaknesses, but to discover our strengths.",
      author: "Unknown",
      background: "from-blue-600 to-cyan-600"
    },
    {
      text: "The key to success is to focus on goals, not obstacles.",
      author: "Unknown",
      background: "from-cyan-600 to-teal-600"
    },
    {
      text: "Dream it. Believe it. Build it.",
      author: "Unknown",
      background: "from-teal-600 to-green-600"
    },
    {
      text: "You are capable of amazing things.",
      author: "Unknown",
      background: "from-green-600 to-lime-600"
    },
    {
      text: "The best time to plant a tree was 20 years ago. The second best time is now.",
      author: "Chinese Proverb",
      background: "from-lime-600 to-yellow-600"
    },
    {
      text: "Your only limit is you.",
      author: "Unknown",
      background: "from-yellow-600 to-orange-600"
    },
    {
      text: "You've got this!",
      author: "Unknown",
      background: "from-orange-600 to-red-600"
    }
  ]

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined
    
    if (isPlaying && currentTime < totalDuration) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          const newTime = prev + 0.1
          if (newTime >= totalDuration) {
            setIsPlaying(false)
            return totalDuration
          }
          return newTime
        })
      }, 100)
    }
    
    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isPlaying, currentTime])

  useEffect(() => {
    const quoteInterval = Math.floor(currentTime / 20)
    if (quoteInterval < motivationalQuotes.length) {
      setCurrentQuoteIndex(quoteInterval)
    }
  }, [currentTime])

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
  }

  const reset = () => {
    setIsPlaying(false)
    setCurrentTime(0)
    setCurrentQuoteIndex(0)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const progress = (currentTime / totalDuration) * 100
  const currentQuote = motivationalQuotes[currentQuoteIndex]

  return (
    <div className={`min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br ${currentQuote.background} transition-all duration-1000 relative overflow-hidden`}>
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-4xl mx-auto px-8 text-center">
        {/* Quote display */}
        <div className="mb-16 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight drop-shadow-lg">
            {currentQuote.text}
          </h1>
          <p className="text-2xl md:text-3xl text-white opacity-90 font-light">
            — {currentQuote.author}
          </p>
        </div>

        {/* Timer display */}
        <div className="mb-8">
          <div className="text-6xl font-bold text-white mb-4 drop-shadow-lg">
            {formatTime(currentTime)}
          </div>
          <div className="text-xl text-white opacity-80">
            / {formatTime(totalDuration)}
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full max-w-2xl mx-auto mb-8">
          <div className="h-2 bg-white bg-opacity-30 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white transition-all duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex gap-4 justify-center items-center">
          <button
            onClick={togglePlay}
            className="bg-white text-gray-900 rounded-full p-6 hover:bg-opacity-90 transition-all shadow-2xl hover:scale-110"
          >
            {isPlaying ? <Pause size={32} /> : <Play size={32} />}
          </button>
          <button
            onClick={reset}
            className="bg-white bg-opacity-80 text-gray-900 rounded-full p-6 hover:bg-opacity-100 transition-all shadow-xl hover:scale-110"
          >
            <RotateCcw size={32} />
          </button>
        </div>

        {/* Quote counter */}
        <div className="mt-8 text-white text-lg opacity-70">
          Quote {currentQuoteIndex + 1} of {motivationalQuotes.length}
        </div>
      </div>

      {/* Completion message */}
      {currentTime >= totalDuration && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-20">
          <div className="bg-white rounded-3xl p-12 text-center max-w-lg mx-4 shadow-2xl">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              🎉 Congratulations!
            </h2>
            <p className="text-xl text-gray-700 mb-6">
              You've completed your 10-minute motivation session!
            </p>
            <button
              onClick={reset}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all hover:scale-105"
            >
              Watch Again
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
