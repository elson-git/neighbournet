import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import {
  Wrench,
  Users,
  ShieldCheck,
  MapPin,
  Star,
  Clock,
  ArrowRight,
  CheckCircle2,
  Hammer,
  Zap,
} from 'lucide-react';

const features = [
  {
    icon: Wrench,
    title: 'Rent Nearby Tools',
    desc: 'Access hundreds of tools from people in your neighborhood without buying them.',
    color: 'bg-green-50 text-green-600',
  },
  {
    icon: Users,
    title: 'Hire Skilled Workers',
    desc: 'Find trusted electricians, plumbers, carpenters, and more right in your locality.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: ShieldCheck,
    title: 'Verified Listings',
    desc: 'Every tool and worker profile is community-verified for trust and safety.',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    icon: Star,
    title: 'Real Reviews',
    desc: 'Make informed decisions based on honest ratings and reviews from neighbors.',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: MapPin,
    title: 'Hyperlocal',
    desc: 'Everything is within your neighborhood — faster, cheaper, and greener.',
    color: 'bg-rose-50 text-rose-600',
  },
  {
    icon: Clock,
    title: 'Save Time & Money',
    desc: "Stop buying tools you'll use once. Borrow, save, and share with your community.",
    color: 'bg-teal-50 text-teal-600',
  },
];

const steps = [
  {
    step: '01',
    title: 'Create Your Account',
    desc: 'Sign up in seconds and join your neighborhood community on NeighbourNet.',
    icon: CheckCircle2,
  },
  {
    step: '02',
    title: 'Browse Tools or Workers',
    desc: 'Search from a rich catalogue of available tools and skilled local workers.',
    icon: Wrench,
  },
  {
    step: '03',
    title: 'Connect & Complete',
    desc: 'Reach out directly via phone, hire or rent, then leave a review to help others.',
    icon: Users,
  },
];

const testimonials = [
  {
    name: 'Ananya Singh',
    role: 'Homeowner, Noida',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya',
    quote: "Rented a drill for ₹120 instead of buying one for ₹2000. This platform is a game-changer!",
    rating: 5,
  },
  {
    name: 'Raj Patel',
    role: 'Freelance Electrician',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Raj',
    quote: "I got 12 new clients in my first month. NeighbourNet really made a difference for my business.",
    rating: 5,
  },
  {
    name: 'Priya Mehta',
    role: 'Tool Owner, Dwarka',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
    quote: "My idle tools now earn me ₹3000+ a month. Totally worth lending them out!",
    rating: 5,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-24 pb-20 bg-gradient-to-br from-primary-50 via-white to-accent-50 overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-primary-100 rounded-full blur-3xl opacity-40 pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent-100 rounded-full blur-3xl opacity-30 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            {/* Tag */}
            <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
              <Zap className="w-4 h-4" />
              Community-powered sharing
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight mb-6">
              Share Tools.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-400">
                Find Skills.
              </span>
              <br />
              Help Your Neighborhood.
            </h1>

            <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
              NeighbourNet connects people in the same community to share tools, offer skills, and
              help each other complete tasks faster and cheaper.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/rent-tools" className="btn-primary text-base px-8 py-3.5 flex items-center gap-2 group">
                <Wrench className="w-5 h-5" />
                Rent Tools
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/workers" className="btn-accent text-base px-8 py-3.5 flex items-center gap-2 group">
                <Users className="w-5 h-5" />
                Hire Workers
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto">
              {[
                { n: '2,400+', label: 'Tools Listed' },
                { n: '850+', label: 'Workers' },
                { n: '12k+', label: 'Happy Users' },
              ].map(({ n, label }) => (
                <div key={label} className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{n}</div>
                  <div className="text-sm text-gray-500 mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero image placeholder cards */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {[
              { img: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&q=80', label: 'Electric Drill', sub: '₹120/day • Available' },
              { img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80', label: 'Ladders', sub: '₹80/day • Available' },
              { img: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=600&q=80', label: 'Angle Grinder', sub: '₹150/day • Available' },
            ].map(({ img, label, sub }) => (
              <div key={label} className="card card-hover overflow-hidden group">
                <div className="relative h-40 overflow-hidden">
                  <img src={img} alt={label} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute bottom-3 left-3 text-white">
                    <div className="font-semibold text-sm">{label}</div>
                    <div className="text-xs opacity-80">{sub}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-heading">Everything Your Community Needs</h2>
            <p className="section-sub">Built for neighbors, by neighbors — a platform that truly works for everyone.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="card card-hover p-6 group">
                <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-gray-900 text-lg mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24 bg-gradient-to-br from-gray-50 to-primary-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-heading">How It Works</h2>
            <p className="section-sub">Get started in three simple steps and be part of the sharing economy.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* connector line */}
            <div className="hidden md:block absolute top-12 left-1/3 right-1/3 h-0.5 bg-gradient-to-r from-primary-200 to-accent-200" />
            {steps.map(({ step, title, desc, icon: Icon }, i) => (
              <div key={step} className="flex flex-col items-center text-center">
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-400 flex items-center justify-center shadow-lg shadow-primary-200">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-7 h-7 bg-white rounded-full border-2 border-primary-300 flex items-center justify-center text-xs font-bold text-primary-600">
                    {i + 1}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-heading">Loved by the Community</h2>
            <p className="section-sub">See what your neighbors are saying about NeighbourNet.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(({ name, role, avatar, quote, rating }) => (
              <div key={name} className="card card-hover p-6">
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-gray-600 leading-relaxed mb-6 italic">"{quote}"</p>
                <div className="flex items-center gap-3">
                  <img src={avatar} alt={name} className="w-10 h-10 rounded-full bg-gray-100" />
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{name}</div>
                    <div className="text-xs text-gray-500">{role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 bg-gradient-to-r from-primary-500 to-accent-500">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <Hammer className="w-14 h-14 mx-auto mb-6 opacity-80" />
          <h2 className="text-4xl font-extrabold mb-4">Ready to Share & Earn?</h2>
          <p className="text-lg opacity-90 mb-8">
            Join thousands of neighbors already helping each other. List your tools or skills today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/dashboard" className="bg-white text-primary-600 font-bold px-8 py-3.5 rounded-xl hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
              Get Started Free
            </Link>
            <Link to="/lend-tools" className="bg-white/20 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-white/30 transition-all duration-200 border border-white/30">
              List a Tool
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-400 rounded-lg flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-xl text-white">
                  Neighbour<span className="text-primary-400">Net</span>
                </span>
              </div>
              <p className="text-sm leading-relaxed max-w-xs">
                Building stronger communities through the power of sharing tools, skills, and support.
              </p>
            </div>
            {[
              { heading: 'Platform', links: ['Rent Tools', 'Hire Workers', 'Lend Tools', 'Become a Worker'] },
              { heading: 'Support', links: ['Help Center', 'Safety Tips', 'Community Rules', 'Contact Us'] },
            ].map(({ heading, links }) => (
              <div key={heading}>
                <h4 className="text-white font-semibold mb-4">{heading}</h4>
                <ul className="space-y-2 text-sm">
                  {links.map((l) => (
                    <li key={l}>
                      <a href="#" className="hover:text-white transition-colors">{l}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <p>© 2025 NeighbourNet. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
