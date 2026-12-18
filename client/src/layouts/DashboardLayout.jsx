import { useState } from 'react';
import {
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from 'react-router-dom';

import {
  Cloud,
  LayoutDashboard,
  Siren,
  PlusCircle,
  LogOut,
  Menu,
  X,
  ChevronDown,
  ShieldCheck,
} from 'lucide-react';

import toast from 'react-hot-toast';
import { useAuth } from '../hooks/useAuth';

const navigation = [
  {
    name: 'Dashboard',
    path: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    name: 'All Incidents',
    path: '/incidents',
    icon: Siren,
  },
  {
    name: 'Create Incident',
    path: '/incidents/new',
    icon: PlusCircle,
  },
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully.');
    navigate('/login', { replace: true });
  };

  const initials = (user?.name || 'User')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase();

  const getPageTitle = () => {
    const path = location.pathname;

    if (path === '/dashboard') return 'Dashboard';
    if (path === '/incidents/new') return 'Create Incident';
    if (path.endsWith('/edit')) return 'Edit Incident';
    if (path === '/incidents') return 'All Incidents';
    if (path.startsWith('/incidents/')) return 'Incident Details';

    return 'CloudResolve';
  };

  return (
    <div className="dashboard-layout">

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}
      >

        <div className="sidebar-brand">

          <div className="sidebar-logo">
            <Cloud size={27} />
          </div>

          <div>
            <h2>CloudResolve</h2>
            <span>Incident Management</span>
          </div>

          <button
            className="mobile-close-button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation"
          >
            <X size={22} />
          </button>

        </div>

        <div className="sidebar-workspace">

          <div className="workspace-icon">
            <ShieldCheck size={21} />
          </div>

          <div>
            <strong>My Workspace</strong>
            <span>Personal workspace</span>
          </div>

        </div>

        <div className="sidebar-section-label">
          WORKSPACE
        </div>

        <nav className="sidebar-navigation">

          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? 'active' : ''}`
                }
              >
                <Icon size={21} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}

        </nav>

        <div className="sidebar-bottom">

          <div className="sidebar-info-card">
            <Cloud size={25} />

            <h4>Cloud Operations</h4>

            <p>
              Monitor. Manage. Resolve.
            </p>
          </div>

          <button
            className="sidebar-logout"
            onClick={handleLogout}
          >
            <LogOut size={20} />
            <span>Sign Out</span>
          </button>

          <div className="sidebar-footer">
            CloudResolve v1.0.0
          </div>

        </div>

      </aside>

      {/* Main application */}
      <div className="dashboard-main">

        {/* Header */}
        <header className="dashboard-header">

          <div className="header-left">

            <button
              className="mobile-menu-button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={24} />
            </button>

            <div>
              <h1>{getPageTitle()}</h1>

              <p>
                CloudResolve / {getPageTitle()}
              </p>
            </div>

          </div>

          <div className="header-right">

            <div className="profile-container">

              <button
                className="profile-button"
                onClick={() => setProfileOpen(!profileOpen)}
                aria-expanded={profileOpen}
                aria-label="User profile menu"
              >

                <div className="profile-avatar">
                  {initials}
                </div>

                <div className="profile-info">
                  <strong>{user?.name || 'User'}</strong>
                  <span>Workspace Member</span>
                </div>

                <ChevronDown size={17} />

              </button>

              {profileOpen && (
                <div className="profile-dropdown">

                  <div className="profile-dropdown-info">
                    <strong>{user?.name}</strong>
                    <span>{user?.email}</span>
                  </div>

                  <button onClick={handleLogout}>
                    <LogOut size={17} />
                    Sign Out
                  </button>

                </div>
              )}

            </div>

          </div>

        </header>

        {/* Dynamic page content */}
        <main className="dashboard-content">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="dashboard-footer">
          <span>
            © {new Date().getFullYear()} CloudResolve
          </span>

          <span>
            Monitor. Manage. Resolve.
          </span>
        </footer>

      </div>

    </div>
  );
}