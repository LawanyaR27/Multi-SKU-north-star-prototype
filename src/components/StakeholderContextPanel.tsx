import { useState } from 'react';
import { ChevronDown, ChevronUp, Lightbulb, FileText, Layers, MessageSquare, Microscope, X } from 'lucide-react';
import {
  type ScenarioState,
  type PageKey,
  OVERALL_PROBLEM_STATEMENT,
  PAGE_OVERALL_PROBLEM_STATEMENTS,
  PAGE_PROBLEM_STATEMENTS,
  getDesignRationale,
  getScenarioChangeExplanation,
} from '../data/scenarioData';

interface StakeholderContextPanelProps {
  scenario: ScenarioState;
  onScenarioChange: (scenario: ScenarioState) => void;
  currentPage: PageKey;
}

// Dark mode color tokens for the panel (isolated from main app)
const DK = {
  bg: '#1a1a2e',
  bgSurface: '#16162a',
  bgCard: '#222240',
  bgElevated: '#2a2a4a',
  border: 'rgba(255,255,255,0.08)',
  borderSubtle: 'rgba(255,255,255,0.05)',
  text: '#e8e8f0',
  textMuted: '#9898b0',
  textDim: '#70708a',
  accent: '#a78bfa',
  accentMuted: 'rgba(167,139,250,0.12)',
  accentBorder: 'rgba(167,139,250,0.3)',
  success: '#4ade80',
  successBg: 'rgba(74,222,128,0.1)',
  successBorder: 'rgba(74,222,128,0.3)',
  warning: '#fbbf24',
  warningBg: 'rgba(251,191,36,0.1)',
  warningBorder: 'rgba(251,191,36,0.3)',
  warningText: '#fcd34d',
  destructive: '#f87171',
  destructiveBg: 'rgba(248,113,113,0.1)',
  destructiveBorder: 'rgba(248,113,113,0.3)',
};

// Scenario option button
function OptionButton({
  label,
  isActive,
  onClick,
}: {
  label: string;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex-1 py-[6px] px-[10px] rounded-[6px] cursor-pointer transition-all"
      style={{
        backgroundColor: isActive ? DK.accentMuted : DK.bgElevated,
        border: isActive ? `1.5px solid ${DK.accent}` : `1.5px solid ${DK.border}`,
        color: isActive ? DK.accent : DK.text,
        fontFamily: isActive ? 'var(--font-family-bold)' : 'var(--font-family-regular)',
        fontSize: 'var(--text-xs)',
        lineHeight: '1.4',
      }}
    >
      {label}
    </button>
  );
}

// Collapsible section (dark themed)
function CollapsibleSection({
  title,
  icon,
  children,
  defaultOpen = true,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div
      className="rounded-[8px] overflow-hidden"
      style={{
        border: `1px solid ${DK.border}`,
        backgroundColor: DK.bgCard,
      }}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center gap-[8px] px-[12px] py-[10px] cursor-pointer transition-colors"
        style={{
          backgroundColor: isOpen ? DK.bgElevated : 'transparent',
          borderBottom: isOpen ? `1px solid ${DK.border}` : 'none',
        }}
      >
        <span style={{ color: DK.accent }}>{icon}</span>
        <span
          className="flex-1 text-left"
          style={{
            fontFamily: 'var(--font-family-bold)',
            fontSize: 'var(--text-xs)',
            color: DK.text,
            lineHeight: '1.3',
          }}
        >
          {title}
        </span>
        {isOpen ? (
          <ChevronUp className="w-[14px] h-[14px]" style={{ color: DK.textMuted }} />
        ) : (
          <ChevronDown className="w-[14px] h-[14px]" style={{ color: DK.textMuted }} />
        )}
      </button>
      {isOpen && <div className="px-[12px] py-[10px]">{children}</div>}
    </div>
  );
}

