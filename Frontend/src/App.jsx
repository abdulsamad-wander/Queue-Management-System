import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Layouts/Layout.jsx";
import Error from "./Error/Error.jsx";
import Home from "./components/Home.jsx";
import Login from "./components/Login.jsx";
import Signup from "./components/Signup.jsx";
import { Toaster } from "sonner";
import VerifyEmail from "./components/VerifyEmail.jsx";
import Verify from "./components/Verify.jsx";
import ProtectedRoutes from "./components/ProtectedRoutes.jsx";
import ForgotPassword from "./components/ForgotPassword.jsx";
import VerifyOTP from "./components/VerifyOTP.jsx";
import ChangePassword from "./components/ChangePassword.jsx";
import StaffDashboard from "./components/Dashboard.jsx";
import LiveTracking from "./pages/TrackToken.jsx";
import QueueSystem from "./pages/BookTicket.jsx";
import AdminDashboard from "./components/Dashboard.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <Error />,
    children: [
      // 🔒 PROTECTED ROUTES
      {
        element: <ProtectedRoutes />,
        children: [
          { index: true, element: <Home /> },
          { path: "dashboard", element: <AdminDashboard /> },
          { path: "view-live-tickets", element: <LiveTracking /> },
          { path: "book-live-tickets", element: <QueueSystem /> },
        ],
      },

      // 🌐 PUBLIC ROUTES
      { path: "login", element: <Login /> },
      { path: "signup", element: <Signup /> },
      { path: "verify", element: <VerifyEmail /> },
      { path: "verify/:token", element: <Verify /> },
      { path: "forgot-password", element: <ForgotPassword /> },
      { path: "verify-otp/:email", element: <VerifyOTP /> },
      { path: "change-password/:email", element: <ChangePassword /> },
    ],
  },
]);


const App = () => {
  return (
    <>
      <RouterProvider router={router} />
      <Toaster richColors position="bottom-right" />
    </>
  );
};

export default App;
