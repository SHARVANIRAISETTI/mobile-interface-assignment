import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Home, User, Settings, Bell } from 'lucide-react';
import HomePage from './pages/HomePage';
import ProfilePage from './pages/ProfilePage';
import Navigation from './components/Navigation';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 sm:p-8">
        {/* Mobile Device Wrapper */}
        <div className="w-full max-w-[430px] h-[932px] bg-slate-50 shadow-2xl overflow-hidden relative sm:rounded-[40px] sm:border-[12px] border-gray-800 flex flex-col">
          
          {/* Dynamic Island / Status Bar area (decorative) */}
          <div className="absolute top-0 w-full h-8 flex justify-center z-50 pointer-events-none">
            <div className="w-1/3 h-6 bg-gray-800 rounded-b-3xl"></div>
          </div>

          {/* Main Scrollable Content */}
          <div className="flex-1 overflow-y-auto pt-10 pb-24 scroll-smooth">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Routes>
          </div>

          {/* Bottom Navigation */}
          <Navigation />
        </div>
      </div>
    </Router>
  );
}

export default App;
