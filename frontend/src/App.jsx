import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shows from './pages/Shows';
import CustomerLogin from './pages/CustomerLogin';
import Preview from './pages/Preview';
import Success from './pages/Success';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import { CustomerAuthProvider, AdminAuthProvider, useAdminAuth } from './context/auth';

function AdminRoute({children}){
  const { admin } = useAdminAuth();
  return admin ? children : <Navigate to="/admin/login" replace />;
}

export default function App(){
  return (
    <AdminAuthProvider>
      <CustomerAuthProvider>
        <Navbar />
        <div className="container my-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shows" element={<Shows />} />
            <Route path="/login" element={<CustomerLogin />} />
            <Route path="/preview" element={<Preview />} />
            <Route path="/success" element={<Success />} />

            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />

            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
        <Footer />
      </CustomerAuthProvider>
    </AdminAuthProvider>
  );
}
