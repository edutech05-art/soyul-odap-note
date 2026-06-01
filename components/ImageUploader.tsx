'use client';

import { useRef, useState } from 'react';

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
  preview: string | null;
}

/** 문제 이미지 업로드 컴포넌트 */
export default function ImageUploader({ onImageSelect, preview }: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      onImageSelect(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-center text-pink-700 mb-4">
        📸 문제 사진을 업로드하세요!
      </h2>
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`
          border-4 border-dashed rounded-2xl p-8 text-center cursor-pointer
          transition-all duration-200
          ${dragging
            ? 'border-pink-500 bg-pink-100 scale-105'
            : 'border-pink-300 bg-pink-50 hover:bg-pink-100'}
        `}
      >
        {preview ? (
          <div className="flex flex-col items-center gap-3">
            <img
              src={preview}
              alt="업로드된 문제"
              className="max-h-64 rounded-xl shadow-md object-contain"
            />
            <p className="text-pink-600 font-medium">클릭하여 다른 사진 선택</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <span className="text-6xl">📷</span>
            <p className="text-xl font-bold text-pink-600">사진을 드래그하거나 클릭!</p>
            <p className="text-pink-400 text-sm">JPG, PNG, GIF 지원</p>
          </div>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => { if (e.target.files?.[0]) handleFile(e.target.files[0]); }}
      />
    </div>
  );
}
