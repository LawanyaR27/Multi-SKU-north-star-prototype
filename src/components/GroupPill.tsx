import { X, Users } from 'lucide-react';

interface GroupPillProps {
  label: string;
  userCount: number;
  onRemove?: () => void;
  className?: string;
}

export function GroupPill({ label, userCount, onRemove, className = '' }: GroupPillProps) {
  return (
    <div className={`inline-flex items-center gap-2 bg-[color:var(--color-muted)] rounded-full pl-1 pr-3 py-1 ${className}`}>
      {/* Dark circular icon */}
      <div className="w-6 h-6 bg-[color:var(--color-primary)] rounded-full flex items-center justify-center">
        <Users className="w-3 h-3 text-[color:var(--color-primary-foreground)]" />
      </div>
      
      {/* Label with user count */}
      <span className="text-sm font-[family:var(--font-family-medium)] text-[color:var(--color-foreground)]">
        {label} ({userCount})
      </span>
      
      {/* Remove button */}
      {onRemove && (
        <button
          onClick={onRemove}
          className="w-4 h-4 text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)] transition-colors"
          aria-label={`Remove ${label}`}
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}