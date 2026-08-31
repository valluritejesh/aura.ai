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
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="relative w-full max-w-lg rounded-3xl bg-[#0B0B0D]/95 border border-[#D6B36A]/35 shadow-2xl p-6 sm:p-8 z-10 my-8 text-[#F7F4EE]"
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-[#111113] hover:bg-[#1C1C22] text-[#C8C2B5] hover:text-white transition-all border border-[#D6B36A]/20"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3.5 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#D6B36A] via-[#F4DFA6] to-[#EFE9DD] p-0.5 shadow-glow-gold">
            <div className="w-full h-full bg-[#050505] rounded-[14px] flex items-center justify-center">
              <Camera className="w-6 h-6 text-[#F4DFA6]" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-[#F7F4EE] font-display">Visual AI Search</h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#D6B36A]/10 text-[#F4DFA6] border border-[#D6B36A]/30">
                Multimodal Vision
              </span>
            </div>
            <p className="text-xs text-[#9D8148]">Search by image, silhouette, or visual reference</p>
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
                ? 'border-[#D6B36A] bg-[#D6B36A]/10'
                : 'border-[#D6B36A]/25 hover:border-[#D6B36A]/60 bg-[#111113]/60 hover:bg-[#111113]/90'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={e => e.target.files?.[0] && handleFileSelected(e.target.files[0])}
            />
            <div className="w-14 h-14 rounded-2xl bg-[#151518] mx-auto flex items-center justify-center mb-3 text-[#D6B36A] border border-[#D6B36A]/20">
              <Upload className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-[#F7F4EE] mb-1">
              Drag & Drop product reference image
            </h4>
            <p className="text-xs text-[#9E988C] mb-3">
              or paste directly from clipboard (<kbd className="font-mono bg-[#151518] px-1.5 py-0.5 rounded text-[10px] text-[#F4DFA6] border border-[#D6B36A]/20">Ctrl+V</kbd>)
            </p>
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#151518] text-[11px] text-[#EFE9DD] font-semibold border border-[#D6B36A]/20">
              Browse Files (PNG, JPG, WEBP)
            </span>
          </div>
        ) : (
          <div className="space-y-4 mb-4">
            <div className="relative rounded-2xl overflow-hidden border border-[#D6B36A]/40 bg-[#050505] flex items-center justify-center h-48">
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
                className="absolute top-3 right-3 p-1.5 rounded-full bg-black/80 hover:bg-black text-[#C8C2B5] hover:text-white transition-all border border-[#D6B36A]/20"
                title="Remove image"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center justify-between text-xs text-[#9D8148] px-1">
              <span className="truncate max-w-[240px] font-mono text-[11px] text-[#EFE9DD]">
                {imageName || 'Pasted Image'}
              </span>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="text-[#F4DFA6] hover:underline flex items-center gap-1 font-semibold"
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
            <label className="block text-xs font-bold uppercase tracking-wider text-[#C8C2B5] mb-1.5">
              Add Text Request (Optional)
            </label>
            <input
              type="text"
              value={customPrompt}
              onChange={e => setCustomPrompt(e.target.value)}
              placeholder="e.g., 'Find something similar under ₹7,000 in black'..."
              className="w-full px-4 py-2.5 rounded-xl glass-input text-xs text-[#F7F4EE] placeholder-[#68542A] focus:outline-none"
            />
          </div>
        )}

        {/* Action Button */}
        {imagePreview && (
          <button
            onClick={handleExecuteSearch}
            disabled={isProcessing}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#F4DFA6] via-[#D6B36A] to-[#9D8148] text-[#050505] text-xs font-extrabold shadow-glow-gold flex items-center justify-center gap-2 transition-all disabled:opacity-50"
          >
            {isProcessing ? (
              <>
                <Sparkles className="w-4 h-4 animate-spin text-[#050505]" />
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
