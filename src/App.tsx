import { useState } from 'react';
import { Header } from './components/Header';
import { InputPanel } from './components/InputPanel';
import { OutputPanel } from './components/OutputPanel';
import { ParticleBackground } from './components/ParticleBackground';
import { Alert } from './components/Alert';
import { ProcessingOptions, ProcessingResult } from './types';
import { processText, processFullPipeline } from './utils/textProcessing';

function App() {
  const [isDark, setIsDark] = useState(true);
  const [text, setText] = useState('');
  const [result, setResult] = useState<ProcessingResult | null>(null);
  const [alert, setAlert] = useState<string | null>(null);
  const [options, setOptions] = useState<ProcessingOptions>({
    tokenization: false,
    lowercasing: false,
    stopwordRemoval: false,
    lemmatization: false,
    stemming: false,
    vocabulary: false,
    bagOfWords: false,
    tf: false,
    tfidf: false,
    posTagging: false,
  });

  const showAlert = (message: string) => {
    setAlert(message);
    setTimeout(() => setAlert(null), 4000);
  };

  const handleProcess = () => {
    if (!text.trim()) {
      showAlert('Please enter some text before processing.');
      return;
    }

    const hasSelectedOptions = Object.values(options).some(v => v);
    if (!hasSelectedOptions) {
      showAlert('Please select at least one processing option.');
      return;
    }

    try {
      const processedResult = processText(text, options);
      setResult(processedResult);
    } catch (error) {
      showAlert('An error occurred while processing. Please try again.');
    }
  };

  const handleFullProcess = () => {
    if (!text.trim()) {
      showAlert('Please enter some text before processing.');
      return;
    }

    try {
      const processedResult = processFullPipeline(text);
      setResult(processedResult);
    } catch (error) {
      showAlert('An error occurred while processing. Please try again.');
    }
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDark ? 'bg-gray-950' : 'bg-gray-50'
      }`}
    >
      <ParticleBackground isDark={isDark} />

      {alert && <Alert message={alert} onClose={() => setAlert(null)} isDark={isDark} />}

      <div className="relative z-10 min-h-screen flex flex-col">
        <Header isDark={isDark} onToggleTheme={() => setIsDark(!isDark)} />

        <div className="flex-1 flex flex-col lg:flex-row">
          <div
            className={`w-full lg:w-1/2 border-b lg:border-b-0 lg:border-r transition-colors duration-300 ${
              isDark ? 'border-gray-800' : 'border-gray-200'
            }`}
          >
            <InputPanel
              text={text}
              onTextChange={setText}
              options={options}
              onOptionsChange={setOptions}
              onProcess={handleProcess}
              onFullProcess={handleFullProcess}
              isDark={isDark}
            />
          </div>

          <div className="w-full lg:w-1/2">
            <OutputPanel result={result} isDark={isDark} />
          </div>
        </div>

        <footer
          className={`border-t py-3 text-center text-sm transition-colors duration-300 ${
            isDark
              ? 'border-gray-800 text-gray-500'
              : 'border-gray-200 text-gray-600'
          }`}
        >
          Built for AI Learners
        </footer>
      </div>
    </div>
  );
}

export default App;
