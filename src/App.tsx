import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from './layouts/AdminLayout'; // Updated import
import ManageBooks from './pages/admin/ManageBooks';
import BookAnalytics from './pages/admin/BookAnalytics';
import MonthlyTrend from './pages/admin/MonthlyTrend';
import GenerateDistribution from './pages/admin/GenerateDistribution';
import CustomerDashboard from './pages/CustomerDashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
import { BookProvider } from './context/BookContext';

const App: React.FC = () => {
  return (
    <BookProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Customer Route - Standalone Layout */}
          <Route path="/customer" element={<CustomerDashboard />} />

          {/* Admin Routes - Admin Layout */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="manage" replace />} />
            <Route path="manage" element={<ManageBooks />} />
            <Route path="analytics" element={<BookAnalytics />} />
            <Route path="trends" element={<MonthlyTrend />} />
            <Route path="distribution" element={<GenerateDistribution />} />
          </Route>

          {/* Default Redirect */}
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </BookProvider>
  );
};

export default App;