export function StakeholderContextPanel({
  scenario,
  onScenarioChange,
  currentPage,
}: StakeholderContextPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const rationale = getDesignRationale(currentPage, scenario);
  const changeExplanation = getScenarioChangeExplanation(currentPage, scenario);

  const pageName =
    currentPage === 'overview'
      ? 'Overview'
      : currentPage === 'license-pools'
      ? 'License Pools'
      : currentPage === 'roles-permissions'
      ? 'Roles & Permissions'
      : 'License Overview';

  // Pages that support scenario switching
  const hasScenarioSwitcher = currentPage === 'overview' || currentPage === 'licenses' || currentPage === 'license-pools';

  // Use page-specific overall problem statement if available, otherwise default
  const overallProblemStatement = PAGE_OVERALL_PROBLEM_STATEMENTS[currentPage] || OVERALL_PROBLEM_STATEMENT;

  // ── Collapsed state: small pill button pinned to bottom-right ──
  if (!isExpanded) {
    return (
      <button
        onClick={() => setIsExpanded(true)}
        className="fixed z-[9998] bottom-[24px] right-[24px] flex items-center gap-[8px] px-[16px] py-[10px] rounded-[24px] cursor-pointer transition-all"
        style={{
          backgroundColor: DK.bg,
          border: `1px solid ${DK.accentBorder}`,
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(167,139,250,0.15)',
        }}
      >
        <Microscope className="w-[16px] h-[16px]" style={{ color: DK.accent }} />
        <span
          style={{
            fontFamily: 'var(--font-family-bold)',
            fontSize: 'var(--text-xs)',
            color: DK.text,
            lineHeight: '1.3',
          }}
        >
          Problem X-Ray
        </span>
        <span
          className="px-[6px] py-[2px] rounded-[4px]"
          style={{
            backgroundColor: DK.accentMuted,
            color: DK.accent,
            fontFamily: 'var(--font-family-bold)',
            fontSize: 'var(--text-2xs)',
            lineHeight: '1.3',
          }}
        >
          {pageName}
        </span>
        <ChevronUp className="w-[14px] h-[14px]" style={{ color: DK.textMuted }} />
      </button>
    );
  }

  // ── Expanded state: panel anchored to bottom-right, opens upward ──
  return (
    <div
      className="fixed z-[9998] bottom-[24px] right-[24px] flex flex-col"
      style={{
        width: '340px',
        maxHeight: 'calc(100vh - 80px)',
        backgroundColor: DK.bg,
        border: `1px solid ${DK.border}`,
        borderRadius: '12px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(167,139,250,0.1)',
      }}
    >
      {/* Panel header */}
      <div
        className="flex items-center gap-[8px] px-[14px] py-[10px] flex-shrink-0"
        style={{
          backgroundColor: DK.bgSurface,
          borderBottom: `1px solid ${DK.border}`,
          borderRadius: '12px 12px 0 0',
        }}
      >
        <Microscope className="w-[14px] h-[14px] flex-shrink-0" style={{ color: DK.accent }} />
        <span
          className="flex-1"
          style={{
            fontFamily: 'var(--font-family-bold)',
            fontSize: 'var(--text-sm)',
            color: DK.text,
            lineHeight: '1.3',
          }}
        >
          Problem X-Ray
        </span>
        <span
          className="px-[6px] py-[2px] rounded-[4px] flex-shrink-0"
          style={{
            backgroundColor: DK.accentMuted,
            color: DK.accent,
            fontFamily: 'var(--font-family-bold)',
            fontSize: 'var(--text-2xs)',
            lineHeight: '1.3',
          }}
        >
          {pageName}
        </span>
        <button
          onClick={() => setIsExpanded(false)}
          className="flex items-center justify-center w-[24px] h-[24px] rounded-[6px] cursor-pointer transition-colors flex-shrink-0"
          style={{
            color: DK.textMuted,
            backgroundColor: 'transparent',
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = DK.bgElevated; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent'; }}
        >
          <ChevronDown className="w-[16px] h-[16px]" />
        </button>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-[12px] py-[12px] flex flex-col gap-[12px]">
        {/* Problem Statement */}
        <CollapsibleSection
          title="Problem Statement"
          icon={<FileText className="w-[14px] h-[14px]" />}
          defaultOpen={true}
        >
          <div className="flex flex-col gap-[10px]">
            <p
              style={{
                fontFamily: 'var(--font-family-regular)',
                fontSize: 'var(--text-xs)',
                color: DK.textMuted,
                lineHeight: '1.5',
              }}
            >
              {overallProblemStatement}
            </p>
            <div
              className="rounded-[6px] p-[10px]"
              style={{
                backgroundColor: DK.accentMuted,
                borderLeft: `3px solid ${DK.accent}`,
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-family-bold)',
                  fontSize: 'var(--text-2xs)',
                  color: DK.accent,
                  lineHeight: '1.3',
                  textTransform: 'uppercase',
                  letterSpacing: '0.3px',
                }}
              >
                This page
              </span>
              <p
                className="mt-[4px]"
                style={{
                  fontFamily: 'var(--font-family-medium)',
                  fontSize: 'var(--text-xs)',
                  color: DK.text,
                  lineHeight: '1.5',
                }}
              >
                {PAGE_PROBLEM_STATEMENTS[currentPage]}
              </p>
            </div>
          </div>
        </CollapsibleSection>

        {/* Scenario Switcher */}
        {hasScenarioSwitcher && (
          <CollapsibleSection
            title="Scenario Switcher"
            icon={<Layers className="w-[14px] h-[14px]" />}
            defaultOpen={true}
          >
            <div className="flex flex-col gap-[14px]">
              {/* Customer Type */}
              <div className="flex flex-col gap-[6px]">
                <span
                  style={{
                    fontFamily: 'var(--font-family-bold)',
                    fontSize: 'var(--text-2xs)',
                    color: DK.textDim,
                    textTransform: 'uppercase',
                    letterSpacing: '0.4px',
                    lineHeight: '1.3',
                  }}
                >
                  Customer Type
                </span>
                <div className="flex gap-[6px]">
                  <OptionButton
                    label="New customer"
                    isActive={scenario.customerType === 'new'}
                    onClick={() => onScenarioChange({ ...scenario, customerType: 'new' })}
                  />
                  <OptionButton
                    label="Existing customer"
                    isActive={scenario.customerType === 'existing'}
                    onClick={() => onScenarioChange({ ...scenario, customerType: 'existing' })}
                  />
                </div>
              </div>

              {/* Enterprise Size */}
              <div className="flex flex-col gap-[6px]">
                <span
                  style={{
                    fontFamily: 'var(--font-family-bold)',
                    fontSize: 'var(--text-2xs)',
                    color: DK.textDim,
                    textTransform: 'uppercase',
                    letterSpacing: '0.4px',
                    lineHeight: '1.3',
                  }}
                >
                  Enterprise Size
                </span>
                <div className="flex gap-[6px]">
                  <OptionButton
                    label="Big (>10k users)"
                    isActive={scenario.enterpriseSize === 'big'}
                    onClick={() => onScenarioChange({ ...scenario, enterpriseSize: 'big' })}
                  />
                  <OptionButton
                    label="Small (50 users)"
                    isActive={scenario.enterpriseSize === 'small'}
                    onClick={() => onScenarioChange({ ...scenario, enterpriseSize: 'small' })}
                  />
                </div>
              </div>

              {/* Add on tracking limit */}
              <div className="flex flex-col gap-[6px]">
                <span
                  style={{
                    fontFamily: 'var(--font-family-bold)',
                    fontSize: 'var(--text-2xs)',
                    color: DK.textDim,
                    textTransform: 'uppercase',
                    letterSpacing: '0.4px',
                    lineHeight: '1.3',
                  }}
                >
                  Add on tracking limit
                </span>
                <div className="flex gap-[4px]">
                  <button
                    onClick={() => onScenarioChange({ ...scenario, trackingLimit: 'normal' })}
                    className="flex-1 flex items-center justify-center gap-[4px] py-[6px] px-[6px] rounded-[6px] cursor-pointer transition-all"
                    style={{
                      backgroundColor: scenario.trackingLimit === 'normal' ? DK.successBg : DK.bgElevated,
                      border: scenario.trackingLimit === 'normal' ? `1.5px solid ${DK.successBorder}` : `1.5px solid ${DK.border}`,
                      color: scenario.trackingLimit === 'normal' ? DK.success : DK.text,
                      fontFamily: scenario.trackingLimit === 'normal' ? 'var(--font-family-bold)' : 'var(--font-family-regular)',
                      fontSize: 'var(--text-2xs)',
                      lineHeight: '1.4',
                    }}
                  >
                    🟢 Normal
                  </button>
                  <button
                    onClick={() => onScenarioChange({ ...scenario, trackingLimit: 'nearing' })}
                    className="flex-1 flex items-center justify-center gap-[4px] py-[6px] px-[6px] rounded-[6px] cursor-pointer transition-all"
                    style={{
                      backgroundColor: scenario.trackingLimit === 'nearing' ? DK.warningBg : DK.bgElevated,
                      border: scenario.trackingLimit === 'nearing' ? `1.5px solid ${DK.warningBorder}` : `1.5px solid ${DK.border}`,
                      color: scenario.trackingLimit === 'nearing' ? DK.warningText : DK.text,
                      fontFamily: scenario.trackingLimit === 'nearing' ? 'var(--font-family-bold)' : 'var(--font-family-regular)',
                      fontSize: 'var(--text-2xs)',
                      lineHeight: '1.4',
                    }}
                  >
                    🟡 Nearing
                  </button>
                  <button
                    onClick={() => onScenarioChange({ ...scenario, trackingLimit: 'over' })}
                    className="flex-1 flex items-center justify-center gap-[4px] py-[6px] px-[6px] rounded-[6px] cursor-pointer transition-all"
                    style={{
                      backgroundColor: scenario.trackingLimit === 'over' ? DK.destructiveBg : DK.bgElevated,
                      border: scenario.trackingLimit === 'over' ? `1.5px solid ${DK.destructiveBorder}` : `1.5px solid ${DK.border}`,
                      color: scenario.trackingLimit === 'over' ? DK.destructive : DK.text,
                      fontFamily: scenario.trackingLimit === 'over' ? 'var(--font-family-bold)' : 'var(--font-family-regular)',
                      fontSize: 'var(--text-2xs)',
                      lineHeight: '1.4',
                    }}
                  >
                    🔴 Over
                  </button>
                </div>
              </div>
            </div>
          </CollapsibleSection>
        )}

        {/* Current Scenario Explanation */}
        <div
          className="rounded-[8px] p-[12px]"
          style={{
            backgroundColor: DK.bgElevated,
            border: `1px solid ${DK.border}`,
          }}
        >
          <div className="flex items-center gap-[6px] mb-[8px]">
            <MessageSquare className="w-[13px] h-[13px]" style={{ color: DK.accent }} />
            <span
              style={{
                fontFamily: 'var(--font-family-bold)',
                fontSize: 'var(--text-2xs)',
                color: DK.accent,
                textTransform: 'uppercase',
                letterSpacing: '0.3px',
                lineHeight: '1.3',
              }}
            >
              What changed
            </span>
          </div>
          <p
            style={{
              fontFamily: 'var(--font-family-regular)',
              fontSize: 'var(--text-xs)',
              color: DK.text,
              lineHeight: '1.55',
            }}
          >
            {changeExplanation}
          </p>
        </div>

        {/* Design Rationale */}
        <CollapsibleSection
          title="Design Rationale"
          icon={<Lightbulb className="w-[14px] h-[14px]" />}
          defaultOpen={false}
        >
          <div className="flex flex-col gap-[10px]">
            {rationale.map((entry, idx) => (
              <div key={idx} className="flex flex-col gap-[3px]">
                <span
                  style={{
                    fontFamily: 'var(--font-family-bold)',
                    fontSize: 'var(--text-xs)',
                    color: DK.text,
                    lineHeight: '1.3',
                  }}
                >
                  {entry.title}
                </span>
                <p
                  style={{
                    fontFamily: 'var(--font-family-regular)',
                    fontSize: 'var(--text-xs)',
                    color: DK.textMuted,
                    lineHeight: '1.5',
                  }}
                >
                  {entry.description}
                </p>
              </div>
            ))}
          </div>
        </CollapsibleSection>
      </div>
    </div>
  );
}