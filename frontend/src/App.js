import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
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
import PrivateRoute from "./PrivateRoute";
import NavModern from "./components/Navbar/Nav_Modern";
import FooterModern from "./components/footer/Footer_Modern";

export default function App() {
  return (
    <BrowserRouter>
      <NavModern />
      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<HomeModern />} />
          <Route path="/fillform" element={<EmergencyFormModern />} />
          <Route path="/login" element={<LoginModern />} />
          <Route path="/signup" element={<SignupModern />} />
          <Route path="/about" element={<AboutModern />} />
          <Route path="/contact" element={<ContactModern />} />
          <Route path="/chatus" element={<Chat />} />
          <Route path="/driver" element={<Driver />} />

          {/* Admin Protected Routes */}
          <Route
            path="/admin"
            element={
              <PrivateRoute>
                <AdminDashboardModern />
              </PrivateRoute>
            }
          />
          <Route
            path="/ViewDetials"
            element={
              <PrivateRoute>
                <ViewDetails />
              </PrivateRoute>
            }
          />
          <Route
            path="/AvailableDriver"
            element={
              <PrivateRoute>
                <AvailableDriver />
              </PrivateRoute>
            }
          />
          <Route
            path="/sendDriverEmail"
            element={
              <PrivateRoute>
                <SendDriver />
              </PrivateRoute>
            }
          />
          <Route
            path="/createDriver"
            element={
              <PrivateRoute>
                <CreateDriver />
              </PrivateRoute>
            }
          />
          <Route
            path="/allDrivers"
            element={
              <PrivateRoute>
                <AllDriver />
              </PrivateRoute>
            }
          />
          <Route
            path="/updataDriver/:id"
            element={
              <PrivateRoute>
                <UpdataDriver />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <PrivateRoute>
                <AdminUsersModern />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/settings"
            element={
              <PrivateRoute>
                <AdminSettingsModern />
              </PrivateRoute>
            }
          />
        </Routes>
      </main>
      <FooterModern />
    </BrowserRouter>
  );
}
