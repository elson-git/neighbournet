import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Modal from '../components/Modal';
import { MapPin, Phone, Star, Search, Filter, X } from 'lucide-react';

export default function RentToolsPage() {
  const [search, setSearch] = useState('');
  const [filterAvail, setFilterAvail] = useState('all');
  const [selected, setSelected] = useState(null);
  const [tools, setTools] = useState([]);

  useEffect(() => {
    const fetchTools = async () => {
      try {
        const response = await fetch('/api/tools');
        if (response.ok) {
          const data = await response.json();
          setTools(data);
        }
      } catch (error) {
        console.error("Failed to fetch tools", error);
      }
    };
    fetchTools();
  }, []);

  const filtered = tools.filter((t) => {
    const toolName = (t.name || '').toLowerCase();
    const toolLoc = (t.location || t.address || '').toLowerCase();
    const searchTerm = search.toLowerCase();
    
    const matchSearch = toolName.includes(searchTerm) || toolLoc.includes(searchTerm);
    const matchAvail =
      filterAvail === 'all' ||
      (filterAvail === 'available' && t.available) ||
      (filterAvail === 'unavailable' && !t.available);
    return matchSearch && matchAvail;
  });

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Rent Tools</h1>
          <p className="text-gray-500">Browse tools available in your neighborhood.</p>
        </div>

        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              id="tool-search"
              type="text"
              placeholder="Search tools, locations…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field pl-10"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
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
                    ? 'bg-primary-500 text-white shadow-sm'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-primary-300 hover:text-primary-600'
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <p className="text-sm text-gray-500 mb-5">
          Showing <span className="font-semibold text-gray-700">{filtered.length}</span> tools
        </p>

        {/* Tool Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((tool) => (
            <div
              key={tool.id}
              onClick={() => setSelected(tool)}
              className="card card-hover overflow-hidden cursor-pointer group"
            >
              {/* Image */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={tool.image}
                  alt={tool.name}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                {/* Availability Badge */}
                <div className="absolute top-3 right-3">
                  <span className={tool.available ? 'badge-available' : 'badge-unavailable'}>
                    <span className={`w-1.5 h-1.5 rounded-full ${tool.available ? 'bg-green-500' : 'bg-red-500'}`} />
                    {tool.available ? 'Available' : 'Not Available'}
                  </span>
                </div>
                {/* Category */}
                <div className="absolute bottom-3 left-3">
                  <span className="bg-white/90 text-gray-700 text-xs font-medium px-2.5 py-1 rounded-full">
                    {tool.category}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-gray-900 text-base leading-tight">{tool.name}</h3>
                  <div className="flex items-center gap-1 flex-shrink-0 ml-2">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span className="text-xs font-medium text-gray-700">{tool.rating}</span>
                  </div>
                </div>

                <div className="space-y-1.5 text-sm text-gray-500">
                  <div className="flex items-center gap-1.5">
                    <span className="font-medium text-gray-800 text-base">{tool.fee}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                    <span>{tool.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3.5 h-3.5 text-gray-400 flex-shrink-0 text-center text-xs">👤</span>
                    <span>{tool.owner}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                    <span className="text-primary-600 font-medium">{tool.phone}</span>
                  </div>
                </div>

                <button
                  className={`mt-4 w-full py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    tool.available
                      ? 'bg-primary-500 hover:bg-primary-600 text-white shadow-sm hover:shadow-md'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                  disabled={!tool.available}
                >
                  {tool.available ? 'Rent Now' : 'Not Available'}
                </button>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="col-span-3 flex flex-col items-center py-20 text-gray-400">
              <Search className="w-14 h-14 mb-4 opacity-30" />
              <p className="text-lg font-medium">No tools found</p>
              <p className="text-sm">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </main>

      {/* Tool Detail Modal */}
      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={selected?.name}>
        {selected && (
          <div>
            <div className="rounded-xl overflow-hidden h-48 mb-6">
              <img src={selected.image} alt={selected.name} className="w-full h-full object-cover" />
            </div>
            <div className="space-y-3 text-sm">
              {[
                { label: 'Fee', value: selected.fee },
                { label: 'Owner', value: selected.owner },
                { label: 'Phone', value: selected.phone },
                { label: 'Location', value: selected.location },
                { label: 'Category', value: selected.category },
                { label: 'Rating', value: `⭐ ${selected.rating}` },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                  <span className="text-gray-500 font-medium">{label}</span>
                  <span className="text-gray-900 font-semibold">{value}</span>
                </div>
              ))}
              <div className="flex items-center justify-between py-2">
                <span className="text-gray-500 font-medium">Status</span>
                <span className={selected.available ? 'badge-available' : 'badge-unavailable'}>
                  <span className={`w-1.5 h-1.5 rounded-full ${selected.available ? 'bg-green-500' : 'bg-red-500'}`} />
                  {selected.available ? 'Available' : 'Not Available'}
                </span>
              </div>
            </div>
            {selected.available && (
              <button className="btn-primary w-full mt-6 py-3">Confirm Rental</button>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
