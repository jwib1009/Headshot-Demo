import { useState } from 'react';

export default function Download({ generatedUrl, onReset }) {
  const [downloaded, setDownloaded] = useState(false);

  async function handleDownload() {
    if (!generatedUrl) return;
    try {
      const response = await fetch(generatedUrl);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'headshot.png';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 3000);
    } catch {
      // fall through silently
    }
  }

  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-xs mx-auto">
      <button
        onClick={handleDownload}
        disabled={!generatedUrl}
        className={`w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full font-semibold text-white transition-colors ${generatedUrl ? "bg-purple-600 hover:bg-purple-700 cursor-pointer shadow-lg shadow-purple-200" : "bg-gray-300 cursor-not-allowed"}`}
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V3" />
        </svg>
        Download Headshot
      </button>
      <button onClick={onReset} className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full font-semibold text-purple-600 border-2 border-purple-600 bg-white hover:bg-purple-50 transition-colors cursor-pointer">Generate Another Headshot</button>
      {downloaded && (
        <p className="text-green-600 text-sm font-medium">Downloaded successfully!</p>
      )}
    </div>
  );
}
