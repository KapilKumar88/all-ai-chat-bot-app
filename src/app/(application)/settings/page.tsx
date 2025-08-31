"use client";
import React, { useState } from "react";
import {
  User,
  Bell,
  Shield,
  Palette,
  Zap,
  Database,
  Globe,
  Save,
} from "lucide-react";

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState("profile");

  const sections = [
    { id: "profile", label: "Profile", icon: User },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "privacy", label: "Privacy & Security", icon: Shield },
    { id: "ai", label: "AI Preferences", icon: Zap },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "storage", label: "Storage", icon: Database },
    { id: "language", label: "Language", icon: Globe },
  ];

  const SettingsSection: React.FC<{
    title: string;
    children: React.ReactNode;
  }> = ({ title, children }) => (
    <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
      <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>
      {children}
    </div>
  );

  const ToggleSwitch: React.FC<{
    enabled: boolean;
    onChange: (enabled: boolean) => void;
    label: string;
    description?: string;
  }> = ({ enabled, onChange, label, description }) => (
    <div className="flex items-center justify-between py-3">
      <div>
        <p className="text-white font-medium">{label}</p>
        {description && <p className="text-sm text-gray-400">{description}</p>}
      </div>
      <button
        onClick={() => onChange(!enabled)}
        className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
          enabled
            ? "bg-gradient-to-r from-cyan-500 to-purple-500"
            : "bg-gray-600"
        }`}
      >
        <div
          className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 ${
            enabled ? "transform translate-x-6" : ""
          }`}
        />
      </button>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case "profile":
        return (
          <div className="space-y-6">
            <SettingsSection title="Profile Information">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center">
                    <User className="w-10 h-10 text-white" />
                  </div>
                  <button className="px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-all duration-300">
                    Change Avatar
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      defaultValue="Alex Chen"
                      className="w-full p-3 bg-white/10 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/50 transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      defaultValue="alex.chen@example.com"
                      className="w-full p-3 bg-white/10 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/50 transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Bio
                  </label>
                  <textarea
                    rows={3}
                    defaultValue="AI researcher and document analyst passionate about leveraging technology for better insights."
                    className="w-full p-3 bg-white/10 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/50 transition-all duration-300 resize-none"
                  />
                </div>
              </div>
            </SettingsSection>

            <SettingsSection title="Account Settings">
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3">
                  <div>
                    <p className="text-white font-medium">Account Type</p>
                    <p className="text-sm text-gray-400">Premium Plan</p>
                  </div>
                  <button className="px-4 py-2 bg-purple-500/20 text-purple-400 rounded-lg hover:bg-purple-500/30 transition-all duration-300">
                    Manage Plan
                  </button>
                </div>
                <div className="border-t border-white/10 pt-4">
                  <button className="w-full p-3 bg-red-500/20 text-red-400 rounded-xl hover:bg-red-500/30 transition-all duration-300 font-medium">
                    Delete Account
                  </button>
                </div>
              </div>
            </SettingsSection>
          </div>
        );

      case "notifications":
        return (
          <div className="space-y-6">
            <SettingsSection title="Email Notifications">
              <div className="space-y-2">
                <ToggleSwitch
                  enabled={true}
                  onChange={() => {}}
                  label="Document Processing Complete"
                  description="Get notified when your documents finish processing"
                />
                <ToggleSwitch
                  enabled={false}
                  onChange={() => {}}
                  label="Weekly Summary"
                  description="Receive weekly reports on your document activity"
                />
                <ToggleSwitch
                  enabled={true}
                  onChange={() => {}}
                  label="AI Insights"
                  description="Get notifications about new insights from your documents"
                />
              </div>
            </SettingsSection>

            <SettingsSection title="Push Notifications">
              <div className="space-y-2">
                <ToggleSwitch
                  enabled={true}
                  onChange={() => {}}
                  label="Real-time Alerts"
                  description="Instant notifications for important events"
                />
                <ToggleSwitch
                  enabled={false}
                  onChange={() => {}}
                  label="Chat Messages"
                  description="Notifications for AI chat responses"
                />
              </div>
            </SettingsSection>
          </div>
        );

      case "ai":
        return (
          <div className="space-y-6">
            <SettingsSection title="AI Model Preferences">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Preferred AI Model
                  </label>
                  <select className="w-full p-3 bg-white/10 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/50 transition-all duration-300">
                    <option>GPT-4 Turbo</option>
                    <option>Claude 3</option>
                    <option>Gemini Pro</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Response Style
                  </label>
                  <select className="w-full p-3 bg-white/10 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/50 transition-all duration-300">
                    <option>Professional</option>
                    <option>Conversational</option>
                    <option>Technical</option>
                    <option>Creative</option>
                  </select>
                </div>

                <ToggleSwitch
                  enabled={true}
                  onChange={() => {}}
                  label="Advanced Analysis"
                  description="Enable deeper document analysis (uses more credits)"
                />

                <ToggleSwitch
                  enabled={false}
                  onChange={() => {}}
                  label="Auto-Generate Summaries"
                  description="Automatically create summaries for uploaded documents"
                />
              </div>
            </SettingsSection>
          </div>
        );

      default:
        return (
          <div className="text-center py-16">
            <h3 className="text-xl font-semibold text-gray-400 mb-2">
              Coming Soon
            </h3>
            <p className="text-gray-500">
              This settings section is being developed
            </p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] pt-16">
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">
            Settings
          </h1>
          <p className="text-gray-400">
            Manage your account preferences and application settings
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10 sticky top-8">
              <nav className="space-y-2">
                {sections.map((section) => {
                  const Icon = section.icon;
                  const isActive = activeSection === section.id;

                  return (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 text-left ${
                        isActive
                          ? "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-400 border border-cyan-400/20"
                          : "text-gray-400 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{section.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            {renderContent()}

            {/* Save Button */}
            <div className="mt-8 flex justify-end">
              <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-medium rounded-xl hover:from-cyan-600 hover:to-purple-600 transform hover:scale-105 transition-all duration-300 shadow-lg shadow-cyan-500/20">
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
