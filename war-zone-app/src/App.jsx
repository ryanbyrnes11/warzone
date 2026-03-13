import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Trophy, Users, Target } from 'lucide-react';

const ZIPSWarGame = () => {
  const [username, setUsername] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [predictions, setPredictions] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState('all');

  // 2026 ZIPS Projections (Sample Data - Top Players)
  const players = [
    { id: 1, name: "Aaron Judge", team: "NYY", position: "RF", projectedWAR: 6.8 },
    { id: 2, name: "Shohei Ohtani", team: "LAD", position: "DH/P", projectedWAR: 6.5 },
    { id: 3, name: "Mookie Betts", team: "LAD", position: "RF", projectedWAR: 6.2 },
    { id: 4, name: "Ronald Acuña Jr.", team: "ATL", position: "OF", projectedWAR: 6.0 },
    { id: 5, name: "Juan Soto", team: "NYM", position: "RF", projectedWAR: 5.8 },
    { id: 6, name: "Bobby Witt Jr.", team: "KC", position: "SS", projectedWAR: 5.6 },
    { id: 7, name: "Francisco Lindor", team: "NYM", position: "SS", projectedWAR: 5.4 },
    { id: 8, name: "Bryce Harper", team: "PHI", position: "1B", projectedWAR: 5.2 },
    { id: 9, name: "Kyle Tucker", team: "CHC", position: "OF", projectedWAR: 5.1 },
    { id: 10, name: "Gunnar Henderson", team: "BAL", position: "3B", projectedWAR: 5.0 },
    { id: 11, name: "Corbin Carroll", team: "ARI", position: "OF", projectedWAR: 4.9 },
    { id: 12, name: "Marcus Semien", team: "TEX", position: "2B", projectedWAR: 4.7 },
    { id: 13, name: "Jose Ramirez", team: "CLE", position: "3B", projectedWAR: 4.6 },
    { id: 14, name: "Adley Rutschman", team: "BAL", position: "C", projectedWAR: 4.5 },
    { id: 15, name: "Corey Seager", team: "TEX", position: "SS", projectedWAR: 4.4 },
    { id: 16, name: "Freddie Freeman", team: "LAD", position: "1B", projectedWAR: 4.3 },
    { id: 17, name: "Rafael Devers", team: "BOS", position: "3B", projectedWAR: 4.2 },
    { id: 18, name: "Julio Rodríguez", team: "SEA", position: "CF", projectedWAR: 4.1 },
    { id: 19, name: "Matt Olson", team: "ATL", position: "1B", projectedWAR: 4.0 },
    { id: 20, name: "Yordan Alvarez", team: "HOU", position: "DH", projectedWAR: 3.9 },
  ];

  useEffect(() => {
    loadPredictions();
  }, []);

  const loadPredictions = async () => {
    setLoading(true);
    try {
      const keys = await window.storage.list('prediction:', true);
      const allPredictions = {};
      
      for (const key of keys.keys) {
        const result = await window.storage.get(key, true);
        if (result && result.value) {
          const data = JSON.parse(result.value);
          allPredictions[key] = data;
        }
      }
      
      setPredictions(allPredictions);
    } catch (error) {
      console.log('Starting fresh - no predictions yet');
      setPredictions({});
    }
    setLoading(false);
  };

  const handleLogin = () => {
    if (username.trim()) {
      setIsLoggedIn(true);
    }
  };

  const makePrediction = async (playerId, prediction) => {
    const key = `prediction:${username}:${playerId}`;
    const value = JSON.stringify({
      username,
      playerId,
      prediction,
      timestamp: new Date().toISOString()
    });

    try {
      await window.storage.set(key, value, true);
      await loadPredictions();
    } catch (error) {
      console.error('Error saving prediction:', error);
    }
  };

  const getUserPrediction = (playerId) => {
    const key = `prediction:${username}:${playerId}`;
    return predictions[key] ? JSON.parse(predictions[key]).prediction : null;
  };

  const getAllPredictionsForPlayer = (playerId) => {
    return Object.entries(predictions)
      .filter(([key, _]) => key.includes(`:${playerId}`))
      .map(([_, value]) => JSON.parse(value));
  };

  const getLeaderboard = () => {
    const userStats = {};
    
    Object.values(predictions).forEach(predStr => {
      const pred = JSON.parse(predStr);
      if (!userStats[pred.username]) {
        userStats[pred.username] = { total: 0, over: 0, under: 0 };
      }
      userStats[pred.username].total++;
      if (pred.prediction === 'over') userStats[pred.username].over++;
      if (pred.prediction === 'under') userStats[pred.username].under++;
    });

    return Object.entries(userStats).map(([name, stats]) => ({
      name,
      ...stats
    })).sort((a, b) => b.total - a.total);
  };

  const filteredPlayers = selectedFilter === 'all' 
    ? players 
    : players.filter(p => getUserPrediction(p.id) !== null);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#1a2f1a] flex items-center justify-center">
        <div className="text-[#f4e8d0] text-xl">Loading predictions...</div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#1a2f1a] via-[#2a4a2a] to-[#1a2f1a] flex items-center justify-center p-4">
        <div className="bg-[#f4e8d0] rounded-lg shadow-2xl p-8 max-w-md w-full border-4 border-[#d4701a]">
          <div className="text-center mb-8">
            <Target className="w-16 h-16 mx-auto mb-4 text-[#d4701a]" />
            <h1 className="text-4xl font-bold text-[#1a2f1a] mb-2" style={{ fontFamily: 'Georgia, serif' }}>
              WAR ZONE
            </h1>
            <p className="text-[#2a4a2a] text-sm">2026 ZIPS Projections Challenge</p>
          </div>
          
          <input
            type="text"
            placeholder="Enter your name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
            className="w-full px-4 py-3 border-2 border-[#2a4a2a] rounded bg-white text-[#1a2f1a] mb-4 focus:outline-none focus:border-[#d4701a] text-lg"
            style={{ fontFamily: 'system-ui, sans-serif' }}
          />
          
          <button
            onClick={handleLogin}
            className="w-full bg-[#d4701a] text-[#f4e8d0] py-3 rounded font-bold text-lg hover:bg-[#b45e15] transition-all transform hover:scale-105"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            ENTER THE ZONE
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a2f1a] via-[#2a4a2a] to-[#1a2f1a] p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-[#f4e8d0] rounded-lg shadow-xl p-6 mb-6 border-4 border-[#d4701a]">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <div>
              <h1 className="text-4xl font-bold text-[#1a2f1a] mb-1" style={{ fontFamily: 'Georgia, serif' }}>
                WAR ZONE 2026
              </h1>
              <p className="text-[#2a4a2a]">Welcome, <span className="font-bold">{username}</span></p>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setSelectedFilter('all')}
                className={`px-4 py-2 rounded font-semibold transition-all ${
                  selectedFilter === 'all' 
                    ? 'bg-[#d4701a] text-[#f4e8d0]' 
                    : 'bg-[#2a4a2a] text-[#f4e8d0] hover:bg-[#3a5a3a]'
                }`}
              >
                All Players
              </button>
              <button
                onClick={() => setSelectedFilter('yours')}
                className={`px-4 py-2 rounded font-semibold transition-all ${
                  selectedFilter === 'yours' 
                    ? 'bg-[#d4701a] text-[#f4e8d0]' 
                    : 'bg-[#2a4a2a] text-[#f4e8d0] hover:bg-[#3a5a3a]'
                }`}
              >
                Your Picks
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Player List */}
          <div className="lg:col-span-2 space-y-4">
            {filteredPlayers.map((player, index) => {
              const userPred = getUserPrediction(player.id);
              const allPreds = getAllPredictionsForPlayer(player.id);
              const overCount = allPreds.filter(p => p.prediction === 'over').length;
              const underCount = allPreds.filter(p => p.prediction === 'under').length;

              return (
                <div
                  key={player.id}
                  className="bg-[#f4e8d0] rounded-lg shadow-lg p-5 border-l-4 border-[#d4701a] transform transition-all hover:scale-[1.02] hover:shadow-xl"
                  style={{
                    animation: `fadeIn 0.3s ease-out ${index * 0.05}s both`
                  }}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-[#1a2f1a] mb-1" style={{ fontFamily: 'Georgia, serif' }}>
                        {player.name}
                      </h3>
                      <p className="text-[#2a4a2a] text-sm">
                        {player.team} • {player.position}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-4xl font-bold text-[#d4701a]" style={{ fontFamily: 'Georgia, serif' }}>
                        {player.projectedWAR}
                      </div>
                      <div className="text-xs text-[#2a4a2a]">PROJ WAR</div>
                    </div>
                  </div>

                  {/* Prediction Buttons */}
                  <div className="flex gap-3 mb-3">
                    <button
                      onClick={() => makePrediction(player.id, 'over')}
                      className={`flex-1 py-3 rounded font-bold text-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2 ${
                        userPred === 'over'
                          ? 'bg-[#2a4a2a] text-[#f4e8d0] shadow-lg'
                          : 'bg-white text-[#2a4a2a] border-2 border-[#2a4a2a] hover:bg-[#2a4a2a] hover:text-[#f4e8d0]'
                      }`}
                    >
                      <TrendingUp className="w-5 h-5" />
                      OVER
                    </button>
                    <button
                      onClick={() => makePrediction(player.id, 'under')}
                      className={`flex-1 py-3 rounded font-bold text-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2 ${
                        userPred === 'under'
                          ? 'bg-[#d4701a] text-[#f4e8d0] shadow-lg'
                          : 'bg-white text-[#d4701a] border-2 border-[#d4701a] hover:bg-[#d4701a] hover:text-[#f4e8d0]'
                      }`}
                    >
                      <TrendingDown className="w-5 h-5" />
                      UNDER
                    </button>
                  </div>

                  {/* Community Predictions */}
                  {allPreds.length > 0 && (
                    <div className="flex items-center gap-2 text-sm text-[#2a4a2a] pt-3 border-t border-[#2a4a2a]/20">
                      <Users className="w-4 h-4" />
                      <span>
                        {overCount} over, {underCount} under ({allPreds.length} total)
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Leaderboard Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-[#f4e8d0] rounded-lg shadow-xl p-6 border-4 border-[#d4701a] sticky top-6">
              <div className="flex items-center gap-2 mb-6">
                <Trophy className="w-6 h-6 text-[#d4701a]" />
                <h2 className="text-2xl font-bold text-[#1a2f1a]" style={{ fontFamily: 'Georgia, serif' }}>
                  Leaderboard
                </h2>
              </div>

              <div className="space-y-3">
                {getLeaderboard().map((user, index) => (
                  <div
                    key={user.name}
                    className={`p-4 rounded ${
                      user.name === username 
                        ? 'bg-[#d4701a] text-[#f4e8d0]' 
                        : 'bg-white text-[#1a2f1a]'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-bold text-lg">
                        #{index + 1} {user.name}
                      </span>
                      <span className="text-2xl font-bold" style={{ fontFamily: 'Georgia, serif' }}>
                        {user.total}
                      </span>
                    </div>
                    <div className="text-sm opacity-80">
                      {user.over} over • {user.under} under
                    </div>
                  </div>
                ))}
                {getLeaderboard().length === 0 && (
                  <div className="text-center text-[#2a4a2a] py-8">
                    No predictions yet. Be the first!
                  </div>
                )}
              </div>

              <div className="mt-6 pt-6 border-t border-[#2a4a2a]/20 text-sm text-[#2a4a2a]">
                <p className="mb-2">
                  <strong>How to play:</strong> Make your over/under predictions for each player's 2026 WAR.
                </p>
                <p>
                  At season's end, whoever has the most correct predictions wins!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default ZIPSWarGame;
