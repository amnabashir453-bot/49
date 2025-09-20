// app/page.tsx
import React from "react";

export default function Home() {
  return (
    <main className="bg-gradient-to-b from-[#10182f] to-[#050710] min-h-screen text-white flex flex-col">
      {/* Header */}
      <header className="flex justify-between items-center p-6 bg-white/5 backdrop-blur-md sticky top-0 z-10">
        <div className="text-2xl font-extrabold text-[#00d9ff]">PlayZone</div>
        <nav className="flex gap-6">
          <a href="#" className="text-gray-400 hover:text-white font-medium">Home</a>
          <a href="#" className="text-gray-400 hover:text-white font-medium">Games</a>
          <a href="#" className="text-gray-400 hover:text-white font-medium">Leaderboard</a>
          <a href="#" className="text-gray-400 hover:text-white font-medium">Community</a>
        </nav>
        <button className="bg-gradient-to-r from-[#00d9ff] to-[#ff008c] px-4 py-2 rounded-md font-semibold">Sign In</button>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center text-center justify-center flex-1 p-16">
        <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-[#00d9ff] to-[#ff008c] bg-clip-text text-transparent mb-6">
          Welcome to PlayZone
        </h1>
        <p className="text-gray-400 max-w-xl text-lg mb-8">
          PlayZone is your destination for exciting online games. Challenge your friends, climb the leaderboards, and explore new adventures — all in one place.
        </p>
        <div className="flex gap-4 flex-wrap justify-center">
          <button className="bg-[#00d9ff] text-black px-6 py-3 rounded-lg font-bold hover:bg-[#00b6d4] transition">
            ▶ Start Playing
          </button>
          <button className="bg-white text-black px-6 py-3 rounded-lg font-bold hover:bg-gray-200 transition">
            Explore Games
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto p-8">
        <div className="bg-white/5 backdrop-blur-md p-6 rounded-xl hover:translate-y-[-4px] transition">
          <h3 className="text-xl font-semibold mb-2">🎮 Wide Variety</h3>
          <p className="text-gray-400 text-sm">Choose from action, puzzle, racing, strategy, and more genres updated weekly.</p>
        </div>
        <div className="bg-white/5 backdrop-blur-md p-6 rounded-xl hover:translate-y-[-4px] transition">
          <h3 className="text-xl font-semibold mb-2">🌍 Multiplayer</h3>
          <p className="text-gray-400 text-sm">Connect and play live with friends or compete globally in tournaments.</p>
        </div>
        <div className="bg-white/5 backdrop-blur-md p-6 rounded-xl hover:translate-y-[-4px] transition">
          <h3 className="text-xl font-semibold mb-2">🏆 Leaderboards</h3>
          <p className="text-gray-400 text-sm">Track your progress and see how you rank against players worldwide.</p>
        </div>
        <div className="bg-white/5 backdrop-blur-md p-6 rounded-xl hover:translate-y-[-4px] transition">
          <h3 className="text-xl font-semibold mb-2">⚡ Fast & Secure</h3>
          <p className="text-gray-400 text-sm">Optimized gameplay with secure login to keep your profile safe.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-gray-400 text-center py-6">
        © 2025 PlayZone. All Rights Reserved.
      </footer>
    </main>
  );
}
