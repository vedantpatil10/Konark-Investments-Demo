import { useState } from 'react';
import { menu } from '../utils/dashboardData';
export default function Sidebar({ onItemSelect }: { onItemSelect: (item: string) => void }) {
  const [collapsed, setCollapsed] = useState(false);
  const [expanded, setExpanded] = useState('');
  return <aside className={'dash-sidebar' + (collapsed ? ' collapsed' : '')}>
    <button onClick={() => setCollapsed(!collapsed)} aria-label="Toggle sidebar" aria-expanded={!collapsed}>☰ {collapsed ? '' : 'Menu'}</button>
    <nav aria-label="Dashboard menu">{menu.map(item => <div key={item}>
      <button title={item} onClick={() => { setCollapsed(false); setExpanded(expanded === item ? '' : item); onItemSelect(item); }} aria-expanded={expanded === item}>
        {collapsed ? item.slice(0, 2) : item + ' ▸'}
      </button>
      {!collapsed && expanded === item && item !== 'HelpDesk' && <p className="menu-detail">{item === 'Home' ? 'Dashboard overview' : 'Demo section'}</p>}
    </div>)}</nav>
  </aside>;
}
