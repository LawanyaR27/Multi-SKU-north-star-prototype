import { useState } from "react";
import { X } from "lucide-react";
import RadioEmpty from "../imports/RadioEmpty-115-1080";
import { LicenseOption } from "../data/manageUsersConstants";

interface LicenseSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
  userAvatar: string;
  currentLicense: string;
  availableLicenses: LicenseOption[];
  licensePoolName: string;
  onSelectLicense: (licenseType: string) => void;
}

export function LicenseSelectionModal({
  isOpen,
  onClose,
  userName,
  userAvatar,
  currentLicense,
  availableLicenses,
  licensePoolName,
  onSelectLicense
}: LicenseSelectionModalProps) {
  const [selectedLicense, setSelectedLicense] = useState<string>(currentLicense || '');
  const [notifyLearner, setNotifyLearner] = useState<boolean>(true);

  if (currentLicense !== selectedLicense && !selectedLicense) {
    setSelectedLicense(currentLicense || '');
  }

  if (!isOpen) return null;

  const handleAssign = () => {
    onSelectLicense(selectedLicense);
    console.log(`License change notification ${notifyLearner ? 'enabled' : 'disabled'} for ${userName}`);
    onClose();
  };

  const handleClose = () => {
    setSelectedLicense(currentLicense || '');
    setNotifyLearner(true);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[color:var(--color-foreground)]/75 animate-in fade-in duration-200" onClick={onClose} />
      
      <div className="relative bg-[color:var(--color-card)] rounded-lg shadow-xl max-w-lg w-full max-h-[90vh] overflow-hidden animate-in zoom-in-95 duration-200" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-6 border-b border-[color:var(--color-border-strong)] bg-[color:var(--color-card)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[color:var(--color-brand)] rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-[color:var(--color-primary-foreground)] font-[family:var(--font-family-medium)] text-[length:var(--text-base)]">{userAvatar}</span>
            </div>
            <h2 className="font-[family:var(--font-family-medium)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)] leading-[21.6px]">
              Choose a license for {userName}
            </h2>
          </div>
          <button onClick={handleClose} className="p-1 hover:bg-[color:var(--color-surface)] rounded transition-colors flex-shrink-0">
            <X className="w-5 h-5 text-[color:var(--color-placeholder)]" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-3">
            {availableLicenses.map((license) => {
              const isSelected = license.type === selectedLicense;
              return (
                <div
                  key={license.type}
                  onClick={() => setSelectedLicense(license.type)}
                  className={`block w-full p-4 rounded-lg border-2 text-left transition-all cursor-pointer hover:border-[color:var(--color-brand)] ${
                    isSelected ? 'border-[color:var(--color-brand)] bg-[color:var(--color-brand-light)]' : 'border-[color:var(--color-border-strong)]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-1 flex-shrink-0 w-6 h-6">
                      {isSelected ? (
                        <div className="w-6 h-6 rounded-full border-2 border-[color:var(--color-brand)] bg-[color:var(--color-card)] flex items-center justify-center">
                          <div className="w-3 h-3 rounded-full bg-[color:var(--color-brand)]" />
                        </div>
                      ) : (
                        <RadioEmpty />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <h3 className={`font-[family:var(--font-family-medium)] text-[length:var(--text-base)] leading-[19.2px] ${
                          isSelected ? 'text-[color:var(--color-brand)]' : 'text-[color:var(--color-foreground)]'
                        }`}>
                          {license.name}
                        </h3>
                        {license.type === currentLicense && (
                          <span className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-2 py-1 rounded text-[length:var(--text-2xs)] font-[family:var(--font-family-medium)] uppercase tracking-wide flex-shrink-0">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px] mb-2">
                        {license.description}
                      </p>
                      <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-placeholder)] leading-[16.8px]">
                        {license.remaining} licenses available in {licensePoolName}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="border-t border-[color:var(--color-border-strong)] bg-[color:var(--color-card)] p-6 space-y-4 flex-shrink-0">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="notify-learner"
              checked={notifyLearner}
              onChange={(e) => setNotifyLearner(e.target.checked)}
              className="w-4 h-4 rounded border-[color:var(--color-border-strong)] text-[color:var(--color-brand)] focus:ring-[color:var(--color-brand)] focus:ring-offset-0"
            />
            <label htmlFor="notify-learner" className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px] cursor-pointer">
              Notify learner about license change
            </label>
          </div>
          
          <a href="#" className="text-[color:var(--color-brand)] font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] leading-[19.6px] underline hover:no-underline">
            Learn more about licenses
          </a>
          
          <div className="flex items-center justify-end gap-3">
            <button
              onClick={handleClose}
              className="px-4 py-2 border border-[color:var(--color-border-strong)] text-[color:var(--color-foreground)] rounded font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] leading-[16.8px] hover:border-[color:var(--color-placeholder)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-brand)] focus:ring-offset-1 transition-colors"
            >
              Close
            </button>
            <button
              onClick={handleAssign}
              disabled={!selectedLicense}
              className={`px-4 py-2 rounded font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] leading-[16.8px] transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 ${
                selectedLicense
                  ? 'bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] hover:bg-[color:var(--color-brand-hover)] focus:ring-[color:var(--color-brand)]'
                  : 'bg-[color:var(--color-border-strong)] text-[color:var(--color-placeholder)] cursor-not-allowed focus:ring-[color:var(--color-border-strong)]'
              }`}
            >
              {currentLicense && currentLicense !== selectedLicense ? 'Change license' : 'Assign license'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}