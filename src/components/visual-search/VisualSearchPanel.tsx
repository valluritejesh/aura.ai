import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Camera,
  Upload,
  X,
  Sparkles,
  ArrowRight,
  RefreshCw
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
      const query = customPrompt.trim();
      await applyNaturalLanguageSearch(query, { imageInput: imagePreview });
      addToast({
        type: 'ai',
        title: 'Visual Search Applied',
        message: 'Extracted visual features and matched with live inventory.'
      });
      onClose();
    } catch (err) {
      console.error('Visual search failed:', err);
      addToast({
        type: 'warning',
        title: 'Visual Search Error',
        message: 'Could not process image search. Please try another image.'
      });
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
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="relative w-full max-w-lg rounded-3xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-8 z-10 my-8 text-slate-900"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-400 hover:text-slate-900 transition-all"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3.5 mb-6">
          <div className="w-11 h-11 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600">
            <Camera className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-slate-900 tracking-tight">Visual Search</h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
                Multimodal AI
              </span>
            </div>
            <p className="text-xs text-slate-500">Search by product image, photo, or visual style</p>
          </div>
        </div>

        {/* Dropzone or Preview */}
        {!imagePreview ? (
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
              isDragging
                ? 'border-purple-600 bg-purple-50/50'
                : 'border-slate-300 hover:border-purple-400 bg-slate-50/50 hover:bg-purple-50/20'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={e => e.target.files?.[0] && handleFileSelected(e.target.files[0])}
            />
            <div className="w-12 h-12 rounded-2xl bg-purple-50 mx-auto flex items-center justify-center mb-3 text-purple-600">
              <Upload className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-slate-900 mb-1">
              Drag & Drop product reference image
            </h4>
            <p className="text-xs text-slate-500 mb-3">
              or paste directly from clipboard (<kbd className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-[10px] text-slate-700 border border-slate-200">Ctrl+V</kbd>)
            </p>
            <span className="inline-block px-3 py-1 rounded-full bg-white text-xs font-semibold text-purple-700 border border-purple-200 shadow-2xs">
              Browse Files (PNG, JPG, WEBP)
            </span>
          </div>
        ) : (
          <div className="space-y-4 mb-4">
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 flex items-center justify-center h-48">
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
                className="absolute top-3 right-3 p-1.5 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white transition-all shadow-xs"
                title="Remove image"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-500 px-1">
              <span className="truncate max-w-[240px] text-[11px] font-medium text-slate-700">
                {imageName || 'Pasted Image'}
              </span>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="text-purple-600 hover:underline flex items-center gap-1 font-semibold"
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

        {/* Optional Text Filter */}
        {imagePreview && (
          <div className="mt-4 space-y-3">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">
                Refine with Text Constraints (Optional)
              </label>
              <input
                type="text"
                value={customPrompt}
                onChange={e => setCustomPrompt(e.target.value)}
                placeholder="e.g. under ₹8000 in black size 9"
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-purple-500 focus:bg-white"
              />
            </div>

            <button
              onClick={handleExecuteSearch}
              disabled={isProcessing}
              className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs sm:text-sm transition-all shadow-sm flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>{isProcessing ? 'Analyzing Image...' : 'Search Matching Inventory'}</span>
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
