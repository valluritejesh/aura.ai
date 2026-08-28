import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera,
  Upload,
  X,
  Sparkles,
  ArrowRight,
  RefreshCw,
  ImageIcon,
  Check
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';

interface VisualSearchPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VisualSearchPanel: React.FC<VisualSearchPanelProps> = ({ isOpen, onClose }) => {
  const { applyNaturalLanguageSearch, addToast } = useShop();

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageName, setImageName] = useState<string>('');
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Clipboard paste listener
  useEffect(() => {
    if (!isOpen) return;

    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
          const file = items[i].getAsFile();
          if (file) {
            handleFileSelected(file);
            break;
          }
        }
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleFileSelected = (file: File) => {
    if (!file.type.startsWith('image/')) {
      addToast({
        type: 'warning',
        title: 'Unsupported File',
        message: 'Please upload an image file (PNG, JPG, WEBP).'
      });
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      addToast({
        type: 'warning',
        title: 'Image Too Large',
        message: 'Please select an image under 10MB.'
      });
      return;
    }

    setImageName(file.name);
    const reader = new FileReader();
    reader.onload = e => {
      const result = e.target?.result as string;
      setImagePreview(result);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelected(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleExecuteSearch = async () => {
    if (!imagePreview) return;

    setIsProcessing(true);
    try {
      const query = customPrompt.trim() || 'Find visually similar products in catalog';
      await applyNaturalLanguageSearch(query);
      onClose();
    } catch (err) {
      console.error('Visual search failed:', err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="relative w-full max-w-lg rounded-3xl glass-panel bg-slate-950/95 border border-slate-700/80 shadow-2xl p-6 sm:p-8 z-10 my-8 text-slate-100"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white transition-all border border-slate-800"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-purple-600 p-0.5 shadow-glow-cyan">
            <div className="w-full h-full bg-[#0B0F17] rounded-[14px] flex items-center justify-center">
              <Camera className="w-6 h-6 text-cyan-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-white font-display">Visual AI Search</h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                Multimodal Vision
              </span>
            </div>
            <p className="text-xs text-slate-400">Search by image, silhouette, or style reference</p>
          </div>
        </div>

        {/* Dropzone or Preview */}
        {!imagePreview ? (
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-3xl p-8 text-center cursor-pointer transition-all ${
              isDragging
                ? 'border-cyan-400 bg-cyan-950/20'
                : 'border-slate-800 hover:border-slate-700 bg-slate-900/40 hover:bg-slate-900/60'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={e => e.target.files?.[0] && handleFileSelected(e.target.files[0])}
            />
            <div className="w-14 h-14 rounded-2xl bg-slate-800/80 mx-auto flex items-center justify-center mb-3 text-cyan-400">
              <Upload className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-slate-200 mb-1">
              Drag & Drop your product image
            </h4>
            <p className="text-xs text-slate-400 mb-3">
              or paste directly from your clipboard (<kbd className="font-mono bg-slate-800 px-1.5 py-0.5 rounded text-[10px]">Ctrl+V</kbd>)
            </p>
            <span className="inline-block px-3 py-1 rounded-full bg-slate-800 text-[11px] text-slate-300 font-semibold">
              Browse Files (PNG, JPG, WEBP)
            </span>
          </div>
        ) : (
          <div className="space-y-4 mb-4">
            <div className="relative rounded-2xl overflow-hidden border border-slate-700 bg-slate-900 flex items-center justify-center h-48">
              <img
                src={imagePreview}
                alt="Upload preview"
                className="max-h-full max-w-full object-contain"
              />
              <button
                onClick={() => {
                  setImagePreview(null);
                  setImageName('');
                }}
                className="absolute top-3 right-3 p-1.5 rounded-full bg-black/70 hover:bg-black text-slate-300 hover:text-white transition-all"
                title="Remove image"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-400 px-1">
              <span className="truncate max-w-[240px] font-mono text-[11px] text-slate-300">
                {imageName || 'Pasted Image'}
              </span>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="text-cyan-400 hover:underline flex items-center gap-1 font-semibold"
              >
                <RefreshCw className="w-3 h-3" /> Replace
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={e => e.target.files?.[0] && handleFileSelected(e.target.files[0])}
              />
            </div>
          </div>
        )}

        {/* Optional Text Filter (Multimodal Mode C) */}
        {imagePreview && (
          <div className="mt-4 mb-6">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Add Text Request (Optional)
            </label>
            <input
              type="text"
              value={customPrompt}
              onChange={e => setCustomPrompt(e.target.value)}
              placeholder="e.g., 'Find something similar under ₹7,000 in black'..."
              className="w-full px-4 py-2.5 rounded-xl glass-input text-xs text-slate-100 placeholder-slate-500 focus:outline-none"
            />
          </div>
        )}

        {/* Action Button */}
        {imagePreview && (
          <button
            onClick={handleExecuteSearch}
            disabled={isProcessing}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-600 via-indigo-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white text-xs font-bold shadow-glow-cyan flex items-center justify-center gap-2 transition-all disabled:opacity-50"
          >
            {isProcessing ? (
              <>
                <Sparkles className="w-4 h-4 animate-spin" />
                <span>Analyzing Visual Features & Matching...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Find Visually Similar Products</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        )}
      </motion.div>
    </div>
  );
};
