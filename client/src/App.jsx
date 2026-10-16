import { Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import BorrowerPage from './pages/BorrowerPage';
import DashboardPage from './pages/DashboardPage';
import SalesPage from './pages/SalesPage';
import SanctionPage from './pages/SanctionPage';
import DisbursementPage from './pages/DisbursementPage';
import CollectionPage from './pages/CollectionPage';

/**
 * App component — defines the component tree.
 * All routing is handled in main.jsx via BrowserRouter.
 */
export default function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/auth/login" element={<LoginPage />} />
      <Route path="/auth/signup" element={<SignupPage />} />

      {/* Borrower */}
      <Route path="/borrower" element={<BorrowerPage />} />

      {/* Ops dashboard */}
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/dashboard/sales" element={<SalesPage />} />
      <Route path="/dashboard/sanction" element={<SanctionPage />} />
      <Route path="/dashboard/disbursement" element={<DisbursementPage />} />
      <Route path="/dashboard/collection" element={<CollectionPage />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
