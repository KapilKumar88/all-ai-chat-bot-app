import SignOutButton from "@/components/auth/SignOutButton";
import {
  Home,
  FileText,
  MessageSquare,
  Image,
  Settings,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

export default function SideBar() {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "document-manager", label: "Documents", icon: FileText },
    { id: "chat", label: "AI Chat", icon: MessageSquare },
    { id: "gallery", label: "Gallery", icon: Image },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-gradient-to-b from-slate-900/95 to-purple-900/95 backdrop-blur-xl border-r border-white/10 z-40">
      {/* Logo Section */}
      <div className="flex items-center gap-3 p-6 border-b border-white/10">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            DocuAI
          </h1>
          <p className="text-xs text-gray-400">AI-Powered Documents</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = true;

          return (
            <Link
              href={`/${item.id}`}
              key={item.id}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
                isActive
                  ? "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-400 shadow-lg shadow-cyan-500/20"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Icon
                className={`w-5 h-5 transition-transform duration-300 ${
                  isActive ? "scale-110" : "group-hover:scale-105"
                }`}
              />
              <span className="font-medium">{item.label}</span>
              {isActive && (
                <div className="ml-auto w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Section */}
      {/* <div className="absolute bottom-4 left-4 right-4">
        <div className="bg-gradient-to-r from-purple-600/20 to-cyan-600/20 backdrop-blur-sm rounded-xl p-4 border border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
            <span className="text-sm text-gray-300">AI Online</span>
          </div>
          <p className="text-xs text-gray-400">
            Ready to assist with your documents
          </p>
        </div>
      </div> */}
     <SignOutButton />  
    </div>
  );
}
