import { Moon, Sun, Brain } from 'lucide-react';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export const Header = ({ isDark, onToggleTheme }: HeaderProps) => {
  return (
    <header
      className={`border-b transition-colors duration-300 ${
        isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'
      }`}
    >
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Brain className={`w-8 h-8 ${isDark ? 'text-cyan-400' : 'text-cyan-600'}`} />
            <div
              className={`absolute inset-0 blur-lg opacity-50 ${
                isDark ? 'bg-cyan-400' : 'bg-cyan-600'
              }`}
            />
          </div>
          <div>
            <h1
              className={`text-2xl font-bold bg-gradient-to-r ${
                isDark
                  ? 'from-cyan-400 to-blue-400'
                  : 'from-cyan-600 to-blue-600'
              } bg-clip-text text-transparent`}
            >
              NLP Text Processing Lab
            </h1>
          </div>
        </div>

        <button
          onClick={onToggleTheme}
          className={`p-3 rounded-lg transition-all duration-300 hover:scale-110 ${
            isDark
              ? 'bg-gray-800 hover:bg-gray-750 text-yellow-400'
              : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
          }`}
          aria-label="Toggle theme"
        >
          {isDark ? (
            <Sun className="w-5 h-5" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
        </button>
      </div>
    </header>
  );
};
