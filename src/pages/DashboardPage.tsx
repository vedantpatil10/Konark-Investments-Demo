import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import DashboardFooter from '../components/DashboardFooter';
import DashboardMenu from '../components/DashboardMenu';
import { useAuth } from '../context/AuthContext';
export default function DashboardPage() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const currentPage = pathname.endsWith('/helpdesk') ? 'HelpDesk' : 'Home';

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  return <main className="dashboard">
    <DashboardMenu
      currentPage={currentPage}
      onSelect={item => {
        if (item === 'HelpDesk') navigate('/dashboard/helpdesk');
        if (item === 'Home') navigate('/dashboard');
      }}
      onLogout={handleLogout}
    />
    <div className="dash-body"><Outlet/></div>
    <DashboardFooter/>
  </main>;
}
