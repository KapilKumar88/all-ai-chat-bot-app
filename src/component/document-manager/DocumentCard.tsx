import React from 'react';
import { FileText, Eye, Download, Trash2, Clock, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import { Document } from '../../types';

interface DocumentCardProps {
  document: Document;
  onDelete: (id: string) => void;
  formatFileSize: (bytes: number) => string;
}

const DocumentCard: React.FC<DocumentCardProps> = ({ document, onDelete, formatFileSize }) => {
  const getStatusIcon = () => {
    switch (document.status) {
      case 'ready':
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'processing':
        return <Loader className="w-4 h-4 text-yellow-400 animate-spin" />;
      case 'uploading':
        return <Clock className="w-4 h-4 text-blue-400" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-400" />;
      default:
        return <FileText className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = () => {
    switch (document.status) {
      case 'ready':
        return 'text-green-400 bg-green-500/20';
      case 'processing':
        return 'text-yellow-400 bg-yellow-500/20';
      case 'uploading':
        return 'text-blue-400 bg-blue-500/20';
      case 'error':
        return 'text-red-400 bg-red-500/20';
      default:
        return 'text-gray-400 bg-gray-500/20';
    }
  };

  return (
    <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300 group">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400/20 to-purple-500/20 flex items-center justify-center border border-white/10">
            <FileText className="w-5 h-5 text-cyan-400" />
          </div>
          <div className="flex-1">
            <h3 className="font-medium text-white text-sm line-clamp-2 group-hover:text-cyan-400 transition-colors duration-300">
              {document.name}
            </h3>
          </div>
        </div>
        <button
          onClick={() => onDelete(document.id)}
          className="opacity-0 group-hover:opacity-100 p-1 rounded-lg hover:bg-red-500/20 transition-all duration-300"
        >
          <Trash2 className="w-4 h-4 text-red-400" />
        </button>
      </div>

      {/* Progress Bar (if uploading) */}
      {document.status === 'uploading' && document.progress !== undefined && (
        <div className="mb-4">
          <div className="w-full bg-white/10 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-cyan-400 to-purple-400 h-2 rounded-full transition-all duration-300"
              style={{ width: `${document.progress}%` }}
            ></div>
          </div>
          <p className="text-xs text-gray-400 mt-1">{Math.round(document.progress)}% uploaded</p>
        </div>
      )}

      {/* Status */}
      <div className="flex items-center gap-2 mb-4">
        {getStatusIcon()}
        <span className={`text-xs font-medium px-2 py-1 rounded-lg ${getStatusColor()}`}>
          {document.status.charAt(0).toUpperCase() + document.status.slice(1)}
        </span>
      </div>

      {/* Details */}
      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Size</span>
          <span className="text-white">{formatFileSize(document.size)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Uploaded</span>
          <span className="text-white">{document.uploadDate.toLocaleDateString()}</span>
        </div>
      </div>

      {/* Actions */}
      {document.status === 'ready' && (
        <div className="flex gap-2 pt-4 border-t border-white/10">
          <button className="flex-1 flex items-center justify-center gap-2 py-2 px-3 bg-cyan-500/20 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-all duration-300 text-sm font-medium">
            <Eye className="w-4 h-4" />
            View
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 py-2 px-3 bg-purple-500/20 text-purple-400 rounded-lg hover:bg-purple-500/30 transition-all duration-300 text-sm font-medium">
            <Download className="w-4 h-4" />
            Download
          </button>
        </div>
      )}
    </div>
  );
};

export default DocumentCard;