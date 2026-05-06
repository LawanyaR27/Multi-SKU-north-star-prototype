import { Users, ChevronDown, ChevronUp, Info, ArrowRight, AlertCircle } from "lucide-react";
import { useState } from "react";
import { AddOnInventory, getInventoryForLicense, BaseLicenseType, getAddOnStatus, getRemainingSeats, getUtilizationPercent, getStatusMessage, LICENSE_ADDON_MAP } from "../data/licenseAddOnsConfig";

interface LicenseCardWithAddOnsProps {
  type: string;
  used: number;
  total: number;
  available: number;
  renewalDate: string;
  utilizationPercentage: number;
  progressColor: string;
  onManageUsers: (type: 'Enterprise' | 'AI Readiness' | 'AI Growth') => void;
  addOnInventory: AddOnInventory[];
  onNavigateToBilling?: () => void;
}

export function LicenseCardWithAddOns({ 
  type, 
  used, 
  total, 
  available, 
  renewalDate, 
  utilizationPercentage, 
  progressColor,
  onManageUsers,
  addOnInventory,
  onNavigateToBilling
}: LicenseCardWithAddOnsProps) {
  const [showAddOns, setShowAddOns] = useState(true);
  const [hoveredAddon, setHoveredAddon] = useState<string | null>(null);
  
  // Get add-on inventory for this specific license type
  const addOnsData = getInventoryForLicense(addOnInventory, type as BaseLicenseType);
  
  // Check if any add-on has overage
  const hasOverageFlag = addOnsData.some(addon => addon.activated > addon.purchased);
  
  // Check if this license type supports add-ons
  const availableAddOnTypes = LICENSE_ADDON_MAP[type as BaseLicenseType] || [];
  const hasNoAddOns = availableAddOnTypes.length === 0;

  // Base licenses cannot exceed purchased — overusage only applies to add-ons
  // Cap utilization at 100% for base licenses
  const baseBarWidth = Math.min(utilizationPercentage, 100);
  
  // Get add-on background color based on status
  const getAddOnBgColor = (status: 'safe' | 'warning' | 'at-limit') => {
    switch (status) {
      case 'at-limit': return 'var(--destructive-light)';
      case 'warning': return 'var(--warning-light)';
      default: return 'var(--surface)';
    }
  };

  // Get add-on text color based on status  
  const getAddOnStatusColor = (status: 'safe' | 'warning' | 'at-limit') => {
    switch (status) {
      case 'at-limit': return 'var(--destructive)';
      case 'warning': return 'var(--warning-text)';
      default: return 'var(--foreground)';
    }
  };
  
  return (
    <div className="w-full">
      <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg p-6 space-y-6">
        {/* Header with license type and manage users button */}
        <div className="flex items-center justify-between">
          <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[23px]">{type}</h3>
          <button 
            onClick={() => onManageUsers(type as 'Enterprise' | 'AI Readiness' | 'AI Growth')}
            className="border border-[color:var(--color-brand)] text-[color:var(--color-brand)] px-2 py-[5.5px] rounded flex items-center gap-1 font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] leading-[16.8px] hover:bg-[color:var(--color-brand-light)] transition-colors text-left"
          >
            <Users className="w-4 h-4" />
            Manage users
          </button>
        </div>

        {/* License utilization */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px]">License utilization</span>
            <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] leading-[14.4px] text-[color:var(--color-foreground)]">
              {utilizationPercentage}%
            </span>
          </div>
          
          {/* Progress bar - brand color */}
          <div className="w-full bg-[color:var(--color-muted)] rounded-[100000px] h-1.5">
            <div 
              className="h-1.5 rounded-[100000px] transition-all duration-300 bg-[color:var(--color-brand)]"
              style={{ width: `${baseBarWidth}%` }}
            />
          </div>

          {/* Stats row - Total | Currently in use | Available */}
          <div className="flex justify-between items-center pt-2">
            <div>
              <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] text-[color:var(--color-foreground)] tracking-[0.2004px] leading-[14.4px]">{total.toLocaleString()}</div>
              <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] leading-[16.8px]">Total licenses</div>
            </div>
            
            <div className="text-center">
              <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] text-[color:var(--color-foreground)] tracking-[0.2004px] leading-[14.4px]">{used.toLocaleString()}</div>
              <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] leading-[16.8px]">Currently in use</div>
            </div>
            
            <div className="text-right">
              <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] text-[color:var(--color-foreground)] tracking-[0.2004px] leading-[14.4px]">{Math.max(0, available)}</div>
              <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] leading-[16.8px]">
                Available to assign
              </div>
            </div>
          </div>
        </div>

        {/* Add-on Seat Tracking Section */}
        {hasNoAddOns ? (
          /* No add-ons available state */
          <div className="border-t border-[color:var(--color-border)] pt-4">
            <div className="flex items-center justify-between">
              <span className="font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
                No add-ons available
              </span>
              <button className="text-[color:var(--color-brand)] font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] leading-[16.8px] underline hover:no-underline">
                Contact support
              </button>
            </div>
          </div>
        ) : (
          <div className="border-t border-[color:var(--color-border)] pt-4 space-y-3">
            <button
              onClick={() => setShowAddOns(!showAddOns)}
              className="flex items-center justify-between w-full text-left hover:bg-[color:var(--color-accent)] transition-colors rounded p-2 -m-2"
            >
              <div className="flex items-center gap-2">
                <span className="font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                  Add-on seat tracking
                </span>
                <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)]">
                  ({addOnsData.length})
                </span>
                <Info className="w-3.5 h-3.5 text-[color:var(--color-muted-foreground)]" />
              </div>
              {showAddOns ? (
                <ChevronUp className="w-4 h-4 text-[color:var(--color-muted-foreground)]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[color:var(--color-muted-foreground)]" />
              )}
            </button>

            {showAddOns && (
              <div className="space-y-3">
                {/* Overage warning banner */}
                {hasOverageFlag && (
                  <div className="flex items-center justify-between p-3 bg-[color:var(--color-warning-light)] border border-[color:var(--color-warning-border)] rounded-lg">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" style={{ color: 'var(--warning-text)' }} />
                      <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-foreground)] leading-[1.4]">
                        We are not charging for over usage seats yet, however we recommend you to consider buying more add on seats
                      </span>
                    </div>
                    <button className="flex items-center gap-1 shrink-0 ml-3 text-[color:var(--color-brand)] font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] leading-[16.8px] hover:underline whitespace-nowrap">
                      Contact support
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* Add-on cards in 2-column grid */}
                <div className="grid grid-cols-2 gap-3">
                  {addOnsData.map((addon) => {
                    const status = getAddOnStatus(addon.activated, addon.purchased);
                    const remaining = getRemainingSeats(addon.activated, addon.purchased);
                    const utilization = getUtilizationPercent(addon.activated, addon.purchased);
                    const barWidth = addon.activated > addon.purchased ? 100 : utilization;
                    const statusMessage = getStatusMessage(addon);
                    const addonKey = `${addon.type}-${addon.forLicense}`;
                    const bgColor = getAddOnBgColor(status);
                    const statusColor = getAddOnStatusColor(status);
                    
                    return (
                      <div 
                        key={addonKey} 
                        className="rounded-lg p-3 space-y-2"
                        style={{ backgroundColor: bgColor }}
                      >
                        {/* Add-on name and utilization % */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <span 
                              className="font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] leading-[1.2]"
                              style={{ color: statusColor }}
                            >
                              {addon.type}
                            </span>
                            {statusMessage && (
                              <div className="relative">
                                <button
                                  onMouseEnter={() => setHoveredAddon(addonKey)}
                                  onMouseLeave={() => setHoveredAddon(null)}
                                  className="p-0.5 rounded-full hover:bg-[color:var(--color-accent)] transition-colors"
                                >
                                  <Info className="w-3 h-3 text-[color:var(--color-muted-foreground)]" />
                                </button>
                                {hoveredAddon === addonKey && (
                                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-[color:var(--color-foreground)] text-[color:var(--color-background)] rounded-lg shadow-lg z-30 whitespace-nowrap max-w-[320px]">
                                    <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] whitespace-normal">
                                      {statusMessage}
                                    </p>
                                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 bg-[color:var(--color-foreground)] rotate-45 -mt-1"></div>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                          <span 
                            className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] leading-[1.2]"
                            style={{ color: statusColor }}
                          >
                            {utilization}%
                          </span>
                        </div>
                        
                        {/* Progress bar - primary (black) for add-ons */}
                        <div className="w-full bg-[color:var(--color-muted)] rounded-[100000px] h-1">
                          <div 
                            className="h-1 rounded-[100000px] transition-all duration-300 bg-[color:var(--color-primary)]"
                            style={{ width: `${barWidth}%` }}
                          />
                        </div>

                        {/* Seat tracking stats */}
                        <div className="flex items-center justify-between">
                          <div className="text-[length:var(--text-xs)]">
                            <span 
                              className="font-[family:var(--font-family-medium)]"
                              style={{ color: statusColor }}
                            >
                              {addon.activated}
                            </span>
                            <span className="font-[family:var(--font-family-regular)] text-[color:var(--color-muted-foreground)]"> / {addon.purchased} seats activated</span>
                          </div>
                          <div className="text-[length:var(--text-xs)]">
                            <span 
                              className="font-[family:var(--font-family-medium)]"
                              style={{ color: statusColor }}
                            >
                              {remaining < 0 ? `${Math.abs(remaining)} over` : `${remaining} remaining`}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}