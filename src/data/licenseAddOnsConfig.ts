// Configuration for license add-ons and their relationship with base licenses
// Three base licenses: Enterprise, AI Growth, AI Readiness
// Add-ons are sold at seat level, tied to base licenses
// Admins only assign base licenses — add-ons are available to ALL base license holders
// Tracking monitors activated seats vs purchased seats

export type BaseLicenseType = 'Enterprise' | 'AI Readiness' | 'AI Growth';

export type AddOnType = 
  | 'AI Roleplay Enhanced'
  | 'AI Connectors'
  | 'Labs'
  | 'Grow with Google'
  | 'AI Roleplay Premium';

// Define which add-ons are available for each base license type
export const LICENSE_ADDON_MAP: Record<BaseLicenseType, AddOnType[]> = {
  'Enterprise': ['Labs', 'Grow with Google', 'AI Roleplay Enhanced'],
  'AI Readiness': ['AI Connectors'],
  'AI Growth': ['AI Roleplay Premium']
};

// Add-on descriptions
export const ADDON_DESCRIPTIONS: Record<AddOnType, string> = {
  'AI Roleplay Enhanced': 'Advanced AI-powered roleplay simulations for skills practice and coaching',
  'AI Connectors': 'Connect AI tools and workflows across your learning ecosystem',
  'Labs': 'Hands-on practice environments for real-world scenarios',
  'Grow with Google': 'Google career certificate programs and professional development content',
  'AI Roleplay Premium': 'Premium tier AI roleplay with custom scenarios and advanced analytics'
};

// Seat-level add-on tracking
// purchased: number of seats bought for this add-on
// activated: number of base license holders who have used/activated the add-on
// Add-ons are available to ALL users with the base license; activated tracks actual usage
export interface AddOnInventory {
  type: AddOnType;
  purchased: number;     // seats purchased
  activated: number;     // seats activated (users who have used it)
  forLicense: BaseLicenseType; // which base license this inventory is for
}

// Status thresholds for add-on seat tracking
export type AddOnStatus = 'safe' | 'warning' | 'at-limit';

export function getAddOnStatus(activated: number, purchased: number): AddOnStatus {
  if (purchased === 0) return 'safe';
  const utilization = activated / purchased;
  if (utilization >= 1) return 'at-limit';
  if (utilization >= 0.8) return 'warning';
  return 'safe';
}

// Get remaining seats (can be negative for overflow)
export function getRemainingSeats(activated: number, purchased: number): number {
  return purchased - activated;
}

// Get utilization percentage
export function getUtilizationPercent(activated: number, purchased: number): number {
  if (purchased === 0) return 0;
  return Math.round((activated / purchased) * 100);
}

// Status message for admin nudges
export function getStatusMessage(addon: AddOnInventory): string | null {
  const status = getAddOnStatus(addon.activated, addon.purchased);
  const remaining = getRemainingSeats(addon.activated, addon.purchased);
  if (status === 'warning') {
    return `You've used ${addon.activated} of ${addon.purchased} ${addon.type} seats. Consider purchasing more.`;
  }
  if (status === 'at-limit') {
    if (remaining < 0) {
      return `${Math.abs(remaining)} seat${Math.abs(remaining) > 1 ? 's' : ''} over the purchased limit. Overages billed on next invoice.`;
    }
    return `All ${addon.purchased} ${addon.type} seats are in use. Consider purchasing more.`;
  }
  return null;
}

// Initialize add-on inventory with seat-level data
// Purchased seats can be up to the number of base licenses for that type
export const INITIAL_ADDON_INVENTORY: AddOnInventory[] = [
  // Enterprise add-ons (1000 base licenses) — 3 add-ons, 500 purchased each
  { type: 'Labs',                purchased: 500, activated: 490, forLicense: 'Enterprise' },
  { type: 'Grow with Google',    purchased: 500, activated: 300, forLicense: 'Enterprise' },
  { type: 'AI Roleplay Enhanced', purchased: 500, activated: 395, forLicense: 'Enterprise' },
  // AI Readiness add-ons (1000 base licenses) — 1 add-on
  { type: 'AI Connectors',       purchased: 500, activated: 450, forLicense: 'AI Readiness' },
  // AI Growth add-ons (1000 base licenses) — 1 add-on
  { type: 'AI Roleplay Premium', purchased: 500, activated: 510, forLicense: 'AI Growth' },
];

// Helper function to get available add-ons for a license type
export function getAvailableAddOns(licenseType: BaseLicenseType | null): AddOnType[] {
  if (!licenseType) return [];
  return LICENSE_ADDON_MAP[licenseType as BaseLicenseType] || [];
}

// Helper function to check if an add-on is available for a license type
export function isAddOnAvailableForLicense(
  addOn: AddOnType, 
  licenseType: BaseLicenseType | null
): boolean {
  if (!licenseType) return false;
  return LICENSE_ADDON_MAP[licenseType as BaseLicenseType]?.includes(addOn) || false;
}

// Helper function to filter add-ons based on license type
export function filterAddOnsByLicense(
  addOns: AddOnType[],
  licenseType: BaseLicenseType | null
): AddOnType[] {
  if (!licenseType) return [];
  const availableAddOns = LICENSE_ADDON_MAP[licenseType as BaseLicenseType] || [];
  return addOns.filter(addOn => availableAddOns.includes(addOn));
}

// Helper function to get inventory for a specific license type's add-ons
export function getInventoryForLicense(
  inventory: AddOnInventory[],
  licenseType: BaseLicenseType
): AddOnInventory[] {
  return inventory.filter(item => item.forLicense === licenseType);
}

// Helper function to check if any add-on has overage (activated > purchased)
export function hasOverage(inventory: AddOnInventory[]): boolean {
  return inventory.some(item => item.activated > item.purchased);
}

// Helper function to calculate total overage charges
// Pro-rated at $5 per add-on seat per month overage
export function calculateOverageCharges(inventory: AddOnInventory[]): number {
  return inventory.reduce((total, item) => {
    if (item.activated > item.purchased) {
      const overage = item.activated - item.purchased;
      return total + (overage * 5); // $5/seat/month pro-rated
    }
    return total;
  }, 0);
}

// Helper function to get all overages
export interface OverageItem {
  addOnType: AddOnType;
  forLicense: BaseLicenseType;
  purchased: number;
  activated: number;
  overage: number;
  monthlyCharge: number;
}

export function getOverages(inventory: AddOnInventory[]): OverageItem[] {
  return inventory
    .filter(item => item.activated > item.purchased)
    .map(item => ({
      addOnType: item.type,
      forLicense: item.forLicense,
      purchased: item.purchased,
      activated: item.activated,
      overage: item.activated - item.purchased,
      monthlyCharge: (item.activated - item.purchased) * 5
    }));
}

// Compute total available add-on seats across all inventories
export function getTotalAddOnSeats(inventory: AddOnInventory[]): { totalPurchased: number; totalActivated: number; totalRemaining: number } {
  const totalPurchased = inventory.reduce((sum, a) => sum + a.purchased, 0);
  const totalActivated = inventory.reduce((sum, a) => sum + a.activated, 0);
  return {
    totalPurchased,
    totalActivated,
    totalRemaining: totalPurchased - totalActivated
  };
}