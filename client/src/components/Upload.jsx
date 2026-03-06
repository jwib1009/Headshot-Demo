import { useState, useRef } from 'react';

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_SIZE = 10 * 1024 * 1024; // 10 MB
const MIN_DIMENSION = 512;

export default function Upload({ onUpload }) {
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState(null);
  const inputRef = useRef(null);

  function validateFile(file) {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      return 'Please upload a JPEG, PNG, or WebP image.';
    }
    if (file.size > MAX_SIZE) {
      return 'File is too large. Maximum size is 10 MB.';
    }
    return null;
  }

  function validateDimensions(file) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(img.src);
        if (img.width < MIN_DIMENSION || img.height < MIN_DIMENSION) {
          resolve(`Image must be at least ${MIN_DIMENSION}x${MIN_DIMENSION} pixels.`);
        } else {
          resolve(null);
        }
      };
      img.onerror = () => resolve('Could not read image file.');
      img.src = URL.createObjectURL(file);
    });
  }

  async function handleFile(file) {
    setError(null);
    const typeError = validateFile(file);
    if (typeError) { setError(typeError); return; }

    const dimError = await validateDimensions(file);
    if (dimError) { setError(dimError); return; }

    onUpload(file);
  }

  function onDrop(e) {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) handleFile(e.dataTransfer.files[0]);
  }

  function onDragOver(e) {
    e.preventDefault();
    setDragActive(true);
  }

  function onDragLeave() {
    setDragActive(false);
  }

  function onChange(e) {
    if (e.target.files?.[0]) handleFile(e.target.files[0]);
  }

  return (
    <div className="w-full max-w-lg mx-auto">
      <div
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onClick={() => inputRef.current?.click()}
        className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-colors
          ${dragActive ? 'border-purple-500 bg-purple-50' : 'border-gray-300 hover:border-gray-400 bg-white'}`}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".jpg,.jpeg,.png,.webp"
          onChange={onChange}
          className="hidden"
        />
        <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
            d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
        </svg>
        <p className="text-gray-600 font-medium">Drag & drop your photo here</p>
        <p className="text-gray-400 text-sm mt-1">or click to browse</p>
        <p className="text-gray-400 text-xs mt-3">JPEG, PNG, or WebP &middot; Min 512x512 &middot; Max 10 MB</p>
      </div>
      {error && (
        <p className="mt-3 text-red-500 text-sm text-center">{error}</p>
      )}
    </div>
  );
}
