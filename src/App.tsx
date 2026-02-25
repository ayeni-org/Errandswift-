/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import UserDashboard from './pages/UserDashboard';
import RunnerDashboard from './pages/RunnerDashboard';
import CreateErrandStep1 from './pages/CreateErrandStep1';
import CreateErrandStep2 from './pages/CreateErrandStep2';
import CreateErrandStep3 from './pages/CreateErrandStep3';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/runner-dashboard" element={<RunnerDashboard />} />
        <Route path="/create-errand" element={<CreateErrandStep1 />} />
        <Route path="/create-errand/step2" element={<CreateErrandStep2 />} />
        <Route path="/create-errand/step3" element={<CreateErrandStep3 />} />
      </Routes>
    </Router>
  );
}
