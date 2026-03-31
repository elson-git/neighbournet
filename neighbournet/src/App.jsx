import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import UserDashboard from './pages/UserDashboard';
import RentToolsPage from './pages/RentToolsPage';
import LendToolsPage from './pages/LendToolsPage';
import WorkersPage from './pages/WorkersPage';
import BecomeWorkerPage from './pages/BecomeWorkerPage';
import RatingsPage from './pages/RatingsPage';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/rent-tools" element={<RentToolsPage />} />
        <Route path="/lend-tools" element={<LendToolsPage />} />
        <Route path="/workers" element={<WorkersPage />} />
        <Route path="/become-worker" element={<BecomeWorkerPage />} />
        <Route path="/ratings" element={<RatingsPage />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}
