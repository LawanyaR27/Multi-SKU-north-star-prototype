import { X, Check } from "lucide-react";
import { useEffect } from "react";

interface CustomToastProps {
  isVisible: boolean;
  onClose: () => void;
  title: string;
  description: string;
  duration?: number;
}

export function CustomToast({ 
  isVisible, 
  onClose, 
  title, 
  description, 
  duration = 5000 
}: CustomToastProps) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [isVisible, duration, onClose]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <div className="bg-[color:var(--color-surface)] border-2 border-[color:var(--color-success-dark)] rounded-2xl p-6 shadow-lg max-w-sm w-full">
        {/* Header with icon and close button */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[color:var(--color-success-dark)] rounded-full flex items-center justify-center">
              <Check className="w-5 h-5 text-[color:var(--color-primary-foreground)]" />
            </div>
            <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[19.2px]">
              {title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-[color:var(--color-muted)] rounded transition-colors"
          >
            <X className="w-4 h-4 text-[color:var(--color-muted-foreground)]" />
          </button>
        </div>

        {/* Description */}
        <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px]">
          {description}
        </p>
      </div>
    </div>
  );
}
