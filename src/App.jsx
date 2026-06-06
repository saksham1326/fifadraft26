import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function Home() {
  return (
    <div className="min-h-screen bg-fifa-dark flex flex-col items-center justify-center p-8">
      {/* Floating background particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-fifa-gold/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-fifa-blue/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-fifa-green/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center">
        {/* Trophy icon */}
        <div className="text-8xl mb-6 animate-float">🏆</div>

        {/* Title */}
        <h1 className="font-display text-6xl md:text-8xl font-bold tracking-wider mb-4">
          <span className="bg-gradient-to-r from-fifa-gold via-yellow-300 to-fifa-gold bg-clip-text text-transparent animate-shimmer bg-[length:200%_100%]">
            FIFA FANTASY
          </span>
        </h1>
        <h2 className="font-display text-3xl md:text-5xl font-light tracking-[0.3em] text-gray-400 mb-8">
          DRAFT 2026
        </h2>

        {/* Divider */}
        <div className="w-32 h-1 bg-gradient-to-r from-transparent via-fifa-gold to-transparent mx-auto mb-8" />

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-gray-500 font-fifa tracking-wide max-w-lg mx-auto mb-12">
          The ultimate World Cup fantasy league experience.
          <br />
          Draft. Compete. Dominate.
        </p>

        {/* Team badges grid */}
        <div className="grid grid-cols-4 gap-4 max-w-md mx-auto mb-12">
          {[
            { name: 'Saksham FC', color: '#f5a623' },
            { name: 'Sujal United', color: '#1e90ff' },
            { name: 'Jagdeep XI', color: '#00d084' },
            { name: 'Rajdeep Stars', color: '#e74c3c' },
            { name: 'Rushi Rovers', color: '#9b59b6' },
            { name: 'Shlok City', color: '#1abc9c' },
            { name: 'Jayesh United', color: '#e67e22' },
            { name: 'Akash Athletic', color: '#3498db' },
          ].map((team, i) => (
            <div
              key={i}
              className="group relative p-3 rounded-xl bg-fifa-card/50 border border-fifa-border/50 hover:border-opacity-100 transition-all duration-300 hover:scale-105 cursor-pointer"
              style={{ borderColor: `${team.color}40` }}
            >
              <div
                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `radial-gradient(circle at center, ${team.color}15, transparent 70%)` }}
              />
              <div
                className="w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center text-white font-display font-bold text-sm border-2"
                style={{ borderColor: team.color, background: `${team.color}20` }}
              >
                {team.name.charAt(0)}
              </div>
              <p className="text-xs text-gray-400 font-fifa truncate text-center">{team.name}</p>
            </div>
          ))}
        </div>

        {/* Status badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-fifa-card/80 border border-fifa-gold/30 animate-pulse-gold">
          <span className="w-2 h-2 rounded-full bg-fifa-green animate-pulse" />
          <span className="text-sm font-fifa text-gray-300 tracking-wider">
            SCAFFOLDING READY — BUILD IN PROGRESS
          </span>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="*" element={<Home />} />
      </Routes>
    </Router>
  )
}

export default App
