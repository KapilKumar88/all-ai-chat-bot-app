import { Search, Bell, User, Zap } from "lucide-react";

export default function NavBar() {
  return (
    <div className="fixed top-0 left-64 right-0 h-16 bg-slate-900/95 backdrop-blur-xl border-b border-white/10 z-30">
      <div className="flex items-center justify-between h-full px-6">
        {/* Search Bar */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search documents, chats, or images..."
              className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/50 transition-all duration-300"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* AI Status */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-lg border border-green-400/20">
            <Zap className="w-4 h-4 text-green-400" />
            <span className="text-sm text-green-400 font-medium">
              AI Active
            </span>
          </div>

          {/* Notifications */}
          <button className="relative p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 group">
            <Bell className="w-5 h-5 text-gray-400 group-hover:text-white" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-pink-500 to-red-500 rounded-full animate-pulse"></div>
          </button>

          {/* Profile */}
          <button className="flex items-center gap-3 p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium text-white">Alex Chen</p>
              <p className="text-xs text-gray-400">Premium</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
