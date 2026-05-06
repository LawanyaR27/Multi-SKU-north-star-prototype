import { useState } from "react";
import { X, Check } from "lucide-react";

interface ChangeLicenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: {
    id: string;
    name: string;
    licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null;
    licensePool: string;
  };
  onUpdateLicense: (userId: string, licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null) => void;
}

export function ChangeLicenseModal({ isOpen, onClose, user, onUpdateLicense }: ChangeLicenseModalProps) {
  const [selectedLicense, setSelectedLicense] = useState<'Enterprise' | 'AI Readiness' | 'AI Growth' | null>(user.licenseType);

  if (!isOpen) return null;

  const licenseOptions = [
    { type: 'Enterprise' as const },
    { type: 'AI Readiness' as const },
    { type: 'AI Growth' as const }
  ];

  const handleConfirmChange = () => {
    if (selectedLicense) {
      onUpdateLicense(user.id, selectedLicense);
      onClose();
    }
  };

  const handleClose = () => {
    setSelectedLicense(user.licenseType);
    onClose();
  };

  const hasChanges = selectedLicense !== user.licenseType;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-[color:var(--color-foreground)]/75" onClick={handleClose} />
      
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="bg-[color:var(--color-card)] rounded-lg shadow-xl w-full max-w-2xl relative max-h-[90vh] flex flex-col">
          
          {/* Header */}
          <div className="flex items-center justify-between px-8 py-6 border-b border-[color:var(--color-border)]">
            <div>
              <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-xl)] text-[color:var(--color-foreground)]">
                Change license
              </h2>
              <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] mt-1">
                {user.name}
              </p>
            </div>
            <button
              onClick={handleClose}
              className="p-2 hover:bg-[color:var(--color-accent)] rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-[color:var(--color-muted-foreground)]" />
            </button>
          </div>

          {/* Content */}
          <div className="px-8 py-6 overflow-y-auto flex-1">
            
            {/* License Type */}
            <div className="mb-4">
              <h3 className="font-[family:var(--font-family-medium)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] mb-4">
                License type
              </h3>
              <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] mb-4">
                Add-ons are automatically available to all users with the assigned base license.
              </p>
              
              <div className="space-y-2">
                {licenseOptions.map((option) => {
                  const isSelected = selectedLicense === option.type;
                  const isCurrent = user.licenseType === option.type;
                  
                  return (
                    <button
                      key={option.type}
                      onClick={() => setSelectedLicense(option.type)}
                      className={`w-full p-4 rounded-lg border transition-all text-left ${
                        isSelected
                          ? 'border-[color:var(--color-brand)] bg-[color:var(--color-brand-muted)]'
                          : 'border-[color:var(--color-border)] bg-[color:var(--color-card)] hover:border-[color:var(--color-muted-foreground)]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                            isSelected
                              ? 'bg-[color:var(--color-brand)] border-[color:var(--color-brand)]'
                              : 'bg-[color:var(--color-card)] border-[color:var(--color-border)]'
                          }`}>
                            {isSelected && <Check className="w-3 h-3 text-[color:var(--color-destructive-foreground)]" />}
                          </div>
                          <span className={`font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] ${
                            isSelected ? 'text-[color:var(--color-brand)]' : 'text-[color:var(--color-foreground)]'
                          }`}>
                            {option.type}
                          </span>
                        </div>
                        {isCurrent && (
                          <span className="px-2.5 py-1 rounded-full bg-[color:var(--color-secondary)] text-[color:var(--color-muted-foreground)] text-[length:var(--text-xs)] font-[family:var(--font-family-medium)]">
                            Current
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-[color:var(--color-border)] px-8 py-5 bg-[color:var(--color-surface)] flex items-center justify-between">
            <button
              onClick={handleClose}
              className="px-5 py-2.5 border border-[color:var(--color-border)] text-[color:var(--color-foreground)] rounded-lg font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] hover:bg-[color:var(--color-card)] transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmChange}
              disabled={!hasChanges}
              className={`px-6 py-2.5 rounded-lg font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] transition-all ${
                hasChanges
                  ? 'bg-[color:var(--color-brand)] text-[color:var(--color-destructive-foreground)] hover:bg-[color:var(--color-brand-hover)] shadow-sm'
                  : 'bg-[color:var(--color-muted)] text-[color:var(--color-muted-foreground)] cursor-not-allowed'
              }`}
            >
              Save changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}