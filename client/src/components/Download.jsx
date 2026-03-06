import { useState } from 'react';

export default function Download({ generatedUrl }) {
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
    <div className="flex flex-col items-center gap-2">
      <button
        onClick={handleDownload}
        disabled={!generatedUrl}
        className={`px-6 py-3 rounded-lg font-medium text-white transition-colors
          ${generatedUrl
            ? 'bg-blue-600 hover:bg-blue-700 cursor-pointer'
            : 'bg-gray-300 cursor-not-allowed'}`}
      >
        Download Headshot
      </button>
      {downloaded && (
        <p className="text-green-600 text-sm font-medium">Downloaded successfully!</p>
      )}
    </div>
  );
}
