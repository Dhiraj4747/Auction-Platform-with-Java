import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navigate } from "react-router-dom";
import LandingPage from "../pages/landing/LandingPage";
import LoginPage from "../pages/loginPage/LoginPage";
import RegisterPage from "../pages/register/RegisterPage";
import ProtectedRoute from "../component/ProtectRoute";
import AuctraOrderEntry from "../pages/oderEntry/OrderEntry";
import Layout from "../component/Layout";
import MarketWatch from "../pages/marketWatch/MarketWatch";
import AuctionFloor from "../pages/auctionFloor/AuctionFloor";
import Reports from "../pages/reports/Reports";
import { AuctionSelectionProvider } from "../pages/auctionFloor/AuctionSelectionProvider";
import { ToastProvider } from "../component/ToastProvider";


function AppRoutes() {
  return (
    <BrowserRouter>
    <ToastProvider>
    <AuctionSelectionProvider>
  <Routes>

    {/* Public Routes */}
    <Route path="/" element={<LandingPage />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />

    {/* Protected Routes */}
    <Route
      element={
        <ProtectedRoute>
          <Layout />
        </ProtectedRoute>
      }
    >
      <Route path="/dashboard" element={<MarketWatch />} />
      <Route path="/auction-floor" element={<AuctionFloor />} />
      <Route path="/order-entry" element={<AuctraOrderEntry />} />
      <Route path="/reports" element={<Reports />} />
    </Route>

  </Routes>
  </AuctionSelectionProvider>
  </ToastProvider>
</BrowserRouter>
  );
}

export default AppRoutes;