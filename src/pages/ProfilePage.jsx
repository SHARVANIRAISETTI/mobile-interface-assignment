import { Settings, Award, Clock, ChevronRight } from 'lucide-react';

export default function ProfilePage() {
  return (
    <div className="px-6 pb-6 animate-fade-in">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">Profile</h1>
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <Settings size={22} className="text-gray-700" />
        </button>
      </header>

      {/* Profile Info */}
      <div className="flex flex-col items-center mb-8">
        <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 p-1 mb-4 shadow-lg shadow-purple-500/20">
          <div className="w-full h-full rounded-full border-4 border-white bg-white overflow-hidden flex items-center justify-center">
            <img 
              src="https://api.dicebear.com/9.x/notionists/svg?seed=Felix&backgroundColor=f8fafc" 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <h2 className="text-xl font-bold text-gray-900">Alex Designer</h2>
        <p className="text-sm font-medium text-gray-500 mt-1">alex@example.com</p>
        
        <div className="flex gap-4 mt-6 w-full">
          <div className="flex-1 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm text-center">
            <h3 className="text-2xl font-bold text-gray-900">12</h3>
            <p className="text-xs font-medium text-gray-500 mt-1">Courses</p>
          </div>
          <div className="flex-1 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm text-center">
            <h3 className="text-2xl font-bold text-gray-900">4.9</h3>
            <p className="text-xs font-medium text-gray-500 mt-1">Avg Score</p>
          </div>
        </div>
      </div>

      {/* Stats/Settings List */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-gray-900 mb-3 px-2">Account</h3>
        
        <button className="w-full flex items-center justify-between p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
              <Award size={20} />
            </div>
            <div className="text-left">
              <h4 className="font-bold text-gray-900 text-sm">Certificates</h4>
              <p className="text-xs font-medium text-gray-500">View your achievements</p>
            </div>
          </div>
          <ChevronRight size={18} className="text-gray-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
        </button>

        <button className="w-full flex items-center justify-between p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-500 group-hover:scale-110 transition-transform">
              <Clock size={20} />
            </div>
            <div className="text-left">
              <h4 className="font-bold text-gray-900 text-sm">Watch History</h4>
              <p className="text-xs font-medium text-gray-500">Recently viewed</p>
            </div>
          </div>
          <ChevronRight size={18} className="text-gray-400 group-hover:text-purple-500 group-hover:translate-x-1 transition-all" />
        </button>
      </div>

      <div className="h-10"></div>
    </div>
  );
}
