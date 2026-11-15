'use client';

import React, { useState, useRef } from 'react';
import { Camera, Upload, Trash2, X, Check, RotateCcw, ZoomIn, Move } from 'lucide-react';

interface ResumePhotoModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentPhoto: string | null;
  currentShape: 'circle' | 'rounded';
  currentZoom: number;
  currentPosition: { x: number; y: number };
  onSave: (data: {
    photoUrl: string | null;
    shape: 'circle' | 'rounded';
    zoom: number;
    position: { x: number; y: number };
  }) => void;
  onRemove: () => void;
}

export const ResumePhotoModal: React.FC<ResumePhotoModalProps> = ({
  isOpen,
  onClose,
  currentPhoto,
  currentShape,
  currentZoom,
  currentPosition,
  onSave,
  onRemove,
}) => {
  const [photoPreview, setPhotoPreview] = useState<string | null>(currentPhoto);
  const [shape, setShape] = useState<'circle' | 'rounded'>(currentShape);
  const [zoom, setZoom] = useState<number>(currentZoom || 1);
  const [position, setPosition] = useState<{ x: number; y: number }>(
    currentPosition || { x: 50, y: 50 }
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMessage(null);

    // Validate type
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type.toLowerCase())) {
      setErrorMessage('Please upload a valid image file (JPG, JPEG, PNG, or WebP).');
      return;
    }

    // Validate size (max 6MB)
    if (file.size > 6 * 1024 * 1024) {
      setErrorMessage('Image size should be less than 6MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setPhotoPreview(result);
    };
    reader.readAsDataURL(file);
  };

  const handleApply = () => {
    onSave({
      photoUrl: photoPreview,
      shape,
      zoom,
      position,
    });
    onClose();
  };

  const handleResetDefault = () => {
    setPhotoPreview('/images/mohit_portrait.jpeg');
    setZoom(1);
    setPosition({ x: 50, y: 50 });
    setErrorMessage(null);
  };

  const handleRemovePhoto = () => {
    setPhotoPreview(null);
    onRemove();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="photo-modal-title"
    >
      <div
        className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden text-slate-800 dark:text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <Camera className="w-4 h-4" />
            </div>
            <div>
              <h3 id="photo-modal-title" className="text-base font-bold text-slate-900 dark:text-white">
                Customize Profile Photograph
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Upload, frame, and preview your professional portrait
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Error Message */}
          {errorMessage && (
            <div className="p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 rounded-lg text-xs text-red-700 dark:text-red-300">
              {errorMessage}
            </div>
          )}

          {/* Interactive Live Preview */}
          <div className="flex flex-col sm:flex-row items-center gap-6 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800">
            <div className="flex flex-col items-center">
              <div
                className={`relative w-28 h-28 overflow-hidden bg-slate-200 dark:bg-slate-700 border-2 border-blue-500 shadow-md ${
                  shape === 'circle' ? 'rounded-full' : 'rounded-2xl'
                }`}
              >
                {photoPreview ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={photoPreview}
                    alt="Resume Portrait Preview"
                    className="w-full h-full object-cover transition-transform"
                    style={{
                      transform: `scale(${zoom})`,
                      objectPosition: `${position.x}% ${position.y}%`,
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 text-xs font-mono">
                    <Camera className="w-8 h-8 stroke-1 text-slate-400 mb-1" />
                    <span>No Photo</span>
                  </div>
                )}
              </div>
              <span className="text-[11px] font-mono text-slate-500 mt-2 font-medium">
                Live Frame Preview
              </span>
            </div>

            <div className="flex-1 space-y-3 w-full">
              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1.5">
                  Frame Style
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setShape('circle')}
                    className={`py-1.5 px-3 rounded-lg text-xs font-medium border text-center transition-all ${
                      shape === 'circle'
                        ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                        : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    Circular Frame
                  </button>
                  <button
                    type="button"
                    onClick={() => setShape('rounded')}
                    className={`py-1.5 px-3 rounded-lg text-xs font-medium border text-center transition-all ${
                      shape === 'rounded'
                        ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                        : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    Rounded Frame
                  </button>
                </div>
              </div>

              {/* Upload New Photo Button */}
              <div>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800/60 hover:bg-blue-100 dark:hover:bg-blue-900/50 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Choose JPG, PNG or WebP Image</span>
                </button>
              </div>
            </div>
          </div>

          {/* Zoom & Positioning Sliders */}
          {photoPreview && (
            <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div>
                <div className="flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  <span className="flex items-center gap-1.5">
                    <ZoomIn className="w-3.5 h-3.5 text-blue-600" />
                    Zoom & Scale
                  </span>
                  <span className="text-slate-500 font-mono text-[11px]">{Math.round(zoom * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="1.8"
                  step="0.05"
                  value={zoom}
                  onChange={(e) => setZoom(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  <span className="flex items-center gap-1.5">
                    <Move className="w-3.5 h-3.5 text-blue-600" />
                    Vertical Alignment (Center Face)
                  </span>
                  <span className="text-slate-500 font-mono text-[11px]">{position.y}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="2"
                  value={position.y}
                  onChange={(e) =>
                    setPosition((prev) => ({ ...prev, y: parseInt(e.target.value, 10) }))
                  }
                  className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>Top Focus</span>
                  <span>Center</span>
                  <span>Bottom Focus</span>
                </div>
              </div>
            </div>
          )}

          {/* Quick Reset & Remove options */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
            <button
              type="button"
              onClick={handleResetDefault}
              className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset to Default Portrait</span>
            </button>

            {photoPreview && (
              <button
                type="button"
                onClick={handleRemovePhoto}
                className="inline-flex items-center gap-1 text-red-600 dark:text-red-400 hover:text-red-700 font-medium cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Remove Photo</span>
              </button>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end gap-2.5 px-6 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50">
          <button
            type="button"
            onClick={onClose}
            className="py-2 px-4 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="py-2 px-5 rounded-lg text-xs font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-xs inline-flex items-center gap-1.5"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Apply to Resume</span>
          </button>
        </div>
      </div>
    </div>
  );
};
