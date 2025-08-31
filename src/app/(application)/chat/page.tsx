"use client";
import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles, Image, Paperclip } from "lucide-react";
import { ChatMessage as ChatMessageType } from "@/types";
import ChatMessage from "@/components/chat/ChatMessage";
import TypingIndicator from "@/components/chat/TypingIndicator";

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessageType[]>([
    {
      id: "1",
      type: "ai",
      content:
        "Hello! I'm your AI document assistant. I can help you analyze your documents, answer questions about their content, and even generate images based on the information. What would you like to know?",
      timestamp: new Date(),
    },
  ]);

  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showImageGenerator, setShowImageGenerator] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  /**
   * Scroll to the bottom of the chat window smoothly.
   * @remarks
   * This is used to automatically scroll to the bottom of the chat window when the user sends a message
   * or when the AI is typing a response.
   */
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: ChatMessageType = {
      id: Date.now().toString(),
      type: "user",
      content: inputMessage,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: ChatMessageType = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content: generateAIResponse(inputMessage),
        timestamp: new Date(),
        images:
          inputMessage.toLowerCase().includes("image") ||
          inputMessage.toLowerCase().includes("visual")
            ? [
                `https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=400`,
              ]
            : undefined,
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 2000);
  };

  const generateAIResponse = (input: string): string => {
    const responses = [
      "I've analyzed your documents and found several key insights. Based on the content, I can see patterns in your data that suggest...",
      "Looking at your uploaded documents, I notice some important trends. Let me break down what I found...",
      "Great question! From what I can see in your documents, here's what the data reveals...",
      "I've processed the information from your files. Here are the main takeaways and recommendations...",
      "Based on the document analysis, I can provide you with detailed insights about...",
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleGenerateImage = () => {
    setShowImageGenerator(true);
    const imagePrompt =
      "Generate a visualization based on the document content";

    const userMessage: ChatMessageType = {
      id: Date.now().toString(),
      type: "user",
      content: `🎨 Generate image: ${imagePrompt}`,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    setTimeout(() => {
      const aiMessage: ChatMessageType = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content:
          "I've generated a visual representation based on your document content. Here's what I created:",
        timestamp: new Date(),
        images: [
          `https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=600`,
          `https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=600`,
        ],
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
      setShowImageGenerator(false);
    }, 3000);
  };

  return (
    <div className="pt-16">
      <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 h-[calc(100vh-8rem)] flex flex-col">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="bg-white/5 backdrop-blur-sm border-b border-white/10 p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-white">
                  AI Document Assistant
                </h2>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                  <p className="text-sm text-gray-400">
                    Online • Ready to help
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}

            {isTyping && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="bg-white/5 backdrop-blur-sm border-t border-white/10 p-6">
            <div className="relative">
              <div className="flex items-end gap-4">
                {/* Attachment Button */}
                <button className="p-3 rounded-xl bg-white/10 border border-white/10 hover:bg-white/20 transition-all duration-300 group">
                  <Paperclip className="w-5 h-5 text-gray-400 group-hover:text-cyan-400" />
                </button>

                {/* Message Input */}
                <div className="flex-1 relative">
                  <textarea
                    ref={textareaRef}
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask me anything about your documents..."
                    rows={1}
                    className="w-full p-4 pr-16 bg-white/10 border border-white/10 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/50 transition-all duration-300 resize-none"
                    style={{ minHeight: "56px", maxHeight: "120px" }}
                  />

                  {/* Send Button */}
                  <button
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim()}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 text-white hover:from-cyan-600 hover:to-purple-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-105"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex items-center gap-2 mt-4">
                <button
                  onClick={handleGenerateImage}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-400 rounded-lg border border-purple-400/20 hover:from-purple-500/30 hover:to-pink-500/30 transition-all duration-300 text-sm font-medium"
                >
                  <Image className="w-4 h-4" />
                  Generate Image
                </button>

                <button className="px-4 py-2 bg-white/10 text-gray-400 rounded-lg border border-white/10 hover:bg-white/20 hover:text-white transition-all duration-300 text-sm">
                  Summarize Documents
                </button>

                <button className="px-4 py-2 bg-white/10 text-gray-400 rounded-lg border border-white/10 hover:bg-white/20 hover:text-white transition-all duration-300 text-sm">
                  Extract Data
                </button>
              </div>
            </div>
          </div>

          {/* Floating Image Generator */}
          {showImageGenerator && (
            <div className="fixed bottom-32 right-8 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-xl shadow-lg animate-pulse">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Generating image...
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
