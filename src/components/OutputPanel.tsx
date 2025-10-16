import { Copy, CheckCheck, ChevronDown, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { ProcessingResult } from '../types';

interface OutputPanelProps {
  result: ProcessingResult | null;
  isDark: boolean;
}

interface CollapsibleSectionProps {
  title: string;
  icon: string;
  isOpen: boolean;
  onToggle: () => void;
  isDark: boolean;
  children: React.ReactNode;
}

const CollapsibleSection = ({ title, icon, isOpen, onToggle, isDark, children }: CollapsibleSectionProps) => {
  return (
    <div
      className={`rounded-lg border-2 overflow-hidden transition-all duration-200 ${
        isDark ? 'border-gray-700 bg-gray-800/50' : 'border-gray-300 bg-white'
      }`}
    >
      <button
        onClick={onToggle}
        className={`w-full flex items-center justify-between p-4 transition-colors duration-200 ${
          isDark ? 'hover:bg-gray-750' : 'hover:bg-gray-50'
        }`}
      >
        <div className="flex items-center gap-3">
          <span className="text-xl">{icon}</span>
          <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {title}
          </span>
        </div>
        {isOpen ? (
          <ChevronDown className={`w-5 h-5 ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`} />
        ) : (
          <ChevronRight className={`w-5 h-5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
        )}
      </button>
      {isOpen && (
        <div className={`p-4 border-t-2 ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
          {children}
        </div>
      )}
    </div>
  );
};

export const OutputPanel = ({ result, isDark }: OutputPanelProps) => {
  const [copied, setCopied] = useState(false);
  const [openSections, setOpenSections] = useState<Set<string>>(new Set());

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(result, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleSection = (section: string) => {
    setOpenSections(prev => {
      const newSet = new Set(prev);
      if (newSet.has(section)) {
        newSet.delete(section);
      } else {
        newSet.add(section);
      }
      return newSet;
    });
  };

  if (!result) {
    return (
      <div className="h-full flex items-center justify-center p-6">
        <div className="text-center space-y-4">
          <div className={`text-6xl ${isDark ? 'opacity-20' : 'opacity-30'}`}>🤖</div>
          <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            Process some text to see results
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className={`text-2xl ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`}>📊</div>
          <h2 className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Output Results
          </h2>
        </div>
        <button
          onClick={handleCopy}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${
            isDark
              ? 'bg-gray-800 hover:bg-gray-750 text-gray-300 border border-gray-700'
              : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-300'
          }`}
        >
          {copied ? (
            <>
              <CheckCheck className="w-4 h-4" />
              <span className="text-sm">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span className="text-sm">Copy</span>
            </>
          )}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3">
        {result.tokens && (
          <CollapsibleSection
            title="Tokens"
            icon="🔤"
            isOpen={openSections.has('tokens')}
            onToggle={() => toggleSection('tokens')}
            isDark={isDark}
          >
            <div className="flex flex-wrap gap-2">
              {result.tokens.map((token, idx) => (
                <span
                  key={idx}
                  className={`px-3 py-1 rounded-full text-sm ${
                    isDark ? 'bg-gray-700 text-gray-200' : 'bg-gray-200 text-gray-700'
                  }`}
                >
                  {token}
                </span>
              ))}
            </div>
            <div className={`mt-3 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Total: {result.tokens.length} tokens
            </div>
          </CollapsibleSection>
        )}

        {result.lowercased && (
          <CollapsibleSection
            title="Lowercased Text"
            icon="🔡"
            isOpen={openSections.has('lowercased')}
            onToggle={() => toggleSection('lowercased')}
            isDark={isDark}
          >
            <div
              className={`p-3 rounded-lg font-mono text-sm ${
                isDark ? 'bg-gray-900 text-gray-300' : 'bg-gray-50 text-gray-700'
              }`}
            >
              {result.lowercased}
            </div>
          </CollapsibleSection>
        )}

        {result.stopwordsRemoved && (
          <CollapsibleSection
            title="After Stopword Removal"
            icon="🚫"
            isOpen={openSections.has('stopwords')}
            onToggle={() => toggleSection('stopwords')}
            isDark={isDark}
          >
            <div className="flex flex-wrap gap-2">
              {result.stopwordsRemoved.map((token, idx) => (
                <span
                  key={idx}
                  className={`px-3 py-1 rounded-full text-sm ${
                    isDark ? 'bg-emerald-900/30 text-emerald-300' : 'bg-emerald-100 text-emerald-700'
                  }`}
                >
                  {token}
                </span>
              ))}
            </div>
            <div className={`mt-3 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Remaining: {result.stopwordsRemoved.length} tokens
            </div>
          </CollapsibleSection>
        )}

        {result.lemmatized && (
          <CollapsibleSection
            title="Lemmatized"
            icon="📖"
            isOpen={openSections.has('lemmatized')}
            onToggle={() => toggleSection('lemmatized')}
            isDark={isDark}
          >
            <div className="flex flex-wrap gap-2">
              {result.lemmatized.map((token, idx) => (
                <span
                  key={idx}
                  className={`px-3 py-1 rounded-full text-sm ${
                    isDark ? 'bg-blue-900/30 text-blue-300' : 'bg-blue-100 text-blue-700'
                  }`}
                >
                  {token}
                </span>
              ))}
            </div>
          </CollapsibleSection>
        )}

        {result.stemmed && (
          <CollapsibleSection
            title="Stemmed"
            icon="✂️"
            isOpen={openSections.has('stemmed')}
            onToggle={() => toggleSection('stemmed')}
            isDark={isDark}
          >
            <div className="flex flex-wrap gap-2">
              {result.stemmed.map((token, idx) => (
                <span
                  key={idx}
                  className={`px-3 py-1 rounded-full text-sm ${
                    isDark ? 'bg-violet-900/30 text-violet-300' : 'bg-violet-100 text-violet-700'
                  }`}
                >
                  {token}
                </span>
              ))}
            </div>
          </CollapsibleSection>
        )}

        {result.vocabulary && (
          <CollapsibleSection
            title="Vocabulary"
            icon="📚"
            isOpen={openSections.has('vocabulary')}
            onToggle={() => toggleSection('vocabulary')}
            isDark={isDark}
          >
            <div className="flex flex-wrap gap-2 max-h-64 overflow-y-auto">
              {result.vocabulary.map((word, idx) => (
                <span
                  key={idx}
                  className={`px-3 py-1 rounded-full text-sm ${
                    isDark ? 'bg-teal-900/30 text-teal-300' : 'bg-teal-100 text-teal-700'
                  }`}
                >
                  {word}
                </span>
              ))}
            </div>
            <div className={`mt-3 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Vocabulary size: {result.vocabulary.length} unique words
            </div>
          </CollapsibleSection>
        )}

        {result.bagOfWords && (
          <CollapsibleSection
            title="Bag of Words"
            icon="🎒"
            isOpen={openSections.has('bow')}
            onToggle={() => toggleSection('bow')}
            isDark={isDark}
          >
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {Object.entries(result.bagOfWords)
                .sort(([, a], [, b]) => b - a)
                .map(([word, count]) => (
                  <div key={word} className="flex items-center gap-3">
                    <div className={`flex-1 font-mono text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      {word}
                    </div>
                    <div className={`text-sm font-semibold ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`}>
                      {count}
                    </div>
                    <div className="w-32 bg-gray-700 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full transition-all duration-500"
                        style={{
                          width: `${(count / Math.max(...Object.values(result.bagOfWords))) * 100}%`
                        }}
                      />
                    </div>
                  </div>
                ))}
            </div>
          </CollapsibleSection>
        )}

        {result.tf && (
          <CollapsibleSection
            title="Term Frequency (TF)"
            icon="📊"
            isOpen={openSections.has('tf')}
            onToggle={() => toggleSection('tf')}
            isDark={isDark}
          >
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {Object.entries(result.tf)
                .sort(([, a], [, b]) => b - a)
                .map(([word, freq]) => (
                  <div key={word} className="flex items-center gap-3">
                    <div className={`flex-1 font-mono text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      {word}
                    </div>
                    <div className={`text-sm ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`}>
                      {freq.toFixed(4)}
                    </div>
                    <div className="w-32 bg-gray-700 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-emerald-500 to-teal-500 h-full transition-all duration-500"
                        style={{ width: `${freq * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
            </div>
          </CollapsibleSection>
        )}

        {result.tfidf && (
          <CollapsibleSection
            title="TF-IDF Scores"
            icon="🔍"
            isOpen={openSections.has('tfidf')}
            onToggle={() => toggleSection('tfidf')}
            isDark={isDark}
          >
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {Object.entries(result.tfidf)
                .sort(([, a], [, b]) => b - a)
                .slice(0, 20)
                .map(([word, score]) => (
                  <div key={word} className="flex items-center gap-3">
                    <div className={`flex-1 font-mono text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      {word}
                    </div>
                    <div className={`text-sm ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`}>
                      {score.toFixed(4)}
                    </div>
                    <div className="w-32 bg-gray-700 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-violet-500 h-full transition-all duration-500"
                        style={{
                          width: `${(score / Math.max(...Object.values(result.tfidf))) * 100}%`
                        }}
                      />
                    </div>
                  </div>
                ))}
            </div>
            <div className={`mt-3 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Showing top 20 terms by TF-IDF score
            </div>
          </CollapsibleSection>
        )}

        {result.posTagged && (
          <CollapsibleSection
            title="POS Tags"
            icon="🏷️"
            isOpen={openSections.has('pos')}
            onToggle={() => toggleSection('pos')}
            isDark={isDark}
          >
            <div className="flex flex-wrap gap-2">
              {result.posTagged.map((item, idx) => (
                <div
                  key={idx}
                  className={`px-3 py-2 rounded-lg transition-all duration-200 ${
                    item.tag === 'NOUN'
                      ? isDark ? 'bg-blue-900/50 text-blue-300' : 'bg-blue-100 text-blue-700'
                      : item.tag === 'VERB'
                      ? isDark ? 'bg-emerald-900/50 text-emerald-300' : 'bg-emerald-100 text-emerald-700'
                      : item.tag === 'ADJ'
                      ? isDark ? 'bg-violet-900/50 text-violet-300' : 'bg-violet-100 text-violet-700'
                      : isDark ? 'bg-orange-900/50 text-orange-300' : 'bg-orange-100 text-orange-700'
                  }`}
                >
                  <div className="text-sm font-medium">{item.word}</div>
                  <div className="text-xs opacity-70">{item.tag}</div>
                </div>
              ))}
            </div>
          </CollapsibleSection>
        )}
      </div>
    </div>
  );
};
