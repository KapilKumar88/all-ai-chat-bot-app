"use client";
import React, { useState } from "react";
import {
  Grid,
  List,
  Search,
  Filter,
  Download,
  Share2,
  Eye,
  X,
  ZoomIn,
} from "lucide-react";
import { GeneratedImage } from "@/types";

export default function GalleryPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedImage, setSelectedImage] = useState<GeneratedImage | null>(
    null
  );
  const [searchTerm, setSearchTerm] = useState("");

  const [images] = useState<GeneratedImage[]>([
    {
      id: "1",
      url: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=600",
      prompt: "Data visualization chart from financial report",
      timestamp: new Date("2024-01-15T10:30:00"),
      documentSource: "Financial Report Q4.pdf",
    },
    {
      id: "2",
      url: "https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=600",
      prompt: "Marketing strategy infographic",
      timestamp: new Date("2024-01-15T09:15:00"),
      documentSource: "Marketing Strategy.docx",
    },
    {
      id: "3",
      url: "https://images.pexels.com/photos/4164418/pexels-photo-4164418.jpeg?auto=compress&cs=tinysrgb&w=600",
      prompt: "Research data trends visualization",
      timestamp: new Date("2024-01-14T16:45:00"),
      documentSource: "Research Data.xlsx",
    },
    {
      id: "4",
      url: "https://images.pexels.com/photos/5240547/pexels-photo-5240547.jpeg?auto=compress&cs=tinysrgb&w=600",
      prompt: "Process flow diagram",
      timestamp: new Date("2024-01-14T14:20:00"),
    },
    {
      id: "5",
      url: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=600",
      prompt: "Technology concept visualization",
      timestamp: new Date("2024-01-13T11:30:00"),
    },
    {
      id: "6",
      url: "https://images.pexels.com/photos/590016/pexels-photo-590016.jpg?auto=compress&cs=tinysrgb&w=600",
      prompt: "Abstract data pattern",
      timestamp: new Date("2024-01-13T09:00:00"),
    },
  ]);

  const filteredImages = images.filter(
    (image) =>
      image.prompt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (image.documentSource &&
        image.documentSource.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const ImageModal: React.FC<{
    image: GeneratedImage;
    onClose: () => void;
  }> = ({ image, onClose }) => (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="relative max-w-4xl max-h-full bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-white">{image.prompt}</h3>
            {image.documentSource && (
              <p className="text-sm text-gray-400">
                From: {image.documentSource}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/20 transition-all duration-300"
          >
            <X className="w-5 h-5 text-gray-400 hover:text-white" />
          </button>
        </div>

        {/* Image */}
        <div className="p-4">
          <img
            src={image.url}
            alt={image.prompt}
            className="w-full h-auto max-h-[70vh] object-contain rounded-xl"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between p-4 border-t border-white/10">
          <p className="text-sm text-gray-400">
            Generated on {image.timestamp.toLocaleDateString()} at{" "}
            {image.timestamp.toLocaleTimeString()}
          </p>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-all duration-300">
              <Download className="w-4 h-4" />
              Download
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-purple-500/20 text-purple-400 rounded-lg hover:bg-purple-500/30 transition-all duration-300">
              <Share2 className="w-4 h-4" />
              Share
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-[calc(100vh-8rem)] pt-16">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">
              Image Gallery
            </h1>
            <p className="text-gray-400">
              Browse and manage your AI-generated images
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Stats */}
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
              <p className="text-2xl font-bold text-purple-400">
                {images.length}
              </p>
              <p className="text-sm text-gray-400">Images</p>
            </div>

            {/* View Mode Toggle */}
            <div className="flex bg-white/5 border border-white/10 rounded-xl p-1">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg transition-all duration-300 ${
                  viewMode === "grid"
                    ? "bg-cyan-500/20 text-cyan-400"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg transition-all duration-300 ${
                  viewMode === "list"
                    ? "bg-cyan-500/20 text-cyan-400"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search images by prompt or source document..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/50 transition-all duration-300"
            />
          </div>

          <button className="flex items-center gap-2 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-300">
            <Filter className="w-4 h-4" />
            Filter
          </button>
        </div>

        {/* Images Grid/List */}
        {filteredImages.length > 0 ? (
          <div
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                : "space-y-4"
            }
          >
            {filteredImages.map((image) => (
              <div
                key={image.id}
                className={`group cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:bg-white/10 transition-all duration-300"
                    : "flex items-center gap-4 bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-all duration-300"
                }`}
                onClick={() => setSelectedImage(image)}
              >
                {viewMode === "grid" ? (
                  <>
                    <div className="relative overflow-hidden">
                      <img
                        src={image.url}
                        alt={image.prompt}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="flex gap-2">
                          <button className="p-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-all duration-300">
                            <Eye className="w-4 h-4 text-white" />
                          </button>
                          <button className="p-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-all duration-300">
                            <ZoomIn className="w-4 h-4 text-white" />
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-medium text-white text-sm mb-2 line-clamp-2 group-hover:text-cyan-400 transition-colors duration-300">
                        {image.prompt}
                      </h3>
                      {image.documentSource && (
                        <p className="text-xs text-gray-400 mb-2">
                          From: {image.documentSource}
                        </p>
                      )}
                      <p className="text-xs text-gray-500">
                        {image.timestamp.toLocaleDateString()}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <img
                      src={image.url}
                      alt={image.prompt}
                      className="w-16 h-16 rounded-lg object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium text-white mb-1 group-hover:text-cyan-400 transition-colors duration-300">
                        {image.prompt}
                      </h3>
                      {image.documentSource && (
                        <p className="text-sm text-gray-400 mb-1">
                          From: {image.documentSource}
                        </p>
                      )}
                      <p className="text-xs text-gray-500">
                        {image.timestamp.toLocaleString()}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 transition-all duration-300">
                        <Download className="w-4 h-4" />
                      </button>
                      <button className="p-2 rounded-lg bg-purple-500/20 text-purple-400 hover:bg-purple-500/30 transition-all duration-300">
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center mx-auto mb-4">
              <Eye className="w-8 h-8 text-purple-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-400 mb-2">
              No images found
            </h3>
            <p className="text-gray-500">
              {searchTerm
                ? "Try adjusting your search criteria"
                : "Start generating images from your documents to see them here"}
            </p>
          </div>
        )}

        {/* Image Modal */}
        {selectedImage && (
          <ImageModal
            image={selectedImage}
            onClose={() => setSelectedImage(null)}
          />
        )}
      </div>
    </div>
  );
}
