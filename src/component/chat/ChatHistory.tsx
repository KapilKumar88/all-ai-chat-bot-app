import React from 'react';
import { MessageSquare, Clock, FileText, Trash2, Plus } from 'lucide-react';
import { ChatSession } from '../../types';

interface ChatHistoryProps {
  sessions: ChatSession[];
  activeSessionId: string | null;
  onSessionSelect: (sessionId: string) => void;
  onNewChat: () => void;
  onDeleteSession: (sessionId: string) => void;
}

const ChatHistory: React.FC<ChatHistoryProps> = ({
  sessions,
  activeSessionId,
  onSessionSelect,
  onNewChat,
  onDeleteSession
}) => {
  const formatTime = (date: Date) => {
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else if (diffInHours < 168) {
      return `${Math.floor(diffInHours / 24)}d ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <div className="w-80 bg-white/5 backdrop-blur-sm border-r border-white/10 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Chat History</h2>
          <button
            onClick={onNewChat}
            className="p-2 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 transition-all duration-300 group"
          >
            <Plus className="w-4 h-4 text-white group-hover:rotate-90 transition-transform duration-300" />
          </button>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/10 rounded-lg p-3 text-center">
            <p className="text-lg font-bold text-cyan-400">{sessions.length}</p>
            <p className="text-xs text-gray-400">Total Chats</p>
          </div>
          <div className="bg-white/10 rounded-lg p-3 text-center">
            <p className="text-lg font-bold text-purple-400">
              {sessions.reduce((total, session) => total + session.messages.length, 0)}
            </p>
            <p className="text-xs text-gray-400">Messages</p>
          </div>
        </div>
      </div>

      {/* Chat Sessions List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {sessions.length > 0 ? (
          sessions.map((session) => (
            <div
              key={session.id}
              onClick={() => onSessionSelect(session.id)}
              className={`group cursor-pointer p-4 rounded-xl transition-all duration-300 border ${
                activeSessionId === session.id
                  ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-cyan-400/30 shadow-lg shadow-cyan-500/10'
                  : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <MessageSquare className={`w-4 h-4 flex-shrink-0 ${
                    activeSessionId === session.id ? 'text-cyan-400' : 'text-gray-400'
                  }`} />
                  <h3 className={`font-medium text-sm truncate ${
                    activeSessionId === session.id ? 'text-cyan-400' : 'text-white group-hover:text-cyan-400'
                  } transition-colors duration-300`}>
                    {session.title}
                  </h3>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteSession(session.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-red-500/20 transition-all duration-300"
                >
                  <Trash2 className="w-3 h-3 text-red-400" />
                </button>
              </div>
              
              <p className="text-xs text-gray-400 mb-3 line-clamp-2">
                {session.lastMessage}
              </p>
              
              {/* Document Context */}
              {session.documentContext && session.documentContext.length > 0 && (
                <div className="flex items-center gap-1 mb-2">
                  <FileText className="w-3 h-3 text-purple-400" />
                  <span className="text-xs text-purple-400">
                    {session.documentContext.length} document{session.documentContext.length > 1 ? 's' : ''}
                  </span>
                </div>
              )}
              
              <div className="flex items-center gap-1 text-xs text-gray-500">
                <Clock className="w-3 h-3" />
                {formatTime(session.timestamp)}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-400 text-sm">No chat history yet</p>
            <p className="text-gray-500 text-xs">Start a conversation to see it here</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatHistory;