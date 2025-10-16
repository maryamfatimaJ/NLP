import { Play, Sparkles, Zap } from 'lucide-react';
import { ProcessingOptions } from '../types';

interface InputPanelProps {
  text: string;
  onTextChange: (text: string) => void;
  options: ProcessingOptions;
  onOptionsChange: (options: ProcessingOptions) => void;
  onProcess: () => void;
  onFullProcess: () => void;
  isDark: boolean;
}

export const InputPanel = ({
  text,
  onTextChange,
  options,
  onOptionsChange,
  onProcess,
  onFullProcess,
  isDark
}: InputPanelProps) => {
  const processingOptions = [
    { key: 'tokenization' as keyof ProcessingOptions, label: 'Tokenization', icon: '🔤' },
    { key: 'lowercasing' as keyof ProcessingOptions, label: 'Lowercasing', icon: '🔡' },
    { key: 'stopwordRemoval' as keyof ProcessingOptions, label: 'Stopword Removal', icon: '🚫' },
    { key: 'lemmatization' as keyof ProcessingOptions, label: 'Lemmatization', icon: '📖' },
    { key: 'stemming' as keyof ProcessingOptions, label: 'Stemming', icon: '✂️' },
    { key: 'vocabulary' as keyof ProcessingOptions, label: 'Vocabulary', icon: '📚' },
    { key: 'bagOfWords' as keyof ProcessingOptions, label: 'Bag of Words', icon: '🎒' },
    { key: 'tf' as keyof ProcessingOptions, label: 'TF Calculation', icon: '📊' },
    { key: 'tfidf' as keyof ProcessingOptions, label: 'TF-IDF', icon: '🔍' },
    { key: 'posTagging' as keyof ProcessingOptions, label: 'POS Tagging', icon: '🏷️' },
  ];

  const handleToggle = (key: keyof ProcessingOptions) => {
    onOptionsChange({ ...options, [key]: !options[key] });
  };

  const hasSelectedOptions = Object.values(options).some(v => v);

  return (
    <div className="h-full flex flex-col p-6">
      <div className="flex items-center gap-3 mb-4">
        <Sparkles className={`w-6 h-6 ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`} />
        <h2 className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
          Input Text
        </h2>
      </div>

      <div className="flex-1 mb-4">
        <textarea
          value={text}
          onChange={(e) => onTextChange(e.target.value)}
          placeholder="Enter your text here..."
          className={`w-full h-full resize-none rounded-lg p-4 font-mono text-sm transition-all duration-200 border-2 focus:outline-none focus:ring-2 ${
            isDark
              ? 'bg-gray-800 text-gray-100 border-gray-700 focus:border-cyan-500 focus:ring-cyan-500/20 placeholder-gray-500'
              : 'bg-white text-gray-900 border-gray-300 focus:border-cyan-500 focus:ring-cyan-500/20 placeholder-gray-400'
          }`}
        />
      </div>

      <div className="space-y-4">
        <div className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
          Processing Options
        </div>

        <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-2">
          {processingOptions.map((option) => (
            <label
              key={option.key}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-all duration-200 ${
                options[option.key]
                  ? isDark
                    ? 'bg-cyan-900/30 border-2 border-cyan-500'
                    : 'bg-cyan-50 border-2 border-cyan-500'
                  : isDark
                  ? 'bg-gray-800 border-2 border-gray-700 hover:border-gray-600'
                  : 'bg-gray-100 border-2 border-gray-300 hover:border-gray-400'
              }`}
            >
              <input
                type="checkbox"
                checked={options[option.key]}
                onChange={() => handleToggle(option.key)}
                className="w-4 h-4 rounded accent-cyan-500 cursor-pointer"
              />
              <span className="text-lg">{option.icon}</span>
              <span className={`text-xs font-medium flex-1 ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
                {option.label}
              </span>
            </label>
          ))}
        </div>

        <div className="flex gap-2">
          <button
            onClick={onProcess}
            disabled={!text.trim() || !hasSelectedOptions}
            className={`flex-1 py-3 rounded-lg font-semibold text-white transition-all duration-200 flex items-center justify-center gap-2 group ${
              !text.trim() || !hasSelectedOptions
                ? 'bg-gray-600 cursor-not-allowed opacity-50'
                : 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-[1.02]'
            }`}
          >
            <Play className="w-4 h-4 group-hover:scale-110 transition-transform" />
            <span className="text-sm">Run</span>
          </button>

          <button
            onClick={onFullProcess}
            disabled={!text.trim()}
            className={`flex-1 py-3 rounded-lg font-semibold text-white transition-all duration-200 flex items-center justify-center gap-2 group ${
              !text.trim()
                ? 'bg-gray-600 cursor-not-allowed opacity-50'
                : 'bg-gradient-to-r from-blue-500 to-violet-500 hover:from-blue-600 hover:to-violet-600 shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-[1.02]'
            }`}
          >
            <Zap className="w-4 h-4 group-hover:scale-110 transition-transform" />
            <span className="text-sm">Full Pipeline</span>
          </button>
        </div>
      </div>
    </div>
  );
};
