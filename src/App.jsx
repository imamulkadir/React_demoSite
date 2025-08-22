import { useState } from 'react';
import Sidebar from './components/Sidebar';
import ContentCard from './components/ContentCard';

// Pages
import Home from './pages/Home';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import About from './pages/About';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Home />;
      case 'profile':
        return <Profile />;
      case 'settings':
        return <Settings />;
      case 'about':
        return <About />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="flex h-screen flex-col bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white md:flex-row">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content */}
      <ContentCard activeKey={activeTab}>{renderContent()}</ContentCard>
    </div>
  );
}
