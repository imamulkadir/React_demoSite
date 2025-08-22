import { Home, User, Settings, Info } from 'lucide-react';
import IconButton from './IconButton';

export default function Sidebar({ activeTab, setActiveTab }) {
  const menuItems = [
    { id: 'home', icon: <Home size={24} />, label: 'Home' },
    { id: 'profile', icon: <User size={24} />, label: 'Profile' },
    { id: 'settings', icon: <Settings size={24} />, label: 'Settings' },
    { id: 'about', icon: <Info size={24} />, label: 'About' },
  ];

  return (
    <aside className="fixed bottom-0 left-0 flex h-20 w-full flex-row items-center justify-center rounded-t-lg border-t-2 border-white/20 backdrop-blur-md md:static md:ml-4 md:h-96 md:w-20 md:flex-col md:self-center md:rounded-lg md:border md:border-white/20">
      <div className="flex flex-row items-center justify-center space-x-4 md:flex-col md:space-y-6 md:space-x-0">
        {menuItems.map((item) => (
          <IconButton
            key={item.id}
            isActive={activeTab === item.id}
            onClick={() => setActiveTab(item.id)}
            icon={item.icon}
            label={item.label}
          />
        ))}
      </div>
    </aside>
  );
}
