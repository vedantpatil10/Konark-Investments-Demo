import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import DashboardContent from './components/DashboardContent';
import HelpDeskPage from './pages/HelpDeskPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import './dashboard.css';
export default function App() {
  return <BrowserRouter basename={import.meta.env.BASE_URL}><AuthProvider><Routes>
    <Route path="/" element={<ProtectedRoute guestOnly><LoginPage/></ProtectedRoute>}/>
    <Route path="/login" element={<ProtectedRoute guestOnly><LoginPage/></ProtectedRoute>}/>
    <Route path="/dashboard" element={<ProtectedRoute><DashboardPage/></ProtectedRoute>}>
      <Route index element={<DashboardContent/>}/>
      <Route path="helpdesk" element={<HelpDeskPage/>}/>
    </Route>
  </Routes></AuthProvider></BrowserRouter>;
}
