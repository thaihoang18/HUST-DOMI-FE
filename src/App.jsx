import { Toaster } from 'sonner';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import NotFound from './pages/NotFound';
import RoomManagement from './pages/RoomManagement';
import StudentManagement from './pages/StudentManagement';
import RoomRequestManagement from './pages/RoomRequestManagement';
import InvoiceManagement from './pages/InvoiceManagement';
import MaintenanceRequest from './pages/MaintenanceRequest';
import AuthPage from './pages/AuthPage';
import AdminLayout from './components/AdminLayout';
import AdminOnlyRoute from './components/AdminOnlyRoute';

function App() {
  return (
    <>
      <Toaster />
      <BrowserRouter>
        <Routes>
          <Route path="/auth" element={<AuthPage />} />

          <Route element={<AdminLayout />}>
            <Route path="/" element={<HomePage />} />

            <Route element={<AdminOnlyRoute />}>
              <Route path="/rooms" element={<RoomManagement />} />
              <Route path="/students" element={<StudentManagement />} />
            </Route>

            <Route path="/requests" element={<RoomRequestManagement />} />
            <Route path="/invoices" element={<InvoiceManagement />} />
            <Route path="/maintenance" element={<MaintenanceRequest />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
