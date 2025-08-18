import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Home from "../screens/home/Home";
import Login from "../screens/login/Login";
import Register from "../screens/register/Register";

// User Screens
import Dashboard from "../screens/user/Dashboard";
import Uploadtest from "../screens/user/Uploadtest";
import Bookinghistory from "../screens/user/Bookinghistory";

// Lab Screens
import Labdashboard from "../screens/lab/Labdashboard";
import Orders from "../screens/lab/Orders";
import Reports from "../screens/lab/Reports";

// Admin Screens
import Admindashboard from "../screens/admin/Admindashboard";
import Manageusers from "../screens/admin/Manageusers";
import Managelabs from "../screens/admin/Managelabs";

import ProtectedRoute from "./Protectedroutes";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const AppRoutes = () => {
  return (
    <>
      <Navbar />
      <div className="flex-grow-1">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* User Routes */}
          <Route
            path="/user/dashboard"
            element={
              <ProtectedRoute roles={["User"]}>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/user/upload"
            element={
              <ProtectedRoute roles={["User"]}>
                <Uploadtest />
              </ProtectedRoute>
            }
          />
          <Route
            path="/user/history"
            element={
              <ProtectedRoute roles={["User"]}>
                <Bookinghistory />
              </ProtectedRoute>
            }
          />

          {/* Lab Routes */}
          <Route
            path="/lab/dashboard"
            element={
              <ProtectedRoute roles={["Lab"]}>
                <Labdashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/lab/orders"
            element={
              <ProtectedRoute roles={["Lab"]}>
                <Orders />
              </ProtectedRoute>
            }
          />
          <Route
            path="/lab/reports"
            element={
              <ProtectedRoute roles={["Lab"]}>
                <Reports />
              </ProtectedRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute roles={["Admin"]}>
                <Admindashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute roles={["Admin"]}>
                <Manageusers />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/labs"
            element={
              <ProtectedRoute roles={["Admin"]}>
                <Managelabs />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/reports"
            element={
              <ProtectedRoute roles={["Admin"]}>
                <Reports />
              </ProtectedRoute>
            }
          />

          {/* Redirect old paths to new ones (for backward compatibility) */}
          <Route path="/admindashboard" element={<Navigate to="/admin/dashboard" />} />
          <Route path="/manageusers" element={<Navigate to="/admin/users" />} />
          <Route path="/managelabs" element={<Navigate to="/admin/labs" />} />
          <Route path="/labdashboard" element={<Navigate to="/lab/dashboard" />} />
          <Route path="/dashboard" element={<Navigate to="/user/dashboard" />} />

          {/* Catch-all */}
          <Route path="*" element={<div className="p-4">Page Not Found</div>} />
        </Routes>
      </div>
      <Footer />
    </>
  );
};

export default AppRoutes;
