import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Signup, Login } from './pages/Auth';
import { Dashboard } from './pages/Dashboard';
import { VehicleRegistry } from './pages/Vehicles';
import { TripDispatcher } from './pages/Dispatch';
import { MaintenanceLogs } from './pages/Maintenance';
import { Expenses } from './pages/Expenses';
import { DriverPerformance } from './pages/Drivers';
import { OperationalAnalytics } from './pages/Analytics';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Routes */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        {/* Dashboard Routes */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/vehicles" element={<VehicleRegistry />} />
        <Route path="/dispatch" element={<TripDispatcher />} />
        <Route path="/maintenance" element={<MaintenanceLogs />} />
        <Route path="/expenses" element={<Expenses />} />
        <Route path="/drivers" element={<DriverPerformance />} />
        <Route path="/analytics" element={<OperationalAnalytics />} />

        {/* Default Redirects */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
