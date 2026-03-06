export default function Compare({ originalUrl, generatedUrl, onBack }) {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <h2 className="text-xl font-semibold text-gray-800 mb-6 text-center">Compare Results</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl overflow-hidden shadow-md bg-white">
          <div className="px-4 py-2 bg-gray-50 border-b">
            <span className="text-sm font-medium text-gray-600">Original</span>
          </div>
          <div className="aspect-square bg-gray-100 flex items-center justify-center">
            {originalUrl ? (
              <img src={originalUrl} alt="Original" className="w-full h-full object-cover" />
            ) : (
              <span className="text-gray-400">No image</span>
            )}
          </div>
        </div>
        <div className="rounded-xl overflow-hidden shadow-md bg-white">
          <div className="px-4 py-2 bg-gray-50 border-b">
            <span className="text-sm font-medium text-gray-600">Generated Headshot</span>
          </div>
          <div className="aspect-square bg-gray-100 flex items-center justify-center">
            {generatedUrl ? (
              <img src={generatedUrl} alt="Generated headshot" className="w-full h-full object-cover" />
            ) : (
              <span className="text-gray-400">Not yet generated</span>
            )}
          </div>
        </div>
      </div>
      <div className="flex justify-center mt-6">
        <button
          onClick={onBack}
          className="px-5 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Try a Different Style
        </button>
      </div>
    </div>
  );
}
