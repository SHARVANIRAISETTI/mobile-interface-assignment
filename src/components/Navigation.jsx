import { Link, useLocation } from 'react-router-dom';
import { Home, User, Compass, Bookmark } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function Navigation() {
  const location = useLocation();
  const currentPath = location.pathname;

  const navItems = [
    { id: 'home', icon: Home, path: '/', label: 'Home' },
    { id: 'discover', icon: Compass, path: '/discover', label: 'Discover' },
    { id: 'saved', icon: Bookmark, path: '/saved', label: 'Saved' },
    { id: 'profile', icon: User, path: '/profile', label: 'Profile' },
  ];

  return (
    <div className="absolute bottom-0 w-full bg-white/80 backdrop-blur-xl border-t border-gray-100 pb-8 pt-4 px-6 z-40 rounded-b-[40px]">
      <nav className="flex justify-between items-center max-w-sm mx-auto relative">
        {navItems.map((item) => {
          const isActive = currentPath === item.path;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.id}
              to={item.path}
              className="relative flex flex-col items-center justify-center w-14 h-14 group transition-all duration-300"
            >
              <div 
                className={cn(
                  "p-3 rounded-2xl transition-all duration-300 transform",
                  isActive 
                    ? "bg-blue-500 shadow-lg shadow-blue-500/30 scale-110 -translate-y-2" 
                    : "hover:bg-gray-100 hover:-translate-y-1"
                )}
              >
                <Icon 
                  size={24} 
                  className={cn(
                    "transition-colors duration-300",
                    isActive ? "text-white" : "text-gray-400 group-hover:text-gray-900"
                  )} 
                />
              </div>
              <span 
                className={cn(
                  "absolute -bottom-4 text-[10px] font-medium transition-all duration-300",
                  isActive ? "opacity-100 text-blue-600 font-bold" : "opacity-0 translate-y-2"
                )}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
