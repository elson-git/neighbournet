import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ShieldCheck, Trash2, Star, LayoutDashboard, Wrench, Users, BarChart3, Bell, Menu, X } from 'lucide-react';

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', id: 'overview' },
  { icon: Wrench, label: 'Manage Tools', id: 'tools' },
  { icon: Users, label: 'Manage Workers', id: 'workers' },
  { icon: BarChart3, label: 'Analytics', id: 'analytics' },
];

const stats = [
  { label: 'Total Tools', value: '248', change: '+12 this week', color: 'from-green-400 to-green-500' },
  { label: 'Total Workers', value: '87', change: '+5 this week', color: 'from-blue-400 to-blue-500' },
  { label: 'Active Rentals', value: '34', change: '8 pending', color: 'from-purple-400 to-purple-500' },
  { label: 'Total Users', value: '1,240', change: '+67 this month', color: 'from-amber-400 to-amber-500' },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [toolList, setToolList] = useState([]);
  const [workerList, setWorkerList] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [removeConfirm, setRemoveConfirm] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const toolsRes = await fetch('/api/tools');
        if (toolsRes.ok) setToolList(await toolsRes.json());
        
        const workersRes = await fetch('/api/workers');
        if (workersRes.ok) setWorkerList(await workersRes.json());
      } catch (err) {
        console.error("Admin fetch error", err);
      }
    };
    fetchData();
  }, []);

  const removeTool = (id) => setToolList((prev) => prev.filter((t) => t.id !== id));
  const removeWorker = (id) => setWorkerList((prev) => prev.filter((w) => w.id !== id));

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Admin Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 text-white flex flex-col transform transition-transform duration-300 lg:static lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 py-5 border-b border-gray-800">
          <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-400 rounded-lg flex items-center justify-center">
            <ShieldCheck className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="font-bold text-white">NeighbourNet</div>
            <div className="text-xs text-gray-500 font-medium">Admin Panel</div>
          </div>
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1">
          {navItems.map(({ icon: Icon, label, id }) => (
            <button
              key={id}
              onClick={() => { setActiveTab(id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeTab === id
                  ? 'bg-white/10 text-white'
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {label}
            </button>
          ))}
        </nav>

        <div className="p-3 border-t border-gray-800">
          <Link
            to="/login"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-400 hover:bg-red-900/30 hover:text-red-400 transition-colors text-sm font-medium"
          >
            ← Back to Site
          </Link>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 text-gray-600"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-lg font-bold text-gray-900 capitalize">{activeTab === 'overview' ? 'Dashboard Overview' : activeTab === 'tools' ? 'Manage Tools' : activeTab === 'workers' ? 'Manage Workers' : 'Analytics'}</h1>
              <p className="text-xs text-gray-500 mt-0.5">Admin Panel</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-gray-100 text-gray-600">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="flex items-center gap-2 pl-3 border-l border-gray-200">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-400 rounded-lg flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-white" />
              </div>
              <div className="hidden sm:block">
                <div className="text-sm font-semibold text-gray-900">{localStorage.getItem('userName') || 'Admin'}</div>
                <div className="text-xs text-gray-500">Superuser</div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          {/* Overview */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
                {stats.map(({ label, value, change, color }) => (
                  <div key={label} className={`bg-gradient-to-br ${color} rounded-2xl p-5 text-white shadow-md`}>
                    <div className="text-3xl font-extrabold mb-1">{value}</div>
                    <div className="text-sm font-semibold opacity-90">{label}</div>
                    <div className="text-xs opacity-75 mt-1">{change}</div>
                  </div>
                ))}
              </div>

              {/* Quick access tables */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="card p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-semibold text-gray-900">Recent Tools</h2>
                    <button onClick={() => setActiveTab('tools')} className="text-sm text-primary-600 font-medium">View all</button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-xs font-semibold text-gray-400 uppercase border-b border-gray-100">
                          <th className="pb-2">Name</th>
                          <th className="pb-2">Owner</th>
                          <th className="pb-2">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {toolList.slice(0, 4).map((t) => (
                          <tr key={t.id} className="hover:bg-gray-50 transition-colors">
                            <td className="py-2.5 font-medium text-gray-800">{t.name}</td>
                            <td className="py-2.5 text-gray-500">{t.owner}</td>
                            <td className="py-2.5">
                              <span className={t.available ? 'badge-available' : 'badge-unavailable'}>
                                {t.available ? 'Available' : 'Rented'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="card p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-semibold text-gray-900">Recent Workers</h2>
                    <button onClick={() => setActiveTab('workers')} className="text-sm text-accent-600 font-medium">View all</button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-xs font-semibold text-gray-400 uppercase border-b border-gray-100">
                          <th className="pb-2">Name</th>
                          <th className="pb-2">Skill</th>
                          <th className="pb-2">Rating</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {workerList.slice(0, 4).map((w) => (
                          <tr key={w.id} className="hover:bg-gray-50 transition-colors">
                            <td className="py-2.5 font-medium text-gray-800">{w.name}</td>
                            <td className="py-2.5 text-gray-500">{w.skill}</td>
                            <td className="py-2.5">
                              <div className="flex items-center gap-1">
                                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                                <span className="font-medium">{w.rating}</span>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Manage Tools */}
          {activeTab === 'tools' && (
            <div className="card overflow-hidden">
              <div className="p-5 border-b border-gray-100 flex items-center justify-between">
                <h2 className="font-semibold text-gray-900 text-lg">Tools ({toolList.length})</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr className="text-left text-xs font-semibold text-gray-400 uppercase">
                      <th className="px-5 py-3">Tool Name</th>
                      <th className="px-5 py-3">Owner</th>
                      <th className="px-5 py-3">Location</th>
                      <th className="px-5 py-3">Availability</th>
                      <th className="px-5 py-3">Rating</th>
                      <th className="px-5 py-3">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {toolList.map((tool) => (
                      <tr key={tool.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <img src={tool.image} alt={tool.name} className="w-9 h-9 rounded-lg object-cover" />
                            <span className="font-medium text-gray-800">{tool.name}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-gray-600">{tool.owner}</td>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-1 text-gray-500">
                            <MapPin className="w-3.5 h-3.5" />
                            {tool.location}
                          </div>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className={tool.available ? 'badge-available' : 'badge-unavailable'}>
                            <span className={`w-1.5 h-1.5 rounded-full ${tool.available ? 'bg-green-500' : 'bg-red-500'}`} />
                            {tool.available ? 'Available' : 'Rented'}
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                            <span className="font-medium text-gray-700">{tool.rating}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3.5">
                          <button
                            onClick={() => removeTool(tool.id)}
                            className="flex items-center gap-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors text-xs font-medium"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                    {toolList.length === 0 && (
                      <tr><td colSpan={6} className="text-center py-10 text-gray-400">No tools listed.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Manage Workers */}
          {activeTab === 'workers' && (
            <div className="card overflow-hidden">
              <div className="p-5 border-b border-gray-100 flex items-center justify-between">
                <h2 className="font-semibold text-gray-900 text-lg">Workers ({workerList.length})</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr className="text-left text-xs font-semibold text-gray-400 uppercase">
                      <th className="px-5 py-3">Name</th>
                      <th className="px-5 py-3">Skill</th>
                      <th className="px-5 py-3">Location</th>
                      <th className="px-5 py-3">Status</th>
                      <th className="px-5 py-3">Rating</th>
                      <th className="px-5 py-3">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {workerList.map((worker) => (
                      <tr key={worker.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <img src={worker.avatar} alt={worker.name} className="w-9 h-9 rounded-full bg-gray-100" />
                            <span className="font-medium text-gray-800">{worker.name}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="bg-accent-100 text-accent-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                            {worker.skill}
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-1 text-gray-500">
                            <MapPin className="w-3.5 h-3.5" />
                            {worker.location}
                          </div>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className={worker.available ? 'badge-available' : 'badge-unavailable'}>
                            <span className={`w-1.5 h-1.5 rounded-full ${worker.available ? 'bg-green-500' : 'bg-red-500'}`} />
                            {worker.available ? 'Available' : 'Busy'}
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                            <span className="font-medium text-gray-700">{worker.rating}</span>
                            <span className="text-gray-400 text-xs">({worker.reviews})</span>
                          </div>
                        </td>
                        <td className="px-5 py-3.5">
                          <button
                            onClick={() => removeWorker(worker.id)}
                            className="flex items-center gap-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors text-xs font-medium"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                    {workerList.length === 0 && (
                      <tr><td colSpan={6} className="text-center py-10 text-gray-400">No workers registered.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Analytics placeholder */}
          {activeTab === 'analytics' && (
            <div className="card p-10 flex flex-col items-center text-center text-gray-400">
              <BarChart3 className="w-16 h-16 mb-4 opacity-30" />
              <h2 className="text-xl font-bold text-gray-600 mb-2">Analytics Coming Soon</h2>
              <p className="text-sm">Charts and insights will appear here in the next update.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
