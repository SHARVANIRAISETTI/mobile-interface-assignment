import { Bell, Search, Star, TrendingUp } from 'lucide-react';

export default function HomePage() {
  const featuredCards = [
    { id: 1, title: 'Modern Design', subtitle: 'UI/UX Fundamentals', color: 'bg-gradient-to-br from-blue-500 to-indigo-600' },
    { id: 2, title: 'Development', subtitle: 'React & Tailwind', color: 'bg-gradient-to-br from-emerald-400 to-teal-500' },
  ];

  return (
    <div className="px-6 pb-6 animate-fade-in">
      {/* Header */}
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Good morning,</h1>
          <p className="text-gray-500 font-medium">Ready to explore?</p>
        </div>
        <button className="relative p-2 bg-white rounded-full shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <Bell size={20} className="text-gray-700" />
          <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
        </button>
      </header>

      {/* Search Bar */}
      <div className="relative mb-10 group">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <Search size={20} className="text-gray-400 group-focus-within:text-blue-500 transition-colors" />
        </div>
        <input 
          type="text" 
          placeholder="Search for courses, mentors..." 
          className="w-full bg-white py-4 pl-12 pr-4 rounded-2xl shadow-sm border border-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-gray-700 placeholder-gray-400"
        />
      </div>

      {/* Featured Section */}
      <section className="mb-10">
        <div className="flex justify-between items-end mb-4">
          <h2 className="text-xl font-bold text-gray-900">Featured</h2>
          <button className="text-sm font-semibold text-blue-600 hover:text-blue-700">See all</button>
        </div>
        
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory hide-scrollbar">
          {featuredCards.map((card) => (
            <div 
              key={card.id} 
              className={`${card.color} min-w-[260px] h-[180px] rounded-[32px] p-6 text-white shadow-xl shadow-blue-500/10 snap-center relative overflow-hidden group`}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-700"></div>
              
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-wider mb-2">New</span>
                  <h3 className="text-xl font-bold leading-tight mb-1">{card.title}</h3>
                  <p className="text-white/80 text-sm font-medium">{card.subtitle}</p>
                </div>
                
                <button className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white hover:text-blue-600 transition-colors">
                  <TrendingUp size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Categories */}
      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Popular Activity</h2>
        <div className="grid grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-3 hover:shadow-md transition-all hover:-translate-y-1 cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center flex-shrink-0 text-orange-500">
                <Star size={20} fill="currentColor" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-sm">Design Basic</h4>
                <p className="text-xs font-medium text-gray-500 mt-1">4.8 Rating</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* Spacer for navigation */}
      <div className="h-10"></div>
    </div>
  );
}
