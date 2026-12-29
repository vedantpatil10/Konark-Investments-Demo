import { menu } from '../utils/dashboardData';

type DashboardMenuProps = {
  currentPage: string;
  onSelect: (item: string) => void;
  onLogout: () => void;
};

export default function DashboardMenu({ currentPage, onSelect, onLogout }: DashboardMenuProps) {
  return (
    <nav className="dash-top-menu" aria-label="Main menu">
      {[...menu, 'Logout'].map(item => (
        <button
          type="button"
          key={item}
          aria-current={currentPage === item ? 'page' : undefined}
          onClick={() => item === 'Logout' ? onLogout() : onSelect(item)}
        >
          {item}
        </button>
      ))}
    </nav>
  );
}
