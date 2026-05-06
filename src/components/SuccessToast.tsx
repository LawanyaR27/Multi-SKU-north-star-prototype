import { useState, useEffect } from "react";
import svgPaths from "../imports/svg-kuwr1zd8p6";

interface SuccessToastProps {
  title: string;
  description: string;
  isVisible: boolean;
  onClose: () => void;
  autoHideDuration?: number; // in milliseconds, default 5 seconds
}

function Icon() {
  return (
    <div className="relative shrink-0 size-8" data-name="icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="icon">
          <path d={svgPaths.p3f8dfa00} fill="var(--success-dark)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Close() {
  return (
    <div className="relative shrink-0 size-5" data-name="close">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="close">
          <path d={svgPaths.p9642f00} fill="var(--foreground)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

export function SuccessToast({ 
  title, 
  description, 
  isVisible, 
  onClose, 
  autoHideDuration = 5000 
}: SuccessToastProps) {
  useEffect(() => {
    if (isVisible && autoHideDuration > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, autoHideDuration);

      return () => clearTimeout(timer);
    }
  }, [isVisible, autoHideDuration, onClose]);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-right-full duration-300">
      <div className="bg-[color:var(--color-success-light)] relative rounded-[16px] min-w-[320px] max-w-[420px] shadow-lg">
        <div className="relative">
          <div className="box-border content-stretch flex gap-4 items-start justify-start overflow-clip p-[16px] relative">
            <Icon />
            <div className="basis-0 content-stretch flex flex-col gap-2 grow items-start justify-end min-h-px min-w-px relative shrink-0">
              <div className="relative shrink-0 w-full">
                <div className="flex flex-row items-center justify-center relative size-full">
                  <div className="box-border content-stretch flex items-center justify-center pl-0 pr-8 py-0 relative w-full">
                    <div className="basis-0 font-[family:var(--font-family-medium)] grow leading-[1.2] min-h-px min-w-px not-italic relative shrink-0 text-[color:var(--color-foreground)] text-[length:var(--text-base)]">
                      {title}
                    </div>
                  </div>
                </div>
              </div>
              <div className="font-[family:var(--font-family-regular)] leading-[1.4] not-italic relative shrink-0 text-[color:var(--color-foreground)] text-[length:var(--text-sm)] w-full">
                {description}
              </div>
            </div>
            <button
              onClick={onClose}
              className="absolute box-border content-stretch flex gap-1 items-center justify-center overflow-clip p-[7px] right-[9px] rounded-[4px] top-2 hover:bg-[color:var(--color-foreground)]/5 transition-colors"
              aria-label="Close notification"
            >
              <Close />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}