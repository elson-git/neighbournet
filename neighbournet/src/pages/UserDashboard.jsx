import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { Wrench, Users, PackagePlus, FileText, TrendingUp, Bell, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const summaryCards = [
  {
    label: 'Tools Available',
    value: '24',
    icon: Wrench,
    change: '+3 this week',
    color: 'bg-green-50',
    iconColor: 'text-green-500',
    link: '/rent-tools',
  },
  {
    label: 'Workers Nearby',
    value: '12',
    icon: Users,
    change: '5 available now',
    color: 'bg-blue-50',
    iconColor: 'text-blue-500',
    link: '/workers',
  },
  {
    label: 'Your Listed Tools',
    value: '3',
    icon: PackagePlus,
    change: '2 rented out',
    color: 'bg-purple-50',
    iconColor: 'text-purple-500',
    link: '/lend-tools',
  },
  {
    label: 'Work Requests',
    value: '5',
    icon: FileText,
    change: '2 pending',
    color: 'bg-amber-50',
    iconColor: 'text-amber-500',
    link: '/ratings',
  },
];

const recentActivity = [
  { text: 'Rahul rented your Electric Drill', time: '2 hours ago', color: 'bg-green-400' },
  { text: 'Mohit accepted your hire request', time: '5 hours ago', color: 'bg-blue-400' },
  { text: 'New review received on Ladder', time: 'Yesterday', color: 'bg-amber-400' },
  { text: 'Your Angle Grinder listing was approved', time: '2 days ago', color: 'bg-purple-400' },
];

export default function UserDashboard() {
  const [tools, setTools] = useState([]);
  const [workers, setWorkers] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const toolsRes = await fetch('/api/tools');
        if (toolsRes.ok) {
          const toolsData = await toolsRes.json();
          setTools(toolsData);
        }

        const workersRes = await fetch('/api/workers');
        if (workersRes.ok) {
          const workersData = await workersRes.json();
          setWorkers(workersData);
        }
      } catch (err) {
        console.error("Fetch error", err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Good morning, {localStorage.getItem('userName') || 'User'} 👋
            </h1>
            <p className="text-gray-500 mt-1">Here's what's happening in your neighborhood today.</p>
          </div>
          <button className="relative p-2.5 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <Bell className="w-5 h-5 text-gray-600" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
          {summaryCards.map(({ label, value, icon: Icon, change, color, iconColor, link }) => (
            <Link key={label} to={link} className="card card-hover p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className={`w-11 h-11 rounded-xl ${color} flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${iconColor}`} />
                </div>
                <ChevronRight className="w-4 h-4 text-gray-300" />
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">{value}</div>
                <div className="text-sm text-gray-600 font-medium mt-0.5">{label}</div>
                <div className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-green-500" />
                  {change}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Body grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Nearby Tools */}
          <div className="lg:col-span-2 card p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold text-gray-900 text-lg">Nearby Tools</h2>
              <Link to="/rent-tools" className="text-sm text-primary-600 font-medium hover:text-primary-700 flex items-center gap-1">
                View all <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-3">
              {tools.slice(0, 4).map((tool) => (
                <div key={tool.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors group">
                  <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
                    <img src={tool.image} alt={tool.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-gray-800 text-sm">{tool.name || 'Untitled Tool'}</div>
                    <div className="text-xs text-gray-500">{tool.location || tool.address || 'Remote'}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-gray-900 text-sm">{tool.fee}</div>
                    <span className={tool.available ? 'badge-available' : 'badge-unavailable'}>
                      <span className={`w-1.5 h-1.5 rounded-full ${tool.available ? 'bg-green-500' : 'bg-red-500'}`} />
                      {tool.available ? 'Available' : 'Rented'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Activity + Workers */}
          <div className="space-y-6">
            {/* Recent Activity */}
            <div className="card p-6">
              <h2 className="font-semibold text-gray-900 text-lg mb-4">Recent Activity</h2>
              <div className="space-y-3">
                {recentActivity.map(({ text, time, color }) => (
                  <div key={text} className="flex items-start gap-3">
                    <div className={`w-2 h-2 rounded-full ${color} mt-1.5 flex-shrink-0`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-700 leading-snug">{text}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Workers */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-gray-900 text-lg">Top Workers</h2>
                <Link to="/workers" className="text-sm text-accent-600 font-medium hover:text-accent-700 flex items-center gap-1">
                  See all <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="space-y-3">
                {workers.slice(0, 3).map((w) => (
                  <div key={w.id} className="flex items-center gap-3">
                    <img src={w.avatar} alt={w.name} className="w-10 h-10 rounded-full bg-gray-100 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-gray-800 truncate">{w.name}</div>
                      <div className="text-xs text-gray-500">{w.skill}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-gray-900">⭐ {w.rating}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
