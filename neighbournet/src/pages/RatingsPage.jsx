import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import StarRating from '../components/StarRating';
import { reviews, tools, workers } from '../data/mockData';
import { CheckCircle2, Star } from 'lucide-react';

export default function RatingsPage() {
  const [ratingType, setRatingType] = useState('tool');
  const [selectedTarget, setSelectedTarget] = useState('');
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [allReviews, setAllReviews] = useState(reviews);

  const targets = ratingType === 'tool'
    ? tools.map((t) => t.name)
    : workers.map((w) => w.name);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newReview = {
      id: allReviews.length + 1,
      reviewer: 'You',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=You',
      target: selectedTarget,
      type: ratingType,
      rating,
      comment,
      date: 'Just now',
    };
    setAllReviews([newReview, ...allReviews]);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setRating(0);
      setComment('');
      setSelectedTarget('');
    }, 2500);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Ratings & Reviews</h1>
          <p className="text-gray-500">Share your experience and help the community make better decisions.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Review Form */}
          <div className="card p-6 lg:p-8">
            <h2 className="font-semibold text-gray-900 text-lg mb-6">Write a Review</h2>

            {submitted ? (
              <div className="flex flex-col items-center py-8 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg">Review Submitted!</h3>
                <p className="text-gray-500 text-sm mt-1">Thank you for helping the community.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Type Toggle */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Reviewing</label>
                  <div className="flex gap-2 p-1 bg-gray-100 rounded-xl">
                    {['tool', 'worker'].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => { setRatingType(t); setSelectedTarget(''); }}
                        className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                          ratingType === t
                            ? 'bg-white shadow-sm text-gray-900'
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                      >
                        {t === 'tool' ? '🔧 A Tool' : '👷 A Worker'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Select Target */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Select {ratingType === 'tool' ? 'Tool' : 'Worker'} *
                  </label>
                  <select
                    id="review-target"
                    required
                    value={selectedTarget}
                    onChange={(e) => setSelectedTarget(e.target.value)}
                    className="input-field"
                  >
                    <option value="">-- Choose --</option>
                    {targets.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                {/* Star Rating */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Your Rating *</label>
                  <StarRating value={rating} onChange={setRating} />
                </div>

                {/* Comment */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Review *</label>
                  <textarea
                    id="review-comment"
                    required
                    rows={4}
                    placeholder="Share your experience in detail…"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="input-field resize-none"
                  />
                </div>

                <button
                  id="review-submit"
                  type="submit"
                  disabled={rating === 0}
                  className="btn-primary w-full py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Submit Review
                </button>
              </form>
            )}
          </div>

          {/* Reviews List */}
          <div>
            <h2 className="font-semibold text-gray-900 text-lg mb-4">Community Reviews</h2>
            <div className="space-y-4">
              {allReviews.map((rev) => (
                <div key={rev.id} className="card p-5">
                  <div className="flex items-start gap-3 mb-3">
                    <img src={rev.avatar} alt={rev.reviewer} className="w-10 h-10 rounded-full bg-gray-100 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-gray-900 text-sm">{rev.reviewer}</span>
                        <span className="text-gray-400 text-xs">•</span>
                        <span className="text-xs text-gray-500">{rev.date}</span>
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <div className="flex">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 ${i < rev.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-100'}`}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-gray-500 capitalize">{rev.target}</span>
                      </div>
                    </div>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${
                      rev.type === 'tool' ? 'bg-primary-100 text-primary-700' : 'bg-accent-100 text-accent-700'
                    }`}>
                      {rev.type}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{rev.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
