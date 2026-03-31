import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Modal from '../components/Modal';
import { MapPin, Star, Search, Phone, X, Filter } from 'lucide-react';

export default function WorkersPage() {
  const [search, setSearch] = useState('');
  const [filterAvail, setFilterAvail] = useState('all');
  const [selected, setSelected] = useState(null);
  const [workers, setWorkers] = useState([]);

  useEffect(() => {
    const fetchWorkers = async () => {
      try {
        const response = await fetch('/api/workers');
        if (response.ok) {
          const data = await response.json();
          setWorkers(data);
        }
      } catch (err) {
        console.error("Fetch error", err);
      }
    };
    fetchWorkers();
  }, []);

  const filtered = workers.filter((w) => {
    const matchSearch =
      (w.name || '').toLowerCase().includes(search.toLowerCase()) ||
      (w.skill || '').toLowerCase().includes(search.toLowerCase()) ||
      (w.location || '').toLowerCase().includes(search.toLowerCase());
    const matchAvail =
      filterAvail === 'all' ||
      (filterAvail === 'available' && w.available) ||
      (filterAvail === 'unavailable' && !w.available);
    return matchSearch && matchAvail;
  });

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Workers Nearby</h1>
          <p className="text-gray-500">Find skilled local workers ready to help you today.</p>
        </div>

        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              id="worker-search"
              type="text"
              placeholder="Search by name, skill, location…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field pl-10"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-400" />
            {['all', 'available', 'unavailable'].map((f) => (
              <button
                key={f}
                onClick={() => setFilterAvail(f)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  filterAvail === f
                    ? 'bg-accent-500 text-white'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-accent-300 hover:text-accent-600'
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <p className="text-sm text-gray-500 mb-5">
          Showing <span className="font-semibold text-gray-700">{filtered.length}</span> workers
        </p>

        {/* Workers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((worker) => (
            <div key={worker.id} className="card card-hover p-5 flex flex-col">
              {/* Header */}
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={worker.avatar}
                  alt={worker.name}
                  className="w-16 h-16 rounded-2xl bg-gray-100 flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-gray-900 text-base truncate">{worker.name}</h3>
                  <div className="inline-flex items-center gap-1 bg-accent-100 text-accent-700 text-xs font-semibold px-2 py-0.5 rounded-full mt-1">
                    {worker.skill}
                  </div>
                </div>
                <span className={worker.available ? 'badge-available self-start' : 'badge-unavailable self-start'}>
                  <span className={`w-1.5 h-1.5 rounded-full ${worker.available ? 'bg-green-500' : 'bg-red-500'}`} />
                  {worker.available ? 'Available' : 'Busy'}
                </span>
              </div>

              {/* Details */}
              <div className="space-y-2 text-sm text-gray-500 mb-5 flex-1">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-gray-400" />
                  <span>{worker.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-gray-900 text-base">{worker.fee}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span className="font-medium text-gray-700">{worker.rating}</span>
                  <span className="text-gray-400">({worker.reviews} reviews)</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 mt-auto">
                <button
                  onClick={() => setSelected(worker)}
                  className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:border-accent-300 hover:text-accent-600 transition-colors"
                >
                  View Profile
                </button>
                <button
                  disabled={!worker.available}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    worker.available
                      ? 'bg-accent-500 hover:bg-accent-600 text-white shadow-sm hover:shadow-md'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  Hire
                </button>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="col-span-3 flex flex-col items-center py-20 text-gray-400">
              <Search className="w-14 h-14 mb-4 opacity-30" />
              <p className="text-lg font-medium">No workers found</p>
            </div>
          )}
        </div>
      </main>

      {/* Worker Detail Modal */}
      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={selected?.name}>
        {selected && (
          <div>
            <div className="flex flex-col items-center mb-6">
              <img src={selected.avatar} alt={selected.name} className="w-24 h-24 rounded-2xl bg-gray-100 mb-3" />
              <div className="inline-flex items-center gap-1 bg-accent-100 text-accent-700 text-sm font-semibold px-3 py-1 rounded-full">
                {selected.skill}
              </div>
            </div>
            <div className="space-y-2 text-sm mb-6">
              {[
                { label: 'Location', value: selected.location },
                { label: 'Work Fee', value: selected.fee },
                { label: 'Rating', value: `⭐ ${selected.rating} (${selected.reviews} reviews)` },
                { label: 'Status', value: selected.available ? '🟢 Available' : '🔴 Busy' },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                  <span className="text-gray-500 font-medium">{label}</span>
                  <span className="text-gray-900 font-semibold">{value}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <a href={`tel:${selected.phone}`} className="flex-1 btn-secondary flex items-center justify-center gap-2 py-2.5">
                <Phone className="w-4 h-4" /> Call
              </a>
              {selected.available && (
                <button className="flex-1 btn-accent py-2.5">Hire Now</button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
