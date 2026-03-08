import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

// Pages
import HomeModern from "./components/home/Home_Modern";
import EmergencyFormModern from "./components/fillform/EmergencyForm_Modern";
import LoginModern from "./components/login/Login_Modern";
import SignupModern from "./components/sign/Signup_Modern";
import AboutModern from "./components/abouts/About_Modern";
import ContactModern from "./components/contact/Contact_Modern";
import Chat from "./components/chat/Chat";
import AdminDashboardModern from "./components/admin/AdminDashboard_Modern";
import ViewDetails from "./components/admin/ViewDetials/ViewDetails";
import AvailableDriver from "./components/admin/checkDriver/AvailableDriver..jsx";
import SendDriver from "./components/admin/SendEmialtoDriver/SendDriver";
import CreateDriver from "./components/admin/createDriver/CreateDriver";
import Driver from "./components/Driver/Driver";
import AllDriver from "./components/admin/alldriver/AllDriver";
import UpdataDriver from "./components/admin/updataDriver/UpdataDriver";
import AdminUsersModern from "./components/admin/AdminUsers_Modern";
import AdminSettingsModern from "./components/admin/AdminSettings_Modern";

// Components
import ProtectedRoute from "./components/ProtectedRoute";
import Nav_Modern from "./components/Navbar/Nav_Modern_Updated";
import FooterModern from "./components/footer/Footer_Modern";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Nav_Modern />
        <main className="min-h-screen">
          <Routes>
            {/* ========== Public Routes ========== */}
            <Route path="/" element={<HomeModern />} />
            <Route path="/about" element={<AboutModern />} />
            <Route path="/contact" element={<ContactModern />} />
            <Route path="/login" element={<LoginModern />} />
            <Route path="/signup" element={<SignupModern />} />
            <Route path="/driver" element={<Driver />} />

            {/* ========== User Routes (Logged In) ========== */}
            <Route path="/fillform" element={<EmergencyFormModern />} />
            <Route path="/chatus" element={<Chat />} />

            {/* ========== Admin Protected Routes ========== */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute requireRole="admin">
                  <AdminDashboardModern />
                </ProtectedRoute>
              }
            />
            <Route
              path="/ViewDetials"
              element={
                <ProtectedRoute requireRole="admin">
                  <ViewDetails />
                </ProtectedRoute>
              }
            />
            <Route
              path="/AvailableDriver"
              element={
                <ProtectedRoute requireRole="admin">
                  <AvailableDriver />
                </ProtectedRoute>
              }
            />
            <Route
              path="/sendDriverEmail"
              element={
                <ProtectedRoute requireRole="admin">
                  <SendDriver />
                </ProtectedRoute>
              }
            />
            <Route
              path="/createDriver"
              element={
                <ProtectedRoute requireRole="admin">
                  <CreateDriver />
                </ProtectedRoute>
              }
            />
            <Route
              path="/allDrivers"
              element={
                <ProtectedRoute requireRole="admin">
                  <AllDriver />
                </ProtectedRoute>
              }
            />
            <Route
              path="/updataDriver/:id"
              element={
                <ProtectedRoute requireRole="admin">
                  <UpdataDriver />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/users"
              element={
                <ProtectedRoute requireRole="admin">
                  <AdminUsersModern />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/settings"
              element={
                <ProtectedRoute requireRole="admin">
                  <AdminSettingsModern />
                </ProtectedRoute>
              }
            />

            {/* ========== Catch All - 404 ========== */}
            <Route path="*" element={<HomeModern />} />
          </Routes>
        </main>
        <FooterModern />
      </AuthProvider>
    </BrowserRouter>
  );
}
