import { useState } from 'react';
import Upload from './components/Upload';
import StyleSelection from './components/StyleSelection';
import Compare from './components/Compare';
import Download from './components/Download';

const STEPS = { UPLOAD: 0, STYLE: 1, RESULT: 2 };
const STEP_LABELS = ['Upload', 'Style', 'Result'];

export default function App() {
  const [step, setStep] = useState(STEPS.UPLOAD);
  const [originalUrl, setOriginalUrl] = useState(null);
  const [uploadedFilename, setUploadedFilename] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState(null);
  const [generatedUrl, setGeneratedUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleUpload(selectedFile) {
    setOriginalUrl(URL.createObjectURL(selectedFile));
    setError(null);

    const formData = new FormData();
    formData.append('photo', selectedFile);

    try {
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setUploadedFilename(data.filename);
      setStep(STEPS.STYLE);
    } catch (err) {
      setError(err.message || 'Upload failed. Please try again.');
    }
  }

  async function handleGenerate() {
    if (!selectedStyle || !uploadedFilename) return;
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ filename: uploadedFilename, style: selectedStyle }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setGeneratedUrl(data.generatedUrl);
      setStep(STEPS.RESULT);
    } catch (err) {
      setError(err.message || 'Generation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  function handleBack() {
    setSelectedStyle(null);
    setGeneratedUrl(null);
    setStep(STEPS.STYLE);
  }

  function handleReset() {
    setStep(STEPS.UPLOAD);
    setOriginalUrl(null);
    setUploadedFilename(null);
    setSelectedStyle(null);
    setGeneratedUrl(null);
    setError(null);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="pt-8 pb-2">
        <h1
          className="text-4xl font-bold text-purple-600 text-center cursor-pointer"
          onClick={handleReset}
        >
          HeadshotPro AI
        </h1>
        <p className="text-center text-gray-500 mt-2">
          Transform any photo into a professional headshot in seconds
        </p>
      </header>

      {/* Stepper */}
      <div className="max-w-md mx-auto px-4 mt-8 mb-10">
        <div className="flex items-center">
          {STEP_LABELS.map((label, i) => (
            <div key={label} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold transition-all
                    ${i < step
                      ? 'bg-purple-500 text-white'
                      : i === step
                        ? 'bg-purple-500 text-white ring-4 ring-purple-200 scale-110'
                        : 'bg-gray-200 text-gray-500'}`}
                >
                  {i < step ? (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    i + 1
                  )}
                </div>
                <span className={`mt-2 text-xs font-semibold ${i <= step ? 'text-purple-600' : 'text-gray-400'}`}>
                  {label}
                </span>
              </div>
              {i < STEP_LABELS.length - 1 && (
                <div className={`flex-1 h-1 mx-2 rounded-full transition-colors ${i < step ? 'bg-purple-500' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Main content */}
      <main className="max-w-5xl mx-auto px-4 pb-12">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm text-center">
            {error}
          </div>
        )}

        {step === STEPS.UPLOAD && (
          <Upload onUpload={handleUpload} />
        )}

        {step === STEPS.STYLE && (
          <div className="space-y-6">
            {originalUrl && (
              <div className="flex justify-center">
                <img src={originalUrl} alt="Uploaded" className="h-40 w-40 object-cover rounded-xl shadow-md" />
              </div>
            )}
            <StyleSelection selectedStyle={selectedStyle} onSelect={setSelectedStyle} />
            <div className="flex justify-center">
              <button
                onClick={handleGenerate}
                disabled={!selectedStyle || loading}
                className={`px-8 py-3 rounded-lg font-medium text-white transition-colors
                  ${selectedStyle && !loading
                    ? 'bg-purple-600 hover:bg-purple-700 cursor-pointer'
                    : 'bg-gray-300 cursor-not-allowed'}`}
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Generating...
                  </span>
                ) : (
                  'Generate Headshot'
                )}
              </button>
            </div>
          </div>
        )}

        {step === STEPS.RESULT && (
          <div className="space-y-6">
            <Compare originalUrl={originalUrl} generatedUrl={generatedUrl} onBack={handleBack} />
            <div className="flex justify-center">
              <Download generatedUrl={generatedUrl} onReset={handleReset} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
