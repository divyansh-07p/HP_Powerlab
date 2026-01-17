import { useState } from 'react';
import { Upload, Camera, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';
import { PhotoScreeningResult, QualityStatus } from '../types';

const sampleResults: Record<string, PhotoScreeningResult> = {
  clean: {
    status: 'accept',
    confidence: 94,
    reason: 'Biomass appears clean with minimal contamination. No plastic or metal detected.',
    timestamp: new Date(),
  },
  fixable: {
    status: 'conditional',
    confidence: 78,
    reason: 'Some visible contamination detected. Can be cleaned before processing. Manual sorting recommended.',
    timestamp: new Date(),
  },
  contaminated: {
    status: 'reject',
    confidence: 91,
    reason: 'High plastic contamination detected. Material unsuitable for processing without extensive cleaning.',
    timestamp: new Date(),
  },
};

export function PhotoScreening() {
  const [result, setResult] = useState<PhotoScreeningResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileUpload = (type: keyof typeof sampleResults) => {
    setIsAnalyzing(true);
    setResult(null);

    setTimeout(() => {
      setResult(sampleResults[type]);
      setIsAnalyzing(false);
    }, 2000);
  };

  const getResultIcon = (status: QualityStatus) => {
    switch (status) {
      case 'accept':
        return <CheckCircle className="text-green-600" size={48} />;
      case 'conditional':
        return <AlertTriangle className="text-amber-600" size={48} />;
      case 'reject':
        return <XCircle className="text-red-600" size={48} />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">AI Photo Pre-Screening</h1>
        <p className="text-slate-600">Upload biomass images for AI-powered quality assessment before dispatch</p>
      </div>

      <div className="bg-white rounded-lg shadow-md border border-slate-200 p-8">
        {!result && !isAnalyzing && (
          <div>
            <div className="border-2 border-dashed border-slate-300 rounded-lg p-12 text-center mb-6">
              <Camera className="mx-auto text-slate-400 mb-4" size={64} />
              <h3 className="text-lg font-semibold text-slate-700 mb-2">Upload Biomass Image</h3>
              <p className="text-sm text-slate-500 mb-6">
                Take a photo or upload an image for AI quality assessment
              </p>
              <div className="flex gap-4 justify-center">
                <button className="flex items-center gap-2 px-6 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-800 transition-colors">
                  <Upload size={20} />
                  Choose File
                </button>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-6">
              <p className="text-sm font-medium text-slate-700 mb-3">Demo: Try sample images</p>
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => handleFileUpload('clean')}
                  className="p-4 border-2 border-green-300 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
                >
                  <div className="text-sm font-semibold text-green-800 mb-1">Clean Biomass</div>
                  <div className="text-xs text-green-600">High quality</div>
                </button>
                <button
                  onClick={() => handleFileUpload('fixable')}
                  className="p-4 border-2 border-amber-300 bg-amber-50 rounded-lg hover:bg-amber-100 transition-colors"
                >
                  <div className="text-sm font-semibold text-amber-800 mb-1">Needs Sorting</div>
                  <div className="text-xs text-amber-600">Minor contamination</div>
                </button>
                <button
                  onClick={() => handleFileUpload('contaminated')}
                  className="p-4 border-2 border-red-300 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
                >
                  <div className="text-sm font-semibold text-red-800 mb-1">Contaminated</div>
                  <div className="text-xs text-red-600">High plastic content</div>
                </button>
              </div>
            </div>
          </div>
        )}

        {isAnalyzing && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-slate-300 border-t-slate-700 mb-4"></div>
            <p className="text-lg font-medium text-slate-700">Analyzing image...</p>
            <p className="text-sm text-slate-500">AI model processing quality indicators</p>
          </div>
        )}

        {result && (
          <div>
            <div className="flex items-center justify-between mb-6 pb-6 border-b border-slate-200">
              <div className="flex items-center gap-4">
                {getResultIcon(result.status)}
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-1">Analysis Complete</h3>
                  <p className="text-sm text-slate-600">Confidence: {result.confidence}%</p>
                </div>
              </div>
              <StatusBadge status={result.status} />
            </div>

            <div className="bg-slate-50 rounded-lg p-6 mb-6">
              <h4 className="font-semibold text-slate-900 mb-2">Assessment Result</h4>
              <p className="text-slate-700">{result.reason}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h5 className="text-sm font-semibold text-blue-900 mb-1">Next Action</h5>
                <p className="text-sm text-blue-700">
                  {result.status === 'accept' && 'Dispatch truck for collection'}
                  {result.status === 'conditional' && 'Send sorting team with truck'}
                  {result.status === 'reject' && 'Do not dispatch. Contact supplier'}
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <h5 className="text-sm font-semibold text-slate-900 mb-1">Estimated Impact</h5>
                <p className="text-sm text-slate-700">
                  {result.status === 'accept' && 'Saves 2 hours processing time'}
                  {result.status === 'conditional' && 'Requires 30 min extra sorting'}
                  {result.status === 'reject' && 'Prevents contamination of 500kg batch'}
                </p>
              </div>
            </div>

            <button
              onClick={() => setResult(null)}
              className="w-full py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-800 transition-colors font-medium"
            >
              Screen Another Batch
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
