import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Clock, FolderKanban, BarChart3, Settings, ClockArrowUpIcon, Clock10Icon, History } from 'lucide-react';
import './Sidebar.css';

function Sidebar() {
    const navItems = [
        { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/' },
        { icon: <Clock size={20} />, label: 'Timesheet', path: '/timesheet' },
        { icon: <FolderKanban size={20} />, label: 'Tasks', path: '/tasks' }, // Placeholder
        { icon: <History size={20} />, label: 'History', path: '/history' },
        { icon: <Settings size={20} />, label: 'Settings', path: '/settings' }, // Placeholder
    ];

    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <div className="logo-icon">T</div>
                <span className="logo-text">TimeTrack</span>
            </div>

            <nav className="sidebar-nav">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `nav-item ${isActive ? 'active' : ''}`
                        }
                    >
                        {item.icon}
                        <span className="nav-label">{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                <NavLink to="/profile" className="user-profile">
                    <img
                        src="https://ui-avatars.com/api/?name=Alex+Morgan&background=e2e8f0&color=64748b"
                        alt="User"
                        className="user-avatar"
                    />
                    <div className="user-info">
                        <span className="user-name">Alex Morgan</span>
                        <span className="user-role">Designer</span>
                    </div>
                </NavLink>
            </div>
        </div>
    );
}

export default Sidebar;
