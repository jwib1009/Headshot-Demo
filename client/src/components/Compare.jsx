import { useState } from 'react';

export default function Compare({ originalUrl, generatedUrl, onBack }) {
  const [showComparison, setShowComparison] = useState(true);

  return (
    <div className="w-full max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 text-center">Your Professional Headshot</h2>
      <p className="text-gray-500 text-center mt-1">Here's your transformed image</p>

      <div className="flex justify-center mt-5 mb-6">
        <button
          onClick={() => setShowComparison(!showComparison)}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-full hover:bg-gray-50 transition-colors cursor-pointer"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
          </svg>
          {showComparison ? 'Hide' : 'Show'} Comparison
        </button>
      </div>

      {showComparison ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative">
            <span className="absolute top-3 left-3 z-10 bg-gray-800/70 text-white text-xs font-semibold px-3 py-1 rounded-full">Before</span>
            <div className="rounded-2xl overflow-hidden shadow-lg bg-white">
              <div className="aspect-[3/4] bg-gray-100 flex items-center justify-center">
                {originalUrl ? (
                  <img src={originalUrl} alt="Original" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-gray-400">No image</span>
                )}
              </div>
            </div>
          </div>
          <div className="relative">
            <span className="absolute top-3 left-3 z-10 bg-purple-600 text-white text-xs font-semibold px-3 py-1 rounded-full">After</span>
            <div className="rounded-2xl overflow-hidden shadow-lg ring-2 ring-purple-400 bg-white">
              <div className="aspect-[3/4] bg-gray-100 flex items-center justify-center">
                {generatedUrl ? (
                  <img src={generatedUrl} alt="Generated headshot" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-gray-400">Not yet generated</span>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="max-w-md mx-auto relative">
          <span className="absolute top-3 left-3 z-10 bg-purple-600 text-white text-xs font-semibold px-3 py-1 rounded-full">After</span>
          <div className="rounded-2xl overflow-hidden shadow-lg ring-2 ring-purple-400 bg-white">
            <div className="aspect-[3/4] bg-gray-100 flex items-center justify-center">
              {generatedUrl ? (
                <img src={generatedUrl} alt="Generated headshot" className="w-full h-full object-cover" />
              ) : (
                <span className="text-gray-400">Not yet generated</span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
