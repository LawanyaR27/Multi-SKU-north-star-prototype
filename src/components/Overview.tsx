import imgLearnerFeedbackPng from "figma:asset/c67456b1b0bd2fe075861896d0312b215141491a.png";
import imgProfessionalGrowthAchievement from "figma:asset/c1f65cce852ad7e31036ad73aeed0b46bc694703.png";
import imgContentWebp from "figma:asset/914ed8de241a45807ce5691674322c56ad7ff001.png";
import imgLeadingHighPerformanceTeamsWebp from "figma:asset/d811dfe7b5476cf99ac209786685162db27562d6.png";
import imgCoHortWebp from "figma:asset/caf728006d6d63c751f5c060913766f8bc9c62cb.png";
import { Lightbulb, Info, ChevronRight, ArrowRight, AlertTriangle, XCircle } from "lucide-react";
import svgPaths from "../imports/svg-kjd7pfva4e";
import { AddOnUsageCard, type AddOnScenario } from "./AddOnUsageCard";
import { ScenarioSwitcher } from "./ScenarioSwitcher";
import { useState } from "react";

interface AddOnBreakdownItem {
  name: string;
  activated: number;
  purchased: number;
  status: 'safe' | 'warning' | 'at-limit';
}

interface LicenseBreakdownItem {
  type: string;
  available: number;
  addOns?: AddOnBreakdownItem[];
}

interface OverviewProps {
  onNavigateToManageUsers?: () => void;
  totalLicenses?: number;
  availableLicenses?: number;
  usedLicenses?: number;
  onNavigateToManageLicenses?: () => void;
  licenseBreakdown?: LicenseBreakdownItem[];
  totalAddOnsAvailable?: number;
  totalAddOnsPurchased?: number;
}

export function Overview({ 
  onNavigateToManageUsers, 
  totalLicenses = 4000,
  availableLicenses = 860,
  usedLicenses = 3140,
  onNavigateToManageLicenses,
  licenseBreakdown = [],
  totalAddOnsAvailable = 0,
  totalAddOnsPurchased = 0
}: OverviewProps) {
  // Compute seat utilization and contextual status
  const utilizationPercent = totalLicenses > 0 ? Math.round((usedLicenses / totalLicenses) * 100) : 0;
  const remainingSeats = totalLicenses - usedLicenses;

  // Determine overall seat status
  const getSeatStatus = (): 'safe' | 'warning' | 'at-limit' => {
    if (totalLicenses === 0) return 'safe';
    const ratio = usedLicenses / totalLicenses;
    if (ratio >= 1) return 'at-limit';
    if (ratio >= 0.8) return 'warning';
    return 'safe';
  };
  const seatStatus = getSeatStatus();

  // Compute add-on status summary from licenseBreakdown
  const allAddOns = licenseBreakdown.flatMap(l => l.addOns || []);
  
  // Aggregate add-ons with same name across license types for summary display
  const aggregatedAddOns = Object.values(
    allAddOns.reduce<Record<string, AddOnBreakdownItem>>((acc, addon) => {
      if (acc[addon.name]) {
        acc[addon.name] = {
          ...acc[addon.name],
          activated: acc[addon.name].activated + addon.activated,
          purchased: acc[addon.name].purchased + addon.purchased,
          status: (() => {
            const totalActivated = acc[addon.name].activated + addon.activated;
            const totalPurchased = acc[addon.name].purchased + addon.purchased;
            if (totalPurchased === 0) return 'safe' as const;
            const ratio = totalActivated / totalPurchased;
            if (ratio >= 1) return 'at-limit' as const;
            if (ratio >= 0.8) return 'warning' as const;
            return 'safe' as const;
          })()
        };
      } else {
        acc[addon.name] = { ...addon };
      }
      return acc;
    }, {})
  );

  // Sort add-ons: at-limit first, then by utilization ratio descending
  const sortedAddOns = [...aggregatedAddOns].sort((a, b) => {
    const statusOrder = { 'at-limit': 0, 'warning': 1, 'safe': 2 };
    const statusDiff = statusOrder[a.status] - statusOrder[b.status];
    if (statusDiff !== 0) return statusDiff;
    const ratioA = a.purchased > 0 ? a.activated / a.purchased : 0;
    const ratioB = b.purchased > 0 ? b.activated / b.purchased : 0;
    return ratioB - ratioA;
  });

  // Show only top 3 add-ons, rest as "+ N more"
  const MAX_VISIBLE_ADDONS = 3;
  const visibleAddOns = sortedAddOns.slice(0, MAX_VISIBLE_ADDONS);
  const hiddenAddOnCount = sortedAddOns.length - MAX_VISIBLE_ADDONS;

  const addOnsAtLimit = aggregatedAddOns.filter(a => a.status === 'at-limit');
  const addOnsWarning = aggregatedAddOns.filter(a => a.status === 'warning');
  const totalAddOns = aggregatedAddOns.length;

  // Get the worst add-on status for display
  const getAddOnSignal = (): { type: 'safe' | 'warning' | 'at-limit'; message: string } | null => {
    if (totalAddOns === 0) return null;
    if (addOnsAtLimit.length > 0) {
      return {
        type: 'at-limit',
        message: `${addOnsAtLimit.length} add-on${addOnsAtLimit.length > 1 ? 's' : ''} at limit`
      };
    }
    if (addOnsWarning.length > 0) {
      const topWarning = addOnsWarning[0];
      const pct = topWarning.purchased > 0 ? Math.round((topWarning.activated / topWarning.purchased) * 100) : 0;
      if (addOnsWarning.length === 1) {
        return {
          type: 'warning',
          message: `1 add-on nearing limit \u2014 ${topWarning.name} (${pct}%)`
        };
      }
      return {
        type: 'warning',
        message: `${addOnsWarning.length} add-ons nearing limit`
      };
    }
    return {
      type: 'safe',
      message: 'All add-ons within limit'
    };
  };
  const addOnSignal = getAddOnSignal();

  // Progress bar color based on status
  const getProgressBarColor = () => {
    switch (seatStatus) {
      case 'at-limit': return 'var(--destructive)';
      case 'warning': return 'var(--warning)';
      default: return 'var(--success-dark)';
    }
  };

  // Progress bar text color based on status
  const getProgressTextColor = () => {
    switch (seatStatus) {
      case 'at-limit': return 'var(--destructive)';
      case 'warning': return 'var(--warning-foreground)';
      default: return 'var(--success-dark)';
    }
  };

  // Add-on chip styles
  const getAddOnChipStyles = (type: 'safe' | 'warning' | 'at-limit') => {
    switch (type) {
      case 'at-limit':
        return {
          bg: 'var(--destructive-light)',
          border: 'var(--destructive)',
          text: 'var(--destructive)',
          dotColor: 'var(--destructive)'
        };
      case 'warning':
        return {
          bg: 'var(--warning-light)',
          border: 'var(--warning-border)',
          text: 'var(--warning-foreground)',
          dotColor: 'var(--warning)'
        };
      default:
        return {
          bg: 'var(--success-light)',
          border: 'var(--success)',
          text: 'var(--success-dark)',
          dotColor: 'var(--success)'
        };
    }
  };

  // State for AddOnUsageCard scenario - default to just_started per Figma design
  const [addOnScenario, setAddOnScenario] = useState<AddOnScenario>('just_started');

  return (
    <div className="flex-1 overflow-y-auto bg-[color:var(--color-background)]">
      <div className="max-w-[1488px] mx-auto px-[48px] py-[32px]">
        {/* Welcome Header */}
        <div className="mb-[32px]">
          <h1 className="font-[family:var(--font-family-bold)] text-[length:var(--text-2xl)] text-[color:var(--color-foreground)] leading-[38.4px]">
            Welcome to your overview, Lawanya!
          </h1>
        </div>

        {/* Main Content Grid - First Row */}
        <div className="flex gap-[24px] mb-[24px]">
          {/* Manage Users Successfully Card */}
          <div className="flex-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-[16px] overflow-hidden">
            <div className="p-[24px]">
              <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)] leading-[21.6px] mb-[8px]">
                Manage users successfully
              </h2>
              <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[22.4px] mb-[24px]">
                Set your account up for success by inviting users and managing<br />
                licenses and groups to help increase adoption.
              </p>

              {/* Progress Bar */}
              <div className="mb-[24px]">
                <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[22.4px] mb-[4px]">
                  6% of available licenses used
                </p>
                <div className="bg-[color:var(--color-border-strong)] h-[8px] rounded-full overflow-hidden">
                  <div className="bg-[color:var(--color-brand)] h-full w-[6%]" />
                </div>
              </div>

              {/* Two Column Info Cards */}
              <div className="flex gap-[8px] mb-[24px]">
                {/* Pending Invitations */}
                <div className="flex-1 bg-[color:var(--color-surface)] p-[16px] rounded">
                  <div className="flex items-start gap-[4px] mb-[8px]">
                    <Lightbulb className="w-[20px] h-[20px] text-[color:var(--color-foreground)] shrink-0" />
                    <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[22.4px]">
                      2,254 pending<br />invitations
                    </p>
                  </div>
                  <button className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-brand)] leading-[22.4px] underline hover:no-underline">
                    Review pending invites
                  </button>
                </div>

                {/* Remaining Licenses */}
                <div className="flex-1 bg-[color:var(--color-surface)] p-[16px] rounded">
                  <div className="flex items-start gap-[4px] mb-[8px]">
                    <Lightbulb className="w-[20px] h-[20px] text-[color:var(--color-foreground)] shrink-0" />
                    <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[22.4px]">
                      999+ remaining<br />licenses
                    </p>
                  </div>
                  <button className="border border-[color:var(--color-foreground)] px-[13px] py-[8px] rounded flex items-center gap-[4px] hover:bg-[color:var(--color-surface)] transition-colors">
                    <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[16.8px]">
                      Invite new users
                    </span>
                    <ChevronRight className="w-[16px] h-[16px] text-[color:var(--color-foreground)]" />
                  </button>
                </div>
              </div>

              {/* View Manage Users Link */}
              <div className="text-right">
                <button 
                  onClick={onNavigateToManageUsers}
                  className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-brand)] leading-[22.4px] underline hover:no-underline"
                >
                  View manage users
                </button>
              </div>
            </div>
          </div>

          {/* License Summary Card - Redesigned */}
          <div className="w-[280px] bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-[16px] p-[24px] flex flex-col justify-between">
            <div className="flex flex-col gap-[8px]">
              {/* Header Label */}
              <div className="flex flex-col gap-[2px]">
                <p className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[1.2]" style={{ color: 'var(--foreground)' }}>
                  License Summary
                </p>
                <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] leading-[1.4]">
                  Base license allocation
                </p>
              </div>

              {/* Seat Count Section */}
              <div className="flex flex-col gap-[4px]">
                <div className="flex items-end gap-[4px]">
                  <span
                    className="font-[family:var(--font-family-medium)] text-[length:var(--text-2xl)] leading-[1.1]"
                    style={{ color: 'var(--foreground)' }}
                  >
                    {usedLicenses.toLocaleString()}
                  </span>
                  <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[1.6] pb-[2px]">
                    / {totalLicenses.toLocaleString()} seats
                  </span>
                </div>
                <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-2xs)] text-[color:var(--color-muted-foreground)] leading-[1.1]">
                  Available : {remainingSeats >= 0 ? remainingSeats.toLocaleString() : 0}
                </p>
              </div>

              {/* Progress Bar with Utilization % */}
              <div className="flex items-center gap-[10px]">
                <div className="flex-1 relative h-[6px]">
                  {/* Base track */}
                  <div className="absolute inset-0 rounded-full" style={{ backgroundColor: getProgressBarColor(), opacity: 0.2 }} />
                  {/* Fill */}
                  <div
                    className="absolute inset-y-0 left-0 rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.min(100, utilizationPercent)}%`,
                      backgroundColor: getProgressBarColor()
                    }}
                  />
                </div>
                <span
                  className="font-[family:var(--font-family-regular)] text-[length:var(--text-2xs)] leading-[1.1] shrink-0"
                  style={{ color: getProgressTextColor() }}
                >
                  {utilizationPercent}% utilized
                </span>
              </div>

              {/* Separator - Base licenses usage */}
              <div className="flex items-center gap-[8px] py-[4px]">
                <div className="flex-1 h-0 border-t border-[color:var(--color-border-strong)]" />
                <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] leading-[1.4] shrink-0">
                  Base licenses
                </span>
                <div className="flex-1 h-0 border-t border-[color:var(--color-border-strong)]" />
              </div>

              {/* License Type Rows */}
              <div className="flex flex-col gap-[4px]">
                {licenseBreakdown.map((license) => (
                  <div
                    key={license.type}
                    className="flex items-center justify-between"
                  >
                    <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] leading-[1.4]" style={{ color: 'var(--foreground)' }}>
                      {license.type}
                    </span>
                    <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[1.2] tracking-[0.2px]" style={{ color: 'var(--foreground)' }}>
                      {license.available.toLocaleString()} seats left
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA - Manage licenses */}
            <button
              onClick={onNavigateToManageLicenses}
              className="w-full flex items-center justify-center gap-[4px] px-[12px] py-[11.5px] rounded-[4px] mt-[34px] cursor-pointer transition-colors"
              style={{
                border: '1px solid var(--brand)',
                backgroundColor: 'transparent'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--brand-light)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
            >
              <span
                className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[1.2]"
                style={{ color: 'var(--brand)' }}
              >
                Manage licenses
              </span>
              <svg className="w-[16px] h-[16px]" viewBox="0 0 16 16" fill="none">
                <path
                  d={svgPaths.p279fc400}
                  fill="var(--brand)"
                  transform="translate(3.12 3.2)"
                />
              </svg>
            </button>
          </div>

          {/* Add on usage Card - New Module */}
          <AddOnUsageCard scenario={addOnScenario} onViewUsage={onNavigateToManageLicenses} />
        </div>

        {/* Second Row */}
        <div className="flex gap-[24px] mb-[24px]">
          {/* Review Learners Feedback */}
          <div className="flex-1 bg-[color:var(--color-surface)] border border-[color:var(--color-border-strong)] rounded-[16px] overflow-hidden">
            <div className="p-[24px] pb-0">
              <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)] leading-[21.6px]">
                Review your learners&apos; feedback
              </h2>
            </div>
            <div className="flex items-center p-[24px] gap-[32px]">
              <div className="w-[200px] h-[204px] flex items-center justify-center shrink-0">
                <img src={imgLearnerFeedbackPng} alt="Learner feedback illustration" className="max-w-full max-h-full" />
              </div>
              <div className="flex-1">
                <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[22.4px] mb-[8px]">
                  Understand how helpful Udemy<br />
                  Business is to your learners with<br />
                  regular survey check-ins.
                </p>
                <div className="inline-block bg-[color:var(--color-success-light)] px-[8px] py-[8px] rounded mb-[24px]">
                  <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[22.4px]">
                    Active
                  </span>
                </div>
                <div>
                  <button className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-brand)] leading-[22.4px] underline hover:no-underline">
                    View check-in results
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Learning Target Progress */}
        <div className="mb-[24px]">
          <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-[16px] p-[24px]">
            <div className="mb-[24px]">
              <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)] leading-[21.6px] mb-[8px]">
                Learning target progress
              </h2>
              <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">
                You have set a learning target of 12-hours to be completed by Dec 31st, 2024.
              </p>
            </div>

            {/* Progress Stats */}
            <div className="flex items-center gap-[24px]">
              {/* Illustration */}
              <div className="w-[120px] h-[120px] overflow-hidden shrink-0">
                <img 
                  src={imgProfessionalGrowthAchievement} 
                  alt="Professional growth" 
                  className="w-full h-full object-cover"
                  style={{ objectPosition: '0 0' }}
                />
              </div>

              {/* Stats */}
              <div className="flex gap-[24px] flex-1">
                {/* Less than 50% */}
                <div className="flex-1">
                  <div className="flex items-center gap-[4px] mb-[4px]">
                    <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-4xl)] text-[color:var(--color-foreground)] leading-[28.8px]">
                      63%
                    </span>
                    <Info className="w-[16px] h-[16px] text-[color:var(--color-placeholder)]" />
                  </div>
                  <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] leading-[16.8px] mb-[16px]">
                    of users have recorded less than 6 hours of learning activity against their target
                  </p>
                  <div className="bg-[color:var(--color-accent)] px-[8px] py-[4px] rounded inline-block">
                    <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] text-[color:var(--color-foreground)] leading-[14.4px]">
                      Less than 50% progress
                    </span>
                  </div>
                </div>

                <div className="w-[1px] bg-[color:var(--color-accent)] self-stretch" />

                {/* More than 50% */}
                <div className="flex-1">
                  <div className="flex items-center gap-[4px] mb-[4px]">
                    <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-4xl)] text-[color:var(--color-foreground)] leading-[28.8px]">
                      12%
                    </span>
                    <Info className="w-[16px] h-[16px] text-[color:var(--color-placeholder)]" />
                  </div>
                  <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] leading-[16.8px] mb-[16px]">
                    of users have recorded more than 6 hours of learning activity against their target
                  </p>
                  <div className="bg-[color:var(--color-accent)] px-[8px] py-[4px] rounded inline-block">
                    <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] text-[color:var(--color-foreground)] leading-[14.4px]">
                      More than 50% completion
                    </span>
                  </div>
                </div>

                <div className="w-[1px] bg-[color:var(--color-accent)] self-stretch" />

                {/* 100% completion */}
                <div className="flex-1">
                  <div className="flex items-center gap-[4px] mb-[4px]">
                    <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-4xl)] text-[color:var(--color-foreground)] leading-[28.8px]">
                      25%
                    </span>
                    <Info className="w-[16px] h-[16px] text-[color:var(--color-placeholder)]" />
                  </div>
                  <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] leading-[16.8px] mb-[16px]">
                    of users have recorded 12 hours or more of learning activity
                  </p>
                  <div className="bg-[color:var(--color-success-light)] px-[8px] py-[4px] rounded inline-block">
                    <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] text-[color:var(--color-foreground)] leading-[14.4px]">
                      100% completion
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* View All Activity Link */}
            <div className="text-right mt-[24px]">
              <button className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-brand)] leading-[22.4px] underline hover:no-underline">
                View all activity
              </button>
            </div>
          </div>
        </div>

        {/* Learner Insights */}
        <div className="mb-[24px]">
          <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-[16px] p-[24px]">
            <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)] leading-[21.6px] mb-[24px]">
              Learner insights
            </h2>

            <div className="grid grid-cols-3 gap-[24px]">
              {/* User Adoption Funnel */}
              <div className="flex flex-col">
                <div className="h-[172px] bg-[color:var(--color-surface)] rounded-[8px] mb-[16px] overflow-hidden">
                  <img src={imgContentWebp} alt="User adoption" className="w-full h-full object-cover" />
                </div>
                <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[22.4px] mb-[8px]">
                  User adoption funnel
                </h3>
                <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px] mb-[16px] flex-1">
                  Visualize the breakdown of user behavior patterns to identify areas for improvement.
                </p>
                <button className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-brand)] leading-[19.6px] underline hover:no-underline text-left">
                  User adoption funnel
                </button>
              </div>

              {/* Course Insights */}
              <div className="flex flex-col">
                <div className="h-[172px] bg-[color:var(--color-surface)] rounded-[8px] mb-[16px] overflow-hidden">
                  <img src={imgLeadingHighPerformanceTeamsWebp} alt="Course insights" className="w-full h-full object-cover" />
                </div>
                <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[22.4px] mb-[8px]">
                  Course insights
                </h3>
                <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px] mb-[16px] flex-1">
                  View the most popular courses and learning paths among your team.
                </p>
                <button className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-brand)] leading-[19.6px] underline hover:no-underline text-left">
                  Course insights
                </button>
              </div>

              {/* Engagement Best Practices */}
              <div className="flex flex-col">
                <div className="h-[172px] bg-[color:var(--color-surface)] rounded-[8px] mb-[16px] overflow-hidden">
                  <img src={imgCoHortWebp} alt="Engagement best practices" className="w-full h-full object-cover" />
                </div>
                <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[22.4px] mb-[8px]">
                  Engagement best practices
                </h3>
                <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px] mb-[16px] flex-1">
                  Learn strategies to increase learner engagement and course completion rates.
                </p>
                <button className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-brand)] leading-[19.6px] underline hover:no-underline text-left">
                  Engagement best practices
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Drive Skills Further */}
        <div>
          <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-[16px] p-[24px]">
            <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)] leading-[21.6px] mb-[8px]">
              Drive skills further
            </h2>
            <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px] mb-[24px]">
              Review popular skills among your users and explore related content to assign.
            </p>

            {/* Skills Grid */}
            <div className="grid grid-cols-4 gap-[16px] mb-[24px]">
              {['Python', 'Leadership', 'Communication', 'Data Analysis'].map((skill) => (
                <div key={skill} className="bg-[color:var(--color-surface)] p-[16px] rounded-[8px]">
                  <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[22.4px]">
                    {skill}
                  </div>
                </div>
              ))}
            </div>

            {/* View All and User Activity Links */}
            <div className="flex items-center justify-between">
              <button className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-brand)] leading-[19.6px] underline hover:no-underline">
                View user activity
              </button>
              <button className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-brand)] leading-[19.6px] underline hover:no-underline">
                View all popular skills
              </button>
            </div>
          </div>
        </div>
      </div>


    </div>
  );
}