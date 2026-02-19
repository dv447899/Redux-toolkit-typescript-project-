import { NavLink, useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../app/hooks';
import { toggleSidebar, toggleDarkMode } from '../features/ui/uiSlice';

const IconDashboard = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="7" height="9" rx="1" />
    <rect x="14" y="3" width="7" height="5" rx="1" />
    <rect x="14" y="12" width="7" height="9" rx="1" />
    <rect x="3" y="16" width="7" height="5" rx="1" />
  </svg>
);
const IconList = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="8" y1="6" x2="21" y2="6" />
    <line x1="8" y1="12" x2="21" y2="12" />
    <line x1="8" y1="18" x2="21" y2="18" />
    <line x1="3" y1="6" x2="3.01" y2="6" />
    <line x1="3" y1="12" x2="3.01" y2="12" />
    <line x1="3" y1="18" x2="3.01" y2="18" />
  </svg>
);
const IconBell = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);
const IconMoon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);
const IconLogout = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);
const IconChevronLeft = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);
const IconBird = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C9 4 6 6 4 8c-1 2-1 4 0 5 1 1 2 1 3 0 1-1 2-2 3-2s2 1 3 2c1 1 2 1 3 0 1-1 0-3-1-5-2-2-5-4-8-6zm0 6c-2 0-4 2-4 4s2 4 4 4 4-2 4-4-2-4-4-4z" />
  </svg>
);

export default function Sidebar(): React.JSX.Element {
  const collapsed = useAppSelector((s) => s.ui.sidebarCollapsed);
  const darkMode = useAppSelector((s) => s.ui.darkMode);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `sidebar__nav-link ${isActive ? 'sidebar__nav-link--active' : ''}`;

  return (
    <aside className={`sidebar ${collapsed ? 'sidebar--collapsed' : ''}`}>
      <div className="sidebar__header">
        <div className="sidebar__brand">
          <span className="sidebar__brand-icon">
            <IconBird />
          </span>
          {!collapsed && <span className="sidebar__brand-name">BIRDBOX</span>}
        </div>
        <button
          type="button"
          className="sidebar__toggle"
          onClick={() => dispatch(toggleSidebar())}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <IconChevronLeft />
        </button>
      </div>

      {!collapsed && (
        <>
          <div className="sidebar__section">
            <div className="sidebar__section-title">ORDER</div>
            <nav className="sidebar__nav">
              <NavLink to="/dashboard" className={navLinkClass}>
                <IconDashboard />
                <span>Dashboard</span>
              </NavLink>
              <NavLink to="/products" className={navLinkClass}>
                <IconList />
                <span>Product List</span>
              </NavLink>
              <NavLink to="/orders" className={navLinkClass}>
                <IconList />
                <span>Order List</span>
              </NavLink>
              <NavLink to="/send" className={navLinkClass}>
                <IconList />
                <span>Send Item</span>
              </NavLink>
            </nav>
          </div>

          <div className="sidebar__section">
            <div className="sidebar__section-title">SYSTEM</div>
            <nav className="sidebar__nav">
              <a href="#notifications" className="sidebar__nav-link">
                <IconBell />
                <span>Notifications</span>
              </a>
              <button
                type="button"
                className="sidebar__nav-link--toggle"
                onClick={() => dispatch(toggleDarkMode())}
              >
                <IconMoon />
                <span>Dark Mode</span>
                <span className={`sidebar__toggle-switch ${darkMode ? 'sidebar__toggle-switch--on' : ''}`} />
              </button>
            </nav>
          </div>

          <div className="sidebar__user">
            <div className="sidebar__avatar" aria-hidden />
            <div className="sidebar__user-info">
              <span className="sidebar__user-name">Mia Smith</span>
              <span className="sidebar__user-role">Vendor</span>
            </div>
          </div>

          <button
            type="button"
            className="sidebar__logout"
            onClick={() => navigate('/')}
          >
            <IconLogout />
            <span>Log Out</span>
          </button>
        </>
      )}
    </aside>
  );
}
