import React from "react";
import { User, Sparkles, Download, Share2 } from "lucide-react";
import { UIMessage } from "ai";

export default function ChatMessage({ message }: { message: UIMessage }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex gap-4 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
        <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
      )}

      <div className={`max-w-[70%] ${isUser ? "order-last" : ""}`}>
        <div
          className={`p-4 rounded-2xl ${
            isUser
              ? "bg-gradient-to-r from-cyan-500 to-purple-500 text-white"
              : "bg-white/10 backdrop-blur-sm border border-white/10 text-white"
          }`}
        >
          {message.parts.map((part, index) =>
            part.type === "text" ? (
              <p key={index} className="leading-relaxed">
                {part.text}
              </p>
            ) : null
          )}

          {/* Images */}
          {/* {message.images && message.images.length > 0 && (
            <div className="mt-4 space-y-3">
              {message.images.map((imageUrl, index) => (
                <div key={index} className="relative group">
                  <img
                    src={imageUrl}
                    alt={`Generated image ${index + 1}`}
                    className="w-full rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
                  />
                  
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl flex items-center justify-center gap-4">
                    <button className="p-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-all duration-300">
                      <Download className="w-4 h-4 text-white" />
                    </button>
                    <button className="p-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-all duration-300">
                      <Share2 className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )} */}
        </div>

        <div className="flex items-center gap-2 mt-2">
          <span className="text-xs text-gray-500">
            {/* {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} */}
          </span>

          {/* {message.documentRefs && message.documentRefs.length > 0 && (
            <div className="flex gap-1">
              {message.documentRefs.map((docRef, index) => (
                <span
                  key={index}
                  className="px-2 py-1 text-xs bg-cyan-500/20 text-cyan-400 rounded-lg"
                >
                  {docRef}
                </span>
              ))}
            </div>
          )} */}
        </div>
      </div>

      {isUser && (
        <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-gray-600 to-gray-800 flex items-center justify-center">
          <User className="w-5 h-5 text-white" />
        </div>
      )}
    </div>
  );
}
