import { AlertCircle, X } from 'lucide-react';

interface AlertProps {
  message: string;
  onClose: () => void;
  isDark: boolean;
}

export const Alert = ({ message, onClose, isDark }: AlertProps) => {
  return (
    <div
      className={`fixed top-4 right-4 max-w-md rounded-lg shadow-lg border-2 p-4 flex items-start gap-3 animate-slide-in z-50 ${
        isDark
          ? 'bg-red-900/90 border-red-700 text-red-100'
          : 'bg-red-50 border-red-300 text-red-900'
      }`}
    >
      <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
      <div className="flex-1">
        <p className="text-sm font-medium">{message}</p>
      </div>
      <button
        onClick={onClose}
        className={`flex-shrink-0 rounded transition-colors ${
          isDark ? 'hover:bg-red-800' : 'hover:bg-red-200'
        }`}
      >
        <X className="w-5 h-5" />
      </button>
    </div>
  );
};
