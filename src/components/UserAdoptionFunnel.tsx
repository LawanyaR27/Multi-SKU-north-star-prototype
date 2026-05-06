import svgPaths from "../imports/svg-kbcb89j197";
import imgJingling from "figma:asset/5f16a6d6f695dd7be1cdbae2a1e9265454a541e7.png";
import imgArrowRight7F5Fae22E939600B89338293E47Efe68Png from "figma:asset/5a4e390c48659b2d4b2f425a67d676a4551514de.png";
import { ArrowDown, ExternalLink, Target, Info, HelpCircle } from "lucide-react";
import { FilterOverlay } from "./FilterOverlay";
import { useState } from "react";

export function UserAdoptionFunnel() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [currentLicenseType, setCurrentLicenseType] = useState<'all' | 'enterprise' | 'ai-readiness' | 'ai-growth'>('all');
  const [currentUserType, setCurrentUserType] = useState<'users' | 'groups'>('users');
  const [selectedGroups, setSelectedGroups] = useState<string[]>([]);
  const [excludeDeactivated, setExcludeDeactivated] = useState(true);

  const handleFiltersChange = (filters: {
    userType: 'users' | 'groups';
    licenseType: 'all' | 'enterprise' | 'ai-readiness' | 'ai-growth';
    selectedSections: string[];
    selectedGroups: string[];
  }) => {
    setCurrentLicenseType(filters.licenseType);
    setCurrentUserType(filters.userType);
    setSelectedGroups(filters.selectedGroups);
  };

  const getFilterButtonText = () => {
    if (currentUserType === 'groups' && selectedGroups.length > 0) {
      return `${selectedGroups.length} Group${selectedGroups.length !== 1 ? 's' : ''}`;
    }
    return 'All users';
  };

  const isFilterActive = () => {
    return currentUserType === 'groups' && selectedGroups.length > 0;
  };

  const getLicenseTitle = () => {
    switch (currentLicenseType) {
      case 'enterprise':
        return 'Enterprise licenses allocated';
      case 'ai-readiness':
        return 'AI Readiness licenses allocated';
      case 'ai-growth':
        return 'AI growth licenses allocated';
      default:
        return 'Licenses allocated';
    }
  };

  const getLicenseRemainingTitle = () => {
    switch (currentLicenseType) {
      case 'enterprise':
        return 'Enterprise licenses remaining';
      case 'ai-readiness':
        return 'AI Readiness licenses remaining';
      case 'ai-growth':
        return 'AI growth licenses remaining';
      default:
        return 'Licenses remaining';
    }
  };

  const getLicenseFilterDisplayName = () => {
    switch (currentLicenseType) {
      case 'enterprise':
        return 'Enterprise license';
      case 'ai-readiness':
        return 'AI Readiness license';
      case 'ai-growth':
        return 'AI Growth license';
      default:
        return null; // Don't show pill for "All licenses"
    }
  };

  const getUserTypeDisplayName = () => {
    if (currentUserType === 'groups' && selectedGroups.length > 0) {
      return `${selectedGroups.length} Group${selectedGroups.length !== 1 ? 's' : ''}`;
    }
    return null; // Don't show pill for "All users"
  };

  const clearLicenseFilter = () => {
    setCurrentLicenseType('all');
  };

  const clearUserTypeFilter = () => {
    setCurrentUserType('users');
    setSelectedGroups([]);
  };
  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="font-[family-name:var(--font-family-bold)] text-[length:var(--text-2xl)] text-[color:var(--color-foreground)] leading-[38.4px]">
            User adoption funnel
          </h1>
          <p className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[25.2px]">
            Understand how your employees are adopting learning. Adoption is when an employee enrolls in a course and
            watches their first video.{" "}
            <a href="#" className="text-[color:var(--color-brand)] underline hover:no-underline">Learn more</a>
          </p>
        </div>
        
        <button className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-4 py-2 rounded font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] hover:bg-[color:var(--color-brand-hover)] transition-colors flex items-center gap-2">
          Export
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 16 16">
            <g id="icon-expand">
              <path d={svgPaths.p310a8870} fill="currentColor" id="Vector" />
            </g>
          </svg>
        </button>
      </div>

      {/* Filter Options */}
      <div className="flex items-center gap-4">
        <div 
          onClick={() => setIsFilterOpen(true)}
          className={`flex items-center gap-2 px-3 py-2 border rounded-lg cursor-pointer font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] transition-colors ${
            isFilterActive()
              ? 'bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] border-[color:var(--color-brand)] hover:bg-[color:var(--color-brand-hover)]'
              : 'bg-[color:var(--color-background)] text-[color:var(--color-brand)] border-[color:var(--color-brand)] hover:bg-[color:var(--color-brand-light)]'
          }`}
        >
          {getFilterButtonText()}
        </div>
        
        {/* Dynamic Filter Pills */}
        {getUserTypeDisplayName() && (
          <div className="flex items-center gap-2 px-3 py-2 border border-[color:var(--color-brand)] rounded-lg bg-[color:var(--color-brand-light)] text-[color:var(--color-brand)] font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)]">
            {getUserTypeDisplayName()}
            <button 
              onClick={clearUserTypeFilter}
              className="ml-1 hover:bg-[color:var(--color-brand-light)] rounded-full w-4 h-4 flex items-center justify-center"
            >
              ×
            </button>
          </div>
        )}
        
        {getLicenseFilterDisplayName() && (
          <div className="flex items-center gap-2 px-3 py-2 border border-[color:var(--color-brand)] rounded-lg bg-[color:var(--color-brand-light)] text-[color:var(--color-brand)] font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)]">
            {getLicenseFilterDisplayName()}
            <button 
              onClick={clearLicenseFilter}
              className="ml-1 hover:bg-[color:var(--color-brand-light)] rounded-full w-4 h-4 flex items-center justify-center"
            >
              ×
            </button>
          </div>
        )}
        
        <div className="flex items-center gap-2">
          <div 
            className={`rounded-sm w-4 h-4 flex items-center justify-center cursor-pointer transition-colors ${
              excludeDeactivated 
                ? 'bg-[color:var(--color-brand)]' 
                : 'border border-[color:var(--color-brand)] bg-[color:var(--color-background)] hover:bg-[color:var(--color-brand-light)]'
            }`}
            onClick={() => setExcludeDeactivated(!excludeDeactivated)}
          >
            {excludeDeactivated && (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 16 16">
                <g id="icon-tick">
                  <path d={svgPaths.p2e6f5a00} fill="white" id="Vector" />
                </g>
              </svg>
            )}
          </div>
          <label 
            className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] cursor-pointer"
            onClick={() => setExcludeDeactivated(!excludeDeactivated)}
          >
            Exclude deactivated
          </label>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-6">
        {/* Licenses Allocated */}
        <div className="bg-[color:var(--color-surface)] px-3 py-2 rounded">
          <div className="flex items-center gap-1 mb-1">
            <span className="font-[family-name:var(--font-family-bold)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] uppercase tracking-wide">
              {getLicenseTitle()}
            </span>
            <Info className="w-3 h-3 text-[color:var(--color-muted-foreground)]" />
          </div>
          <div className="font-[family-name:var(--font-family-bold)] text-[length:var(--text-xl)] text-[color:var(--color-muted-foreground)] mb-0.5">
            3,140
          </div>
          <div className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] mb-2">
            of 4,000
          </div>
          <button className="text-[color:var(--color-brand)] font-[family-name:var(--font-family-regular)] text-[length:var(--text-xs)] underline hover:no-underline">
            Buy more licenses
          </button>
        </div>

        {/* Pending Invitations */}
        <div className="bg-[color:var(--color-surface)] px-3 py-2 rounded">
          <div className="flex items-center gap-1 mb-1">
            <span className="font-[family-name:var(--font-family-bold)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] uppercase tracking-wide">
              Pending invitations
            </span>
            <Info className="w-3 h-3 text-[color:var(--color-muted-foreground)]" />
          </div>
          <div className="font-[family-name:var(--font-family-bold)] text-[length:var(--text-xl)] text-[color:var(--color-muted-foreground)] mb-2">
            860
          </div>
          <button className="text-[color:var(--color-brand)] font-[family-name:var(--font-family-regular)] text-[length:var(--text-xs)] underline hover:no-underline">
            Email these users
          </button>
        </div>

        {/* Organization Adoption */}
        <div className="bg-[color:var(--color-surface)] px-3 py-2 rounded">
          <div className="flex items-center gap-1 mb-1">
            <span className="font-[family-name:var(--font-family-bold)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] uppercase tracking-wide">
              Organization adoption
            </span>
            <Info className="w-3 h-3 text-[color:var(--color-muted-foreground)]" />
          </div>
          <div className="font-[family-name:var(--font-family-bold)] text-[length:var(--text-xl)] text-[color:var(--color-muted-foreground)] mb-2">
            79%
          </div>
          <button className="text-[color:var(--color-brand)] font-[family-name:var(--font-family-regular)] text-[length:var(--text-xs)] underline hover:no-underline">
            Learn more
          </button>
        </div>
      </div>

      {/* Main Chart Section */}
      <div className="bg-[color:var(--color-card)] rounded-lg border border-[color:var(--color-border-strong)] p-6">
        {/* Stage Labels */}
        <div className="grid grid-cols-3 gap-8 mb-8">
          {/* Joined */}
          <div>
            <div className="flex items-center gap-1 mb-2">
              <span className="font-[family-name:var(--font-family-bold)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] uppercase tracking-wide">
                Joined
              </span>
              <Info className="w-4 h-4 text-[color:var(--color-muted-foreground)]" />
            </div>
            <div className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-4xl)] text-[color:var(--color-muted-foreground)] mb-2" style={{ fontWeight: 'var(--font-weight-medium)' }}>
              3,140
            </div>
            <div className="flex items-center gap-1">
              <span className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
                79% of licenses allocated
              </span>
              <Info className="w-4 h-4 text-[color:var(--color-muted-foreground)]" />
            </div>
          </div>

          {/* Enrolled */}
          <div>
            <div className="flex items-center gap-1 mb-2">
              <span className="font-[family-name:var(--font-family-bold)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] uppercase tracking-wide">
                Enrolled
              </span>
              <Info className="w-4 h-4 text-[color:var(--color-muted-foreground)]" />
            </div>
            <div className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-4xl)] text-[color:var(--color-muted-foreground)] mb-2" style={{ fontWeight: 'var(--font-weight-medium)' }}>
              2,198
            </div>
            <div className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
              70% of joined
            </div>
          </div>

          {/* Watched */}
          <div>
            <div className="flex items-center gap-1 mb-2">
              <span className="font-[family-name:var(--font-family-bold)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] uppercase tracking-wide">
                Watched
              </span>
              <Info className="w-4 h-4 text-[color:var(--color-muted-foreground)]" />
            </div>
            <div className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-4xl)] text-[color:var(--color-muted-foreground)] mb-2" style={{ fontWeight: 'var(--font-weight-medium)' }}>
              1,758
            </div>
            <div className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
              80% of enrolled
            </div>
          </div>
        </div>

        {/* Chart Visualization */}
        <div className="relative h-48 mb-8">
          {/* Background arrows - positioned between sections */}
          <div className="absolute bg-[color:var(--color-surface)] h-8 w-8 left-[33%] top-[50%] transform -translate-x-1/2 -translate-y-1/2 rounded flex items-center justify-center z-10">
            <div 
              className="w-6 h-6 bg-no-repeat bg-center bg-contain"
              style={{ backgroundImage: `url('${imgArrowRight7F5Fae22E939600B89338293E47Efe68Png}')` }}
            />
          </div>
          <div className="absolute bg-[color:var(--color-surface)] h-8 w-8 left-[66%] top-[50%] transform -translate-x-1/2 -translate-y-1/2 rounded flex items-center justify-center z-10">
            <div 
              className="w-6 h-6 bg-no-repeat bg-center bg-contain"
              style={{ backgroundImage: `url('${imgArrowRight7F5Fae22E939600B89338293E47Efe68Png}')` }}
            />
          </div>

          {/* Main chart lines */}
          <div className="absolute inset-0">
            <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1054 192">
              <path
                d={svgPaths.p2c1b2600}
                id="Vector 8"
                stroke="url(#paint0_linear_83_353)"
                strokeLinecap="round"
                strokeWidth="4"
              />
              <defs>
                <linearGradient
                  gradientUnits="userSpaceOnUse"
                  id="paint0_linear_83_353"
                  x1="2"
                  x2="1042.5"
                  y1="2"
                  y2="87.5"
                >
                  <stop stopColor="var(--brand)" />
                  <stop offset="1" stopColor="var(--success-dark)" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Bottom chart line (inverted) */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-full scale-y-[-100%]">
              <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1054 192">
                <path
                  d={svgPaths.p3c1c3580}
                  id="Vector 9"
                  stroke="url(#paint0_linear_83_345)"
                  strokeLinecap="round"
                  strokeWidth="4"
                />
                <defs>
                  <linearGradient
                    gradientUnits="userSpaceOnUse"
                    id="paint0_linear_83_345"
                    x1="2"
                    x2="1042.5"
                    y1="2"
                    y2="87.5"
                  >
                    <stop stopColor="var(--brand)" />
                    <stop offset="1" stopColor="var(--success-dark)" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>

          {/* Vertical connecting lines - aligned with section divisions */}
          <div className="absolute h-full left-[33%] top-0 w-0 border-l border-dashed border-[color:var(--color-border-strong)]"></div>
          <div className="absolute h-full left-[66%] top-0 w-0 border-l border-dashed border-[color:var(--color-border-strong)]"></div>
        </div>

        {/* Bottom Labels and Actions */}
        <div className="grid grid-cols-3 gap-8">
          {/* Licenses Remaining */}
          <div>
            <div className="flex items-center gap-1 mb-2">
              <span className="font-[family-name:var(--font-family-bold)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] uppercase tracking-wide">
                {getLicenseRemainingTitle()}
              </span>
              <Info className="w-4 h-4 text-[color:var(--color-muted-foreground)]" />
            </div>
            <div className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-4xl)] text-[color:var(--color-muted-foreground)] mb-2" style={{ fontWeight: 'var(--font-weight-medium)' }}>
              860
            </div>
            <div className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] mb-4">
              21% of licenses available
            </div>
            <div className="space-y-1">
              <button className="text-[color:var(--color-brand)] font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] underline hover:no-underline block">
                Buy more licenses
              </button>
              <button className="text-[color:var(--color-brand)] font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] underline hover:no-underline block">
                Invite users
              </button>
            </div>
          </div>

          {/* Not Enrolled */}
          <div>
            <div className="flex items-center gap-1 mb-2">
              <div className="flex items-center justify-center w-4 h-4 rotate-45">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16">
                  <g id="icon-arrow-right">
                    <path d={svgPaths.p29dafe80} fill="var(--destructive)" id="Vector" />
                  </g>
                </svg>
              </div>
              <span className="font-[family-name:var(--font-family-bold)] text-[length:var(--text-xs)] text-[color:var(--color-destructive)] uppercase tracking-wide">
                Not enrolled
              </span>
              <Info className="w-4 h-4 text-[color:var(--color-muted-foreground)]" />
            </div>
            <div className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-4xl)] text-[color:var(--color-destructive)] mb-2" style={{ fontWeight: 'var(--font-weight-medium)' }}>
              942
            </div>
            <div className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-destructive)] mb-4">
              30% of users haven't enrolled yet
            </div>
            <div className="space-y-1">
              <button className="text-[color:var(--color-brand)] font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] underline hover:no-underline block">
                Email these users
              </button>
              <button className="text-[color:var(--color-brand)] font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] underline hover:no-underline block">
                Export list
              </button>
            </div>
          </div>

          {/* Not Watched */}
          <div>
            <div className="flex items-center gap-1 mb-2">
              <div className="flex items-center justify-center w-4 h-4 rotate-45">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16">
                  <g id="icon-arrow-right">
                    <path d={svgPaths.p29dafe80} fill="var(--destructive)" id="Vector" />
                  </g>
                </svg>
              </div>
              <span className="font-[family-name:var(--font-family-bold)] text-[length:var(--text-xs)] text-[color:var(--color-destructive)] uppercase tracking-wide">
                Not watched
              </span>
              <Info className="w-4 h-4 text-[color:var(--color-muted-foreground)]" />
            </div>
            <div className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-4xl)] text-[color:var(--color-destructive)] mb-2" style={{ fontWeight: 'var(--font-weight-medium)' }}>
              440
            </div>
            <div className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-destructive)] mb-4">
              20% of users haven't watched a lecture
            </div>
            <div className="space-y-1">
              <button className="text-[color:var(--color-brand)] font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] underline hover:no-underline block">
                Email these users
              </button>
              <button className="text-[color:var(--color-brand)] font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] underline hover:no-underline block">
                Export list
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Drive Adoption Section */}
      <div className="bg-[color:var(--color-card)] rounded-lg border border-[color:var(--color-border-strong)] p-6">
        <div className="flex items-center gap-2 mb-4">
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 48 48">
            <g id="icon-lightbulb">
              <path d={svgPaths.p110c5080} fill="var(--foreground)" id="Vector" />
            </g>
          </svg>
          <h2 className="font-[family-name:var(--font-family-bold)] text-[length:var(--text-4xl)] text-[color:var(--color-foreground)]">
            Drive adoption
          </h2>
        </div>
        <p className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] mb-6">
          We're here to help. Resources to help you increase adoption in your organization.
        </p>

        {/* Resource Cards */}
        <div className="space-y-3 mb-6">
          <div className="border border-[color:var(--color-border-strong)] rounded-lg p-4 hover:border-[color:var(--color-brand)] transition-colors cursor-pointer" style={{ boxShadow: 'var(--shadow-sm)' }}>
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 32 32">
                  <g id="icon-file-pdf">
                    <path
                      clipRule="evenodd"
                      d={svgPaths.p34b3dc80}
                      fill="var(--destructive)"
                      fillRule="evenodd"
                      id="Vector"
                    />
                    <path d={svgPaths.p23ad3d00} fill="var(--destructive)" id="Vector_2" />
                    <path
                      clipRule="evenodd"
                      d={svgPaths.pbc19700}
                      fill="var(--destructive)"
                      fillRule="evenodd"
                      id="Vector_3"
                    />
                  </g>
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-lg)] text-[color:var(--color-brand)]">
                  10 Marketing Tactics to Build a Culture of Learning
                </h4>
              </div>
            </div>
          </div>

          <div className="border border-[color:var(--color-border-strong)] rounded-lg p-4 hover:border-[color:var(--color-brand)] transition-colors cursor-pointer" style={{ boxShadow: 'var(--shadow-sm)' }}>
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 32 32">
                  <g id="icon-file-doc">
                    <path d={svgPaths.p2931ff00} fill="var(--brand)" id="Vector" />
                    <path
                      clipRule="evenodd"
                      d={svgPaths.p2c63ba00}
                      fill="var(--brand)"
                      fillRule="evenodd"
                      id="Vector_2"
                    />
                  </g>
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-lg)] text-[color:var(--color-brand)]">
                  Email Template for Employee Engagement
                </h4>
              </div>
            </div>
          </div>

          <div className="border border-[color:var(--color-border-strong)] rounded-lg p-4 hover:border-[color:var(--color-brand)] transition-colors cursor-pointer" style={{ boxShadow: 'var(--shadow-sm)' }}>
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 32 32">
                  <g id="icon-file-ppt">
                    <path d={svgPaths.p18723100} fill="var(--warning-text)" id="Vector" />
                    <path
                      clipRule="evenodd"
                      d={svgPaths.p262b000}
                      fill="var(--warning-text)"
                      fillRule="evenodd"
                      id="Vector_2"
                    />
                    <path
                      clipRule="evenodd"
                      d={svgPaths.p2931ff00}
                      fill="var(--warning-text)"
                      fillRule="evenodd"
                      id="Vector_3"
                    />
                  </g>
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-lg)] text-[color:var(--color-brand)]">
                  Posters to encourage learning amongst employees
                </h4>
              </div>
            </div>
          </div>
        </div>

        {/* View All Resources */}
        <div className="border-t border-[color:var(--color-border-strong)] pt-6">
          <button className="flex items-center gap-2 text-[color:var(--color-brand)] font-[family-name:var(--font-family-regular)] text-[length:var(--text-base)] underline hover:no-underline">
            View all resources
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 20 20">
              <g id="icon-next">
                <path d={svgPaths.p2f35a000} fill="var(--foreground)" id="Vector" />
              </g>
            </svg>
          </button>
        </div>
      </div>

      {/* Filter Overlay */}
      <FilterOverlay 
        isOpen={isFilterOpen} 
        onClose={() => setIsFilterOpen(false)}
        onFiltersChange={handleFiltersChange}
      />
    </div>
  );
}