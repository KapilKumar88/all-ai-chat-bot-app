import {
  FileText,
  MessageSquare,
  Image,
  TrendingUp,
  Clock,
  Zap,
} from "lucide-react";

export default function DashboardPage() {
  const stats = [
    {
      label: "Documents Processed",
      value: "247",
      change: "+12%",
      icon: FileText,
      color: "from-blue-500 to-cyan-500",
    },
    {
      label: "AI Conversations",
      value: "1,429",
      change: "+23%",
      icon: MessageSquare,
      color: "from-purple-500 to-pink-500",
    },
    {
      label: "Images Generated",
      value: "384",
      change: "+8%",
      icon: Image,
      color: "from-green-500 to-emerald-500",
    },
    {
      label: "Processing Time",
      value: "2.3s",
      change: "-15%",
      icon: Zap,
      color: "from-orange-500 to-red-500",
    },
  ];

  const recentActivity = [
    {
      action: 'Uploaded "Financial Report Q4"',
      time: "2 minutes ago",
      status: "processing",
    },
    {
      action: 'Generated image from "Marketing Strategy"',
      time: "5 minutes ago",
      status: "completed",
    },
    {
      action: 'Chat session with "Legal Documents"',
      time: "12 minutes ago",
      status: "completed",
    },
    {
      action: 'Processed "Research Paper Draft"',
      time: "25 minutes ago",
      status: "completed",
    },
  ];

  return (
    <div className="min-h-[calc(100vh-8rem)] pt-16">
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-slate-800/50 to-purple-800/50 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">
                Welcome back, Alex
              </h1>
              <p className="text-gray-400 text-lg">
                Ready to explore your documents with AI?
              </p>
            </div>
            <div className="hidden md:block">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-purple-500/20 flex items-center justify-center backdrop-blur-sm border border-white/10">
                <Zap className="w-10 h-10 text-cyan-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300 group cursor-pointer"
              >
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span
                    className={`text-sm font-medium px-2 py-1 rounded-lg ${
                      stat.change.startsWith("+")
                        ? "text-green-400 bg-green-500/20"
                        : "text-red-400 bg-red-500/20"
                    }`}
                  >
                    {stat.change}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">
                  {stat.value}
                </h3>
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Recent Activity & Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
            <div className="flex items-center gap-2 mb-6">
              <Clock className="w-5 h-5 text-cyan-400" />
              <h2 className="text-xl font-semibold text-white">
                Recent Activity
              </h2>
            </div>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300"
                >
                  <div
                    className={`w-2 h-2 rounded-full ${
                      activity.status === "processing"
                        ? "bg-yellow-400 animate-pulse"
                        : "bg-green-400"
                    }`}
                  ></div>
                  <div className="flex-1">
                    <p className="text-white text-sm">{activity.action}</p>
                    <p className="text-gray-400 text-xs">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-5 h-5 text-purple-400" />
              <h2 className="text-xl font-semibold text-white">
                Quick Actions
              </h2>
            </div>
            <div className="space-y-4">
              <button className="w-full flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/20 hover:from-cyan-500/30 hover:to-blue-500/30 transition-all duration-300 group">
                <FileText className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
                <div className="text-left">
                  <p className="text-white font-medium">Upload Documents</p>
                  <p className="text-gray-400 text-sm">
                    Add new files to analyze
                  </p>
                </div>
              </button>
              <button className="w-full flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-400/20 hover:from-purple-500/30 hover:to-pink-500/30 transition-all duration-300 group">
                <MessageSquare className="w-5 h-5 text-purple-400 group-hover:scale-110 transition-transform duration-300" />
                <div className="text-left">
                  <p className="text-white font-medium">Start AI Chat</p>
                  <p className="text-gray-400 text-sm">
                    Ask questions about your docs
                  </p>
                </div>
              </button>
              <button className="w-full flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-400/20 hover:from-green-500/30 hover:to-emerald-500/30 transition-all duration-300 group">
                <Image className="w-5 h-5 text-green-400 group-hover:scale-110 transition-transform duration-300" />
                <div className="text-left">
                  <p className="text-white font-medium">Generate Images</p>
                  <p className="text-gray-400 text-sm">
                    Create visuals from content
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
