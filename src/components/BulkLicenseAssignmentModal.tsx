import { X, Check } from "lucide-react";
import { useState } from "react";

interface User {
  id: string;
  name: string;
  email: string;
  licenseType: string | null;
  avatar: string;
}

interface BulkLicenseAssignmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedUsers: User[];
  onAssignLicenses: (userIds: string[], licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth') => void;
}

export function BulkLicenseAssignmentModal({ 
  isOpen, 
  onClose, 
  selectedUsers,
  onAssignLicenses
}: BulkLicenseAssignmentModalProps) {
  const [selectedLicense, setSelectedLicense] = useState<'Enterprise' | 'AI Readiness' | 'AI Growth' | null>(null);
  
  if (!isOpen) return null;

  const handleAssign = () => {
    if (!selectedLicense) return;
    
    const userIds = selectedUsers.map(u => u.id);
    onAssignLicenses(userIds, selectedLicense);
    
    // Reset and close
    setSelectedLicense(null);
    onClose();
  };

  const handleClose = () => {
    setSelectedLicense(null);
    onClose();
  };

  const licenseOptions = [
    { type: 'Enterprise' as const },
    { type: 'AI Readiness' as const },
    { type: 'AI Growth' as const }
  ];

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-[color:var(--color-foreground)]/75" onClick={handleClose} />
      
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="bg-[color:var(--color-card)] rounded-lg shadow-xl w-full max-w-3xl relative max-h-[90vh] flex flex-col">
          
          {/* Header */}
          <div className="flex items-center justify-between px-8 py-6 border-b border-[color:var(--color-border)]">
            <div>
              <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-xl)] text-[color:var(--color-foreground)]">
                Assign licenses
              </h2>
              <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] mt-1">
                {selectedUsers.length} user{selectedUsers.length !== 1 ? 's' : ''} selected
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
            
            {/* Choose License */}
            <div className="mb-4">
              <h3 className="font-[family:var(--font-family-medium)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] mb-2">
                Choose license type
              </h3>
              <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] mb-4">
                Add-ons are automatically available to all users with the assigned base license.
              </p>
              
              <div className="grid grid-cols-2 gap-3">
                {licenseOptions.map((option) => {
                  const isSelected = selectedLicense === option.type;
                  return (
                    <button
                      key={option.type}
                      onClick={() => setSelectedLicense(option.type)}
                      className={`relative p-5 rounded-lg border-2 transition-all text-left ${
                        isSelected
                          ? 'border-[color:var(--color-brand)] bg-[color:var(--color-brand-muted)]'
                          : 'border-[color:var(--color-border)] bg-[color:var(--color-card)] hover:border-[color:var(--color-muted-foreground)]'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <span className={`font-[family:var(--font-family-medium)] text-[length:var(--text-base)] ${
                          isSelected ? 'text-[color:var(--color-brand)]' : 'text-[color:var(--color-foreground)]'
                        }`}>
                          {option.type}
                        </span>
                        {isSelected && (
                          <div className="flex-shrink-0 w-6 h-6 bg-[color:var(--color-brand)] rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-[color:var(--color-destructive-foreground)]" />
                          </div>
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
              onClick={handleAssign}
              disabled={!selectedLicense}
              className={`px-6 py-2.5 rounded-lg font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] transition-all ${
                selectedLicense
                  ? 'bg-[color:var(--color-brand)] text-[color:var(--color-destructive-foreground)] hover:bg-[color:var(--color-brand-hover)] shadow-sm'
                  : 'bg-[color:var(--color-muted)] text-[color:var(--color-muted-foreground)] cursor-not-allowed'
              }`}
            >
              Assign licenses
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}