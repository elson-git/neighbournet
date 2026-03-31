import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { Upload, MapPin, IndianRupee, CheckCircle2, Wrench } from 'lucide-react';

export default function LendToolsPage() {
  const [form, setForm] = useState({
    toolName: '',
    fee: '',
    location: '',
    available: true,
    image: null,
  });
  const [submitted, setSubmitted] = useState(false);
  const [preview, setPreview] = useState(null);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm({ ...form, image: file });
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/tools', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          owner_id: localStorage.getItem('userId') || 2, 
          title: form.toolName,
          fee: form.fee,
          location: form.location,
          category: 'Hardware', // Default category for now
          available: form.available
        }),
      });
      
      if (response.ok) {
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          setForm({ toolName: '', fee: '', location: '', available: true, image: null });
          setPreview(null);
        }, 3000);
      } else {
        alert('Failed to add tool. Please ensure the database is running.');
      }
    } catch (err) {
      console.error(err);
      alert('Error connecting to backend!');
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Lend a Tool</h1>
            <p className="text-gray-500">List your tool and earn money when neighbors rent it.</p>
          </div>

          {submitted ? (
            <div className="card p-10 flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-5">
                <CheckCircle2 className="w-10 h-10 text-green-500" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Tool Listed!</h2>
              <p className="text-gray-500">Your tool has been submitted for review and will appear shortly.</p>
            </div>
          ) : (
            <div className="card p-6 lg:p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Tool Name */}
                <div>
                  <label id="lend-tool-name-label" className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Tool Name *
                  </label>
                  <div className="relative">
                    <Wrench className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      id="lend-tool-name"
                      type="text"
                      required
                      placeholder="e.g. Electric Drill, Ladder 12ft…"
                      value={form.toolName}
                      onChange={(e) => setForm({ ...form, toolName: e.target.value })}
                      className="input-field pl-10"
                    />
                  </div>
                </div>

                {/* Image Upload */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Tool Image
                  </label>
                  <label
                    htmlFor="lend-image"
                    className={`flex flex-col items-center justify-center w-full h-40 rounded-2xl border-2 border-dashed cursor-pointer transition-colors ${
                      preview
                        ? 'border-primary-300 bg-primary-50'
                        : 'border-gray-200 bg-gray-50 hover:border-primary-300 hover:bg-primary-50'
                    }`}
                  >
                    {preview ? (
                      <img src={preview} alt="preview" className="h-full w-full object-cover rounded-2xl" />
                    ) : (
                      <div className="text-center">
                        <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-500 font-medium">Click to upload image</p>
                        <p className="text-xs text-gray-400 mt-1">PNG, JPG up to 10MB</p>
                      </div>
                    )}
                    <input id="lend-image" type="file" accept="image/*" className="hidden" onChange={handleFile} />
                  </label>
                </div>

                {/* Fee */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Rent Fee *
                  </label>
                  <div className="relative">
                    <IndianRupee className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      id="lend-fee"
                      type="text"
                      required
                      placeholder="e.g. 150/day"
                      value={form.fee}
                      onChange={(e) => setForm({ ...form, fee: e.target.value })}
                      className="input-field pl-10"
                    />
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Location *
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      id="lend-location"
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
                    <div className="font-semibold text-gray-800">Available for Rent</div>
                    <div className="text-sm text-gray-500 mt-0.5">Turn off if the tool is currently in use</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, available: !form.available })}
                    id="availability-toggle"
                    className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors duration-300 focus:outline-none ${
                      form.available ? 'bg-primary-500' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition-transform duration-300 ${
                        form.available ? 'translate-x-8' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {/* Submit */}
                <button
                  id="lend-submit"
                  type="submit"
                  className="btn-primary w-full py-3.5 text-base"
                >
                  List My Tool
                </button>
              </form>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
