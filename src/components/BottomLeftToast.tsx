import { useState, useEffect } from 'react';
import { X, CheckCircle } from 'lucide-react';

interface BottomLeftToastProps {
  title: string;
  description: string;
  isVisible: boolean;
  onClose: () => void;
  duration?: number;
}

export function BottomLeftToast({ 
  title, 
  description, 
  isVisible, 
  onClose, 
  duration = 5000 
}: BottomLeftToastProps) {
  useEffect(() => {
    if (isVisible && duration > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [isVisible, duration, onClose]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50">
      <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg max-w-md min-w-[320px] p-4">
        <div className="flex items-start gap-3">
          {/* Success Icon */}
          <div className="flex-shrink-0">
            <CheckCircle className="w-5 h-5 text-[color:var(--color-success)]" />
          </div>
          
          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[20px] mb-1">
              {title}
            </div>
            <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[18px]">
              {description}
            </div>
          </div>
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="flex-shrink-0 text-[color:var(--color-placeholder)] hover:text-[color:var(--color-muted-foreground)] transition-colors p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
