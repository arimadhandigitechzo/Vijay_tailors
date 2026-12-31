import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CataloguePage } from './pages/CataloguePage';
import { DesignerPage } from './pages/DesignerPage';
import { MeasurementsPage } from './pages/MeasurementsPage';
import { AppointmentsPage } from './pages/AppointmentsPage';
import { TrackOrderPage } from './pages/TrackOrderPage';
import { CustomerDashboardPage } from './pages/CustomerDashboardPage';
import { TailorDashboardPage } from './pages/TailorDashboardPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

const ToastBanner: React.FC = () => {
  const { toastMessage } = useApp();
  if (!toastMessage) return null;
  return (
    <div className="fixed bottom-5 right-5 z-50 rounded-full border border-[#D4AF37]/60 bg-[#141418]/95 px-5 py-2.5 text-xs font-semibold text-[#E8CC6E] shadow-[0_8px_30px_rgba(0,0,0,0.6)] backdrop-blur-md">
      {toastMessage}
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="flex min-h-screen flex-col bg-[#0B0B0D] text-[#FAF6EE]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/catalogue" element={<CataloguePage />} />
              <Route path="/designer" element={<DesignerPage />} />
              <Route path="/measurements" element={<MeasurementsPage />} />
              <Route path="/appointments" element={<AppointmentsPage />} />
              <Route path="/track" element={<TrackOrderPage />} />
              <Route path="/dashboard" element={<CustomerDashboardPage />} />
              <Route path="/tailor" element={<TailorDashboardPage />} />
              <Route path="/admin" element={<AdminDashboardPage />} />
            </Routes>
          </main>
          <Footer />
          <ToastBanner />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
