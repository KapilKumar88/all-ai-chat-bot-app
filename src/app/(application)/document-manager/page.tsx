"use client";

import React, { useState } from "react";
import { File, Search, Filter } from "lucide-react";
import FileUpload from "@/components/document-manager/FileUpload";
import DocumentCard from "@/components/document-manager/DocumentCard";
import { Document } from "@/types";

export default function DocumentManagerPage() {
  const [documents, setDocuments] = useState<Document[]>([
    {
      id: "1",
      name: "Financial Report Q4.pdf",
      size: 2500000,
      type: "application/pdf",
      uploadDate: new Date("2024-01-15"),
      status: "ready",
    },
    {
      id: "2",
      name: "Marketing Strategy.docx",
      size: 1800000,
      type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      uploadDate: new Date("2024-01-14"),
      status: "ready",
    },
    {
      id: "3",
      name: "Research Data.xlsx",
      size: 5200000,
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      uploadDate: new Date("2024-01-13"),
      status: "processing",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const handleFileUpload = (files: FileList) => {
    Array.from(files).forEach((file) => {
      const newDoc: Document = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        name: file.name,
        size: file.size,
        type: file.type,
        uploadDate: new Date(),
        status: "uploading",
        progress: 0,
      };

      setDocuments((prev) => [...prev, newDoc]);

      // Simulate upload progress
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 20;
        if (progress >= 100) {
          setDocuments((prev) =>
            prev.map((doc) =>
              doc.id === newDoc.id
                ? { ...doc, status: "processing", progress: undefined }
                : doc
            )
          );
          clearInterval(interval);

          // Simulate processing
          setTimeout(() => {
            setDocuments((prev) =>
              prev.map((doc) =>
                doc.id === newDoc.id ? { ...doc, status: "ready" } : doc
              )
            );
          }, 2000);
        } else {
          setDocuments((prev) =>
            prev.map((doc) =>
              doc.id === newDoc.id ? { ...doc, progress } : doc
            )
          );
        }
      }, 200);
    });
  };

  const handleDeleteDocument = (id: string) => {
    setDocuments((prev) => prev.filter((doc) => doc.id !== id));
  };

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch = doc.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "all" || doc.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const formatFileSize = (bytes: number): string => {
    const sizes = ["Bytes", "KB", "MB", "GB"];
    if (bytes === 0) return "0 Bytes";
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round((bytes / Math.pow(1024, i)) * 100) / 100 + " " + sizes[i];
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] pt-16">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">
              Document Manager
            </h1>
            <p className="text-gray-400">
              Upload, organize, and manage your documents for AI analysis
            </p>
          </div>

          {/* Stats */}
          <div className="flex gap-4">
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
              <p className="text-2xl font-bold text-cyan-400">
                {documents.length}
              </p>
              <p className="text-sm text-gray-400">Total Docs</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
              <p className="text-2xl font-bold text-green-400">
                {documents.filter((d) => d.status === "ready").length}
              </p>
              <p className="text-sm text-gray-400">Ready</p>
            </div>
          </div>
        </div>

        {/* Upload Area */}
        <FileUpload onFileUpload={handleFileUpload} />

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search documents..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/50 transition-all duration-300"
            />
          </div>

          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="pl-10 pr-8 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400/50 transition-all duration-300 appearance-none cursor-pointer"
            >
              <option value="all">All Status</option>
              <option value="ready">Ready</option>
              <option value="processing">Processing</option>
              <option value="uploading">Uploading</option>
              <option value="error">Error</option>
            </select>
          </div>
        </div>

        {/* Documents Grid */}
        {filteredDocuments.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredDocuments.map((document) => (
              <DocumentCard
                key={document.id}
                document={document}
                onDelete={handleDeleteDocument}
                formatFileSize={formatFileSize}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <File className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">
              No documents found
            </h3>
            <p className="text-gray-500">
              {searchTerm || filterStatus !== "all"
                ? "Try adjusting your search or filter criteria"
                : "Upload your first document to get started"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
