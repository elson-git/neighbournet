import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { MapPin, IndianRupee, Briefcase, CheckCircle2 } from 'lucide-react';

const skills = ['Electrician', 'Plumber', 'Carpenter', 'Painter', 'Welder', 'AC Repair', 'Mason', 'Drilling', 'Other'];

export default function BecomeWorkerPage() {
  const [form, setForm] = useState({
    name: '',
    skill: '',
    fee: '',
    location: '',
    available: true,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', skill: '', fee: '', location: '', available: true });
    }, 3000);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Become a Worker</h1>
            <p className="text-gray-500">Register your skills and start earning from your neighborhood.</p>
          </div>

          {/* Benefits Banner */}
          <div className="bg-gradient-to-r from-accent-500 to-accent-600 rounded-2xl p-5 mb-8 text-white">
            <div className="flex items-center gap-4">
              <Briefcase className="w-10 h-10 opacity-80 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-lg">Earn from your skills!</h3>
                <p className="text-sm opacity-90 mt-0.5">
                  Over 850 workers are already earning ₹15,000+ monthly on NeighbourNet.
                </p>
              </div>
            </div>
          </div>

          {submitted ? (
            <div className="card p-10 flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-5">
                <CheckCircle2 className="w-10 h-10 text-green-500" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">You're registered!</h2>
              <p className="text-gray-500">Your worker profile is under review. You'll receive jobs soon.</p>
            </div>
          ) : (
            <div className="card p-6 lg:p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name *</label>
                  <input
                    id="worker-name"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="input-field"
                  />
                </div>

                {/* Skill Selection */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Skill *</label>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setForm({ ...form, skill: s })}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                          form.skill === s
                            ? 'bg-accent-500 text-white shadow-sm'
                            : 'bg-gray-100 text-gray-600 hover:bg-accent-100 hover:text-accent-700'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Work Fee */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Work Fee *</label>
                  <div className="relative">
                    <IndianRupee className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      id="worker-fee"
                      type="text"
                      required
                      placeholder="e.g. 500/visit or 600/day"
                      value={form.fee}
                      onChange={(e) => setForm({ ...form, fee: e.target.value })}
                      className="input-field pl-10"
                    />
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Location *</label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      id="worker-location"
                      type="text"
                      required
                      placeholder="Sector 12, Noida"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      className="input-field pl-10"
                    />
                  </div>
                </div>

                {/* Availability Toggle */}
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div>
                    <div className="font-semibold text-gray-800">Currently Available</div>
                    <div className="text-sm text-gray-500 mt-0.5">Show yourself as available for hire</div>
                  </div>
                  <button
                    type="button"
                    id="worker-availability-toggle"
                    onClick={() => setForm({ ...form, available: !form.available })}
                    className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors duration-300 ${
                      form.available ? 'bg-accent-500' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition-transform duration-300 ${
                        form.available ? 'translate-x-8' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <button
                  id="become-worker-submit"
                  type="submit"
                  disabled={!form.skill}
                  className="btn-accent w-full py-3.5 text-base disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Register as Worker
                </button>
              </form>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
