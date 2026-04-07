// components/Dashboard/Sidebar.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const menuItems = [
    { path: '/dashboard/overview', icon: '📊', label: 'Overview' },
    { path: '/dashboard/blog-posts', icon: '📝', label: 'Blog Posts' },
    { path: '/dashboard/projects', icon: '📁', label: 'Projects' },
    { path: '/dashboard/users', icon: '👥', label: 'Users' },
    { path: '/dashboard/volunteers', icon: '🤝', label: 'Volunteers' },
    { path: '/dashboard/donations', icon: '💰', label: 'Donations' },
    { path: '/dashboard/contacts', icon: '📧', label: 'Contacts' },
  ];

  return (
    <aside className="w-64 bg-white shadow-lg flex flex-col h-screen">
      {/* Sidebar Header */}
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-800">Climate-Nexus</h2>
        <p className="text-sm text-gray-500 mt-1">Admin Panel</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-3">
          {menuItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'bg-green-50 text-green-600'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-green-600'
                  }`
                }
              >
                <span className="mr-3 text-xl">{item.icon}</span>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-gray-200">
        <NavLink
          to="/"
          className="flex items-center px-4 py-3 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <span className="mr-3 text-xl">🏠</span>
          Back to Site
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;