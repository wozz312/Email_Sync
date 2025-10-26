import React from 'react';
import { Home, Search, Building2, TrendingUp, Settings, BarChart3, Mail } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  activeItem: string;
  setActiveItem: (item: string) => void;
}

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, activeItem, setActiveItem }) => {
  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <Home size={20} /> },
    { id: 'discover', label: 'Discover', icon: <Search size={20} /> },
    { id: 'profile', label: 'Company Profile', icon: <Building2 size={20} /> },
    { id: 'growth', label: 'Growth', icon: <TrendingUp size={20} /> },
    { id: 'messages', label: 'Messages', icon: <Mail size={20} /> },
    { id: 'analytics', label: 'Analytics', icon: <BarChart3 size={20} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={20} /> },
  ];

  return (
    <aside 
      className={`fixed top-16 left-0 bottom-0 z-10 bg-indigo-900 text-white w-64 transform transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}
    >
      <nav className="flex flex-col h-full">
        <div className="flex-1 py-6">
          <ul className="space-y-1 px-3">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => setActiveItem(item.id)}
                  className={`flex items-center w-full px-4 py-3 rounded-lg transition-colors duration-150 ${
                    activeItem === item.id
                      ? 'bg-indigo-800 text-white'
                      : 'text-indigo-100 hover:bg-indigo-800 hover:text-white'
                  }`}
                >
                  <span className="mr-3">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="p-4 border-t border-indigo-800">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 overflow-hidden bg-indigo-300 rounded-full">
                <img
                  src="https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                  alt="User avatar"
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-white">John Doe</p>
              <p className="text-xs text-indigo-200">Admin</p>
            </div>
          </div>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;