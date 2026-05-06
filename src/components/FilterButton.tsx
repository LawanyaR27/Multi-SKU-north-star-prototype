import { forwardRef } from "react";
import { ChevronDown } from "lucide-react";

interface FilterButtonProps {
  label: string;
  value?: string;
  isActive?: boolean;
  onClick?: () => void;
}

export const FilterButton = forwardRef<HTMLButtonElement, FilterButtonProps>(
  ({ label, value, isActive = false, onClick }, ref) => {
    return (
      <button 
        ref={ref}
        onClick={onClick}
        className={`px-3 py-2 rounded border text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] transition-colors flex items-center gap-1 ${
          isActive 
            ? 'bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] border-[color:var(--color-brand)]' 
            : 'bg-[color:var(--color-card)] text-[color:var(--color-foreground)] border-[color:var(--color-border-strong)] hover:border-[color:var(--color-placeholder)]'
        }`}
      >
        {value || label}
        <ChevronDown className="w-4 h-4" />
      </button>
    );
  }
);

FilterButton.displayName = "FilterButton";