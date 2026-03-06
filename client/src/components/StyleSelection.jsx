const STYLES = [
  {
    id: 'corporate-classic',
    name: 'Corporate Classic',
    description: 'Clean, neutral background with professional lighting. Suitable for LinkedIn, company directories, and business cards.',
    gradient: 'from-slate-600 to-slate-800',
  },
  {
    id: 'creative-professional',
    name: 'Creative Professional',
    description: 'Modern look with subtle color grading and softer lighting. Ideal for portfolios, personal branding, and creative industry profiles.',
    gradient: 'from-indigo-500 to-purple-600',
  },
  {
    id: 'executive-portrait',
    name: 'Executive Portrait',
    description: 'Premium, polished appearance with refined contrast and studio-quality finish. Designed for C-suite bios, press kits, and formal publications.',
    gradient: 'from-amber-700 to-yellow-900',
  },
];

export default function StyleSelection({ selectedStyle, onSelect }) {
  return (
    <div className="w-full max-w-3xl mx-auto">
      <h2 className="text-xl font-semibold text-gray-800 mb-4 text-center">Choose a Style</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {STYLES.map((style) => (
          <button
            key={style.id}
            onClick={() => onSelect(style.id)}
            className={`group relative rounded-xl overflow-hidden text-left transition-all duration-200
              ${selectedStyle === style.id
                ? 'ring-3 ring-purple-500 scale-[1.02] shadow-lg'
                : 'ring-1 ring-gray-200 hover:ring-gray-300 hover:shadow-md'}`}
          >
            <div className={`h-32 bg-gradient-to-br ${style.gradient} flex items-center justify-center`}>
              <svg className="h-10 w-10 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0" />
              </svg>
            </div>
            <div className="p-4 bg-white">
              <h3 className="font-semibold text-gray-800">{style.name}</h3>
              <p className="text-gray-500 text-sm mt-1 leading-snug">{style.description}</p>
            </div>
            {selectedStyle === style.id && (
              <div className="absolute top-2 right-2 bg-purple-500 text-white rounded-full p-1">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
