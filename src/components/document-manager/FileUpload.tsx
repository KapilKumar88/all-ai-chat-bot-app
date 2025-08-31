import React, { useState, useRef } from 'react';
import { Upload, File, X } from 'lucide-react';

interface FileUploadProps {
  onFileUpload: (files: FileList) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileUpload }) => {
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileUpload(e.dataTransfer.files);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      onFileUpload(e.target.files);
    }
  };

  const onButtonClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className="relative">
      <input
        ref={inputRef}
        type="file"
        multiple
        onChange={handleChange}
        accept=".pdf,.doc,.docx,.txt,.xlsx,.xls,.ppt,.pptx,.jpg,.jpeg,.png"
        className="hidden"
      />
      
      <div
        className={`relative border-2 border-dashed rounded-2xl p-8 lg:p-12 transition-all duration-300 cursor-pointer group ${
          dragActive
            ? 'border-cyan-400 bg-cyan-400/10 scale-105'
            : 'border-white/20 bg-white/5 hover:border-cyan-400/50 hover:bg-white/10'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={onButtonClick}
      >
        {/* Background Glow Effect */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        <div className="relative text-center">
          <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 transition-all duration-300 ${
            dragActive 
              ? 'bg-gradient-to-r from-cyan-400 to-purple-400 scale-110' 
              : 'bg-white/10 group-hover:bg-gradient-to-r group-hover:from-cyan-400/20 group-hover:to-purple-400/20 group-hover:scale-110'
          }`}>
            <Upload className={`w-8 h-8 transition-colors duration-300 ${
              dragActive ? 'text-white' : 'text-cyan-400'
            }`} />
          </div>
          
          <h3 className="text-xl font-semibold text-white mb-2">
            {dragActive ? 'Drop files here' : 'Upload Documents'}
          </h3>
          
          <p className="text-gray-400 mb-4">
            Drag and drop your files here, or click to browse
          </p>
          
          <div className="flex flex-wrap justify-center gap-2 mb-4">
            {['PDF', 'DOC', 'XLSX', 'TXT', 'JPG', 'PNG'].map((format) => (
              <span
                key={format}
                className="px-3 py-1 text-xs bg-white/10 rounded-lg text-gray-300 border border-white/10"
              >
                {format}
              </span>
            ))}
          </div>
          
          <p className="text-sm text-gray-500">
            Maximum file size: 500MB per file
          </p>
          
          <button
            type="button"
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-medium rounded-xl hover:from-cyan-600 hover:to-purple-600 transform hover:scale-105 transition-all duration-300 shadow-lg shadow-cyan-500/20"
          >
            <File className="w-4 h-4" />
            Choose Files
          </button>
        </div>
      </div>
    </div>
  );
};

export default FileUpload;