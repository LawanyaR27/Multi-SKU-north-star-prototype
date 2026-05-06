import { useState, useEffect } from "react";
import { X, Users } from "lucide-react";

interface User {
  id: string;
  name: string;
  email: string;
  licensePool: string;
  licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null;
  avatar: string;
}

interface LicensePool {
  id: string;
  name: string;
  isDefault: boolean;
  availableLicenses: {
    [key: string]: number; // licenseType: available count
  };
}

interface ChangeLicensePoolModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User;
  availablePools: LicensePool[];
  onUpdateUserLicensePool: (userId: string, newLicensePool: string) => void;
}

export function ChangeLicensePoolModal({ 
  isOpen, 
  onClose, 
  user, 
  availablePools,
  onUpdateUserLicensePool 
}: ChangeLicensePoolModalProps) {
  const [selectedPoolId, setSelectedPoolId] = useState<string>('');

  useEffect(() => {
    if (isOpen && user) {
      // Find current pool and set as selected
      const currentPool = availablePools.find(pool => pool.name === user.licensePool);
      setSelectedPoolId(currentPool?.id || '');
    }
  }, [isOpen, user, availablePools]);

  const handleUpdatePool = () => {
    if (selectedPoolId) {
      const selectedPool = availablePools.find(pool => pool.id === selectedPoolId);
      if (selectedPool) {
        onUpdateUserLicensePool(user.id, selectedPool.name);
        onClose();
      }
    }
  };

  const getAvailableLicenseCount = (pool: LicensePool, licenseType: string | null) => {
    if (!licenseType) return 0;
    
    // Map license types to pool license keys
    const licenseKey = licenseType.toLowerCase().replace(/\s+/g, '-');
    return pool.availableLicenses[licenseKey] || 0;
  };

  const currentPool = availablePools.find(pool => pool.name === user.licensePool);
  const selectedPool = availablePools.find(pool => pool.id === selectedPoolId);

  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 bg-primary/75 flex items-center justify-center z-50">
      <div className="bg-[color:var(--color-card)] rounded-lg shadow-xl w-full max-w-[600px] mx-4 max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[color:var(--color-border-strong)]">
          <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-4xl)] text-[color:var(--color-foreground)] leading-[28.8px]">
            Change license pool
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-[color:var(--color-surface)] rounded transition-colors"
          >
            <X className="w-5 h-5 text-[color:var(--color-placeholder)]" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[calc(90vh-140px)] overflow-y-auto">
          {/* User Info */}
          <div className="bg-[color:var(--color-surface)] rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[color:var(--color-brand)] rounded-full flex items-center justify-center text-[color:var(--color-primary-foreground)] font-[family:var(--font-family-bold)] text-[length:var(--text-base)] leading-[20px]">
                {user.avatar}
              </div>
              <div>
                <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[19.2px]">
                  {user.name}
                </div>
                <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px]">
                  {user.email}
                </div>
                {user.licenseType && (
                  <div className="flex items-center gap-2 mt-1">
                    <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] leading-[16.8px]">
                      License type:
                    </span>
                    <div className="bg-[color:var(--color-brand-muted)] text-[color:var(--color-brand)] px-2 py-1 rounded text-[length:var(--text-xs)] font-[family:var(--font-family-bold)] leading-[14.4px]">
                      {user.licenseType}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Current License Pool */}
          <div className="space-y-2">
            <label className="block font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[19.2px]">
              Current license pool
            </label>
            <div className="flex items-center gap-3 p-3 bg-[color:var(--color-success-light)] border border-[color:var(--color-success)] rounded-lg">
              <Users className="w-5 h-5 text-[color:var(--color-success-dark)]" />
              <div>
                <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-success-dark)] leading-[18.2px]">
                  {user.licensePool}
                  {currentPool?.isDefault && (
                    <span className="ml-2 text-[length:var(--text-xs)] bg-[color:var(--color-success-light)] px-2 py-0.5 rounded">
                      Default
                    </span>
                  )}
                </div>
                {user.licenseType && currentPool && (
                  <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-success-dark)] leading-[16.8px]">
                    {getAvailableLicenseCount(currentPool, user.licenseType)} available {user.licenseType} licenses
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* New License Pool Selection */}
          <div className="space-y-3">
            <label className="block font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[19.2px]">
              Move to license pool
            </label>
            <div className="space-y-2">
              {availablePools.map((pool) => {
                const availableCount = getAvailableLicenseCount(pool, user.licenseType);
                const isCurrentPool = pool.name === user.licensePool;
                const hasAvailableLicenses = !user.licenseType || availableCount > 0;
                
                return (
                  <label
                    key={pool.id}
                    className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${
                      isCurrentPool
                        ? 'bg-[color:var(--color-success-light)] border-[color:var(--color-success)] cursor-not-allowed opacity-60'
                        : selectedPoolId === pool.id
                        ? 'bg-[color:var(--color-brand-muted)] border-[color:var(--color-brand)]'
                        : hasAvailableLicenses
                        ? 'border-[color:var(--color-border-strong)] hover:bg-[color:var(--color-surface)]'
                        : 'border-[color:var(--color-border-strong)] bg-[color:var(--color-surface)] cursor-not-allowed opacity-60'
                    }`}
                  >
                    <input
                      type="radio"
                      name="licensePool"
                      value={pool.id}
                      checked={selectedPoolId === pool.id}
                      onChange={(e) => setSelectedPoolId(e.target.value)}
                      disabled={isCurrentPool || !hasAvailableLicenses}
                      className="w-4 h-4 text-[color:var(--color-brand)] border-[color:var(--color-border-strong)] focus:ring-[color:var(--color-brand)] disabled:opacity-50"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[18.2px]">
                          {pool.name}
                        </div>
                        {pool.isDefault && (
                          <span className="bg-[color:var(--color-accent)] text-[color:var(--color-muted-foreground)] px-2 py-0.5 rounded text-[length:var(--text-xs)] font-[family:var(--font-family-bold)] leading-[14.4px]">
                            Default
                          </span>
                        )}
                        {isCurrentPool && (
                          <span className="bg-[color:var(--color-success-light)] text-[color:var(--color-success-dark)] px-2 py-0.5 rounded text-[length:var(--text-xs)] font-[family:var(--font-family-bold)] leading-[14.4px]">
                            Current
                          </span>
                        )}
                      </div>
                      {user.licenseType && (
                        <div className={`font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] leading-[16.8px] ${
                          hasAvailableLicenses ? 'text-[color:var(--color-muted-foreground)]' : 'text-[color:var(--color-destructive)]'
                        }`}>
                          {availableCount} available {user.licenseType} license{availableCount !== 1 ? 's' : ''}
                          {!hasAvailableLicenses && ' - Cannot move due to insufficient licenses'}
                        </div>
                      )}
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Warning for users without license type */}
          {!user.licenseType && (
            <div className="bg-[color:var(--color-warning-light)] border border-[color:var(--color-warning-border)] rounded-lg p-3">
              <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-warning-text-light)] leading-[18.2px] mb-1">
                No license assigned
              </div>
              <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-warning-text-light)] leading-[16.8px]">
                This user doesn't have a license assigned. Moving to a different pool won't affect their access.
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-[color:var(--color-border-strong)]">
          <button
            onClick={onClose}
            className="px-4 py-2 font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-brand)] leading-[19.2px] hover:bg-[color:var(--color-surface)] rounded transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleUpdatePool}
            disabled={!selectedPoolId || selectedPoolId === currentPool?.id || 
              (user.licenseType && selectedPool && getAvailableLicenseCount(selectedPool, user.licenseType) === 0)}
            className="px-6 py-2 bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] font-[family:var(--font-family-bold)] text-[length:var(--text-base)] leading-[19.2px] rounded hover:bg-[color:var(--color-brand-hover)] transition-colors disabled:bg-[color:var(--color-muted)] disabled:text-[color:var(--color-placeholder)] disabled:cursor-not-allowed"
          >
            Move to pool
          </button>
        </div>
      </div>
    </div>
  );
}