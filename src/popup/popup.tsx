import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { Leaf, Droplets, Zap, TrendingUp, Award, BarChart3 } from 'lucide-react';
import { StorageManager, UserData, ProductAnalysis } from '../utils/storage';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const Dashboard: React.FC = () => {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [recentAnalyses, setRecentAnalyses] = useState<ProductAnalysis[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [user, analyses] = await Promise.all([
        StorageManager.getUserData(),
        StorageManager.getRecentAnalyses(5)
      ]);
      setUserData(user);
      setRecentAnalyses(analyses);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-eco-green"></div>
      </div>
    );
  }

  if (!userData) {
    return (
      <div className="p-6 text-center">
        <div className="text-eco-green text-4xl mb-4">🌱</div>
        <h2 className="text-xl font-semibold mb-2">Welcome to CarbonLens!</h2>
        <p className="text-gray-600">Start shopping sustainably to see your impact here.</p>
      </div>
    );
  }

  const weeklyData = userData.weeklyEmissions.map((emissions, index) => ({
    day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][index],
    emissions
  }));

  return (
    <div className="w-96 h-96 bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-eco-green to-eco-light-green p-4 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">CarbonLens</h1>
            <p className="text-sm opacity-90">Your Sustainability Dashboard</p>
          </div>
          <div className="text-2xl">🌱</div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="p-4 grid grid-cols-2 gap-4">
        <div className="bg-eco-light-green p-3 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <Leaf className="w-4 h-4 text-eco-green" />
            <span className="text-sm font-medium text-gray-700">CO₂ Saved</span>
          </div>
          <div className="text-2xl font-bold text-eco-green">
            {userData.totalEmissionsSaved.toFixed(1)} kg
          </div>
        </div>

        <div className="bg-blue-50 p-3 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <Droplets className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-gray-700">Water Saved</span>
          </div>
          <div className="text-2xl font-bold text-blue-600">
            {userData.totalWaterSaved.toFixed(0)} L
          </div>
        </div>

        <div className="bg-yellow-50 p-3 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <Award className="w-4 h-4 text-yellow-600" />
            <span className="text-sm font-medium text-gray-700">Eco Choices</span>
          </div>
          <div className="text-2xl font-bold text-yellow-600">
            {userData.ecoChoices}
          </div>
        </div>

        <div className="bg-purple-50 p-3 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <BarChart3 className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium text-gray-700">Products</span>
          </div>
          <div className="text-2xl font-bold text-purple-600">
            {userData.productsAnalyzed}
          </div>
        </div>
      </div>

      {/* Weekly Chart */}
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-eco-green" />
          Weekly Impact
        </h3>
        <div className="h-32">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="emissions" 
                stroke="#43A047" 
                strokeWidth={2}
                dot={{ fill: '#43A047', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Analyses */}
      {recentAnalyses.length > 0 && (
        <div className="p-4 border-t">
          <h3 className="text-lg font-semibold mb-3">Recent Analyses</h3>
          <div className="space-y-2">
            {recentAnalyses.map((analysis, index) => (
              <div key={analysis.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-900 truncate">
                    {analysis.productInfo.title}
                  </div>
                  <div className="text-xs text-gray-500">
                    {analysis.sustainabilityData.sustainabilityScore}/100 • {analysis.sustainabilityData.carbonFootprint.toFixed(1)} kg CO₂
                  </div>
                </div>
                <div className="ml-2">
                  {analysis.userChoice === 'avoided' ? (
                    <span className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">Avoided</span>
                  ) : analysis.userChoice === 'purchased' ? (
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Purchased</span>
                  ) : (
                    <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">Analyzed</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="p-4 bg-gray-50 text-center">
        <p className="text-xs text-gray-600">
          Making sustainability visible, one click at a time 🌱
        </p>
      </div>
    </div>
  );
};

// Initialize the dashboard
const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<Dashboard />);
}
