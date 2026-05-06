import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { AddOnInventory, getAvailableAddOns } from '../data/licenseAddOnsConfig';

interface LicenseSummaryBarProps {
  licenseStats: Array<{
    type: string;
    total: number;
    assigned: number;
    available: number;
  }>;
  addOnInventory: AddOnInventory[];
}

export function LicenseSummaryBar({ licenseStats, addOnInventory }: LicenseSummaryBarProps) {
  const [expandedLicenses, setExpandedLicenses] = useState<string[]>([]);

  const toggleLicense = (licenseType: string) => {
    if (expandedLicenses.includes(licenseType)) {
      setExpandedLicenses(prev => prev.filter(t => t !== licenseType));
    } else {
      setExpandedLicenses(prev => [...prev, licenseType]);
    }
  };

  const getAddOnsForLicense = (licenseType: string) => {
    const availableAddOnTypes = getAvailableAddOns(licenseType as 'Enterprise' | 'AI Readiness' | 'AI Growth');
    return addOnInventory.filter(addon => availableAddOnTypes.includes(addon.type));
  };

  return (
    <div className="bg-[color:var(--color-secondary)] border border-[color:var(--color-border)] rounded-[var(--radius-md)] p-4">
      <div className="mb-4">
        <span className="font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
          Available licenses
        </span>
      </div>

      {/* Base License Grid */}
      <div className="grid grid-cols-4 gap-4">
        {licenseStats.map((license) => {
          const addOnsForLicense = getAddOnsForLicense(license.type);
          const hasAddOns = addOnsForLicense.length > 0;
          const isExpanded = expandedLicenses.includes(license.type);

          return (
            <div key={license.type} className="flex flex-col">
              {/* Base License Info */}
              <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border)] rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)]">
                    {license.type}
                  </span>
                  {hasAddOns && (
                    <button
                      onClick={() => toggleLicense(license.type)}
                      className="p-0.5 hover:bg-[color:var(--color-accent)] rounded transition-colors"
                      aria-label={`${isExpanded ? 'Hide' : 'Show'} add-ons for ${license.type}`}
                    >
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5 text-[color:var(--color-muted-foreground)]" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5 text-[color:var(--color-muted-foreground)]" />
                      )}
                    </button>
                  )}
                </div>
                <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-xl)] text-[color:var(--color-foreground)]">
                  {license.available}
                </span>
                {hasAddOns && (
                  <div className="mt-2 pt-2 border-t border-[color:var(--color-border)]">
                    <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)]">
                      {addOnsForLicense.length} add-on{addOnsForLicense.length !== 1 ? 's' : ''}
                    </span>
                  </div>
                )}
              </div>

              {/* Nested Add-ons */}
              {hasAddOns && isExpanded && (
                <div className="mt-2 space-y-2 pl-3 border-l-2 border-[color:var(--color-border)]">
                  {addOnsForLicense.map((addon) => (
                    <div 
                      key={addon.type}
                      className="bg-[color:var(--color-card)] border border-[color:var(--color-border)] rounded p-2"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-[family:var(--font-family-medium)] text-[length:var(--text-xs)] text-[color:var(--color-foreground)]">
                          {addon.type}
                        </span>
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className={`font-[family:var(--font-family-bold)] text-[length:var(--text-base)] ${
                          (addon.purchased - addon.activated) <= 0 
                            ? 'text-[color:var(--color-destructive)]' 
                            : (addon.purchased - addon.activated) <= 100 
                              ? 'text-[color:var(--color-warning)]' 
                              : 'text-[color:var(--color-success)]'
                        }`}>
                          {addon.purchased - addon.activated}
                        </span>
                        <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)]">
                          / {addon.purchased}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}