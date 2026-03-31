import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, ShieldCheck, User, Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const [mode, setMode] = useState(null); // 'admin' | 'user'
  const [showPw, setShowPw] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '', phoneNumber: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (isSignup && mode === 'user') {
      try {
        const response = await fetch('/api/users', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        
        if (response.ok) {
          alert('Sign up successful! You can now log in.');
          setIsSignup(false);
          setForm({ ...form, password: '' });
        } else {
          const resBody = await response.json();
          alert(`Sign up failed: ${resBody.error || 'Unknown error'}`);
        }
      } catch (err) {
        console.error(err);
        alert('Error connecting to backend!');
      }
      return;
    }

    // Normal login flow 
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: form.email, password: form.password }),
      });

      if (response.ok) {
        const data = await response.json();
        // Save user details to localStorage
        localStorage.setItem('userId', data.user_id);
        localStorage.setItem('userName', data.first_name);
        
        // Navigate based on actual database role
        if (data.role === 'admin' || mode === 'admin') navigate('/admin');
        else navigate('/dashboard');
      } else {
        const errorData = await response.json();
        alert(`Login Failed: ${errorData.error}`);
      }
    } catch (err) {
      console.error(err);
      alert('Error connecting to login server!');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50 flex flex-col items-center justify-center px-4 py-12">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 mb-10">
        <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-accent-400 rounded-xl flex items-center justify-center shadow-md">
          <MapPin className="w-5 h-5 text-white" />
        </div>
        <span className="font-extrabold text-2xl text-gray-900">
          Neighbour<span className="text-primary-500">Net</span>
        </span>
      </Link>

      {!mode ? (
        /* Login type selection */
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
            <p className="text-gray-500">Choose how you want to log in</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setMode('user')}
              className="card card-hover p-8 flex flex-col items-center gap-4 cursor-pointer border-2 border-transparent hover:border-primary-300 active:scale-95 transition-all duration-200"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center">
                <User className="w-8 h-8 text-primary-500" />
              </div>
              <div className="text-center">
                <div className="font-bold text-gray-900 text-lg">User</div>
                <div className="text-sm text-gray-500 mt-1">Browse tools & hire workers</div>
              </div>
            </button>
            <button
              onClick={() => setMode('admin')}
              className="card card-hover p-8 flex flex-col items-center gap-4 cursor-pointer border-2 border-transparent hover:border-accent-300 active:scale-95 transition-all duration-200"
            >
              <div className="w-16 h-16 bg-accent-100 rounded-2xl flex items-center justify-center">
                <ShieldCheck className="w-8 h-8 text-accent-500" />
              </div>
              <div className="text-center">
                <div className="font-bold text-gray-900 text-lg">Admin</div>
                <div className="text-sm text-gray-500 mt-1">Manage platform content</div>
              </div>
            </button>
          </div>
        </div>
      ) : (
        /* Login form */
        <div className="w-full max-w-md">
          <div className="card p-8 shadow-hover">
            {/* Header */}
            <div className="flex items-center gap-3 mb-8">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${mode === 'admin' ? 'bg-accent-100' : 'bg-primary-100'}`}>
                {mode === 'admin'
                  ? <ShieldCheck className="w-5 h-5 text-accent-500" />
                  : <User className="w-5 h-5 text-primary-500" />}
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  {mode === 'admin' ? 'Admin Login' : 'User Login'}
                </h1>
                <p className="text-sm text-gray-500">
                  {mode === 'admin' ? 'Platform administration panel' : 'Access your dashboard'}
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {isSignup && mode === 'user' && (
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">First Name</label>
                      <input
                        required
                        placeholder="John"
                        value={form.firstName || ''}
                        onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                        className="input-field"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Last Name</label>
                      <input
                        required
                        placeholder="Doe"
                        value={form.lastName || ''}
                        onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                        className="input-field"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
                    <input
                      required
                      placeholder="9876543210"
                      value={form.phoneNumber || ''}
                      onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
                      className="input-field"
                    />
                  </div>
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Email Address
                </label>
                <input
                  id="login-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPw ? 'text' : 'password'}
                    required
                    placeholder="••••••••"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="input-field pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(!showPw)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPw ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {!isSignup && (
                  <div className="flex justify-end mt-1.5">
                    <a href="#" className="text-xs text-primary-600 hover:text-primary-700 font-medium">
                      Forgot password?
                    </a>
                  </div>
                )}
              </div>
              <button
                type="submit"
                id="login-submit"
                className={`w-full font-semibold py-3 rounded-xl text-white transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 ${
                  mode === 'admin'
                    ? 'bg-gradient-to-r from-accent-500 to-accent-600'
                    : 'bg-gradient-to-r from-primary-500 to-primary-600'
                }`}
              >
                {isSignup ? 'Create Account' : (mode === 'admin' ? 'Login as Admin' : 'Login as User')}
              </button>
            </form>

            {mode === 'user' && (
              <div className="mt-6 text-center text-sm text-gray-500">
                {isSignup ? 'Already have an account? ' : "Don't have an account? "}
                <button type="button" onClick={() => setIsSignup(!isSignup)} className="text-primary-600 font-semibold hover:text-primary-700">
                  {isSignup ? 'Log in' : 'Sign up'}
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => setMode(null)}
            className="mt-4 w-full text-center text-sm text-gray-500 hover:text-gray-800 transition-colors"
          >
            ← Back to login options
          </button>
        </div>
      )}
    </div>
  );
}
