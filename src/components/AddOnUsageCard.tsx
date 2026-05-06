import { AlertTriangle } from "lucide-react";
import svgPaths from "../imports/svg-kjd7pfva4e";

export type AddOnScenario = 'just_started' | 'nearing_limit' | 'over_limit';

interface AddOnRowData {
  name: string;
  activated: number;
  purchased: number;
}

interface AddOnUsageCardProps {
  scenario: AddOnScenario;
  onViewUsage?: () => void;
}

// Data for each scenario
const SCENARIO_DATA: Record<AddOnScenario, {
  totalActivated: number;
  totalPurchased: number;
  warningAddon: string | null;
  addOns: AddOnRowData[];
  showProgressBars: boolean;
}> = {
  just_started: {
    totalActivated: 26,
    totalPurchased: 500,
    warningAddon: null,
    addOns: [
      { name: 'Labs', activated: 8, purchased: 500 },
      { name: 'AI Roleplay Enhanced', activated: 9, purchased: 500 },
      { name: 'Grow with Google', activated: 9, purchased: 500 },
    ],
    showProgressBars: true,
  },
  nearing_limit: {
    totalActivated: 480,
    totalPurchased: 500,
    warningAddon: 'Labs',
    addOns: [
      { name: 'AI Roleplay Enhanced', activated: 100, purchased: 500 },
      { name: 'Grow with Google', activated: 100, purchased: 500 },
    ],
    showProgressBars: false,
  },
  over_limit: {
    totalActivated: 580,
    totalPurchased: 500,
    warningAddon: 'Labs',
    addOns: [
      { name: 'AI Roleplay Enhanced', activated: 100, purchased: 500 },
      { name: 'Grow with Google', activated: 100, purchased: 500 },
    ],
    showProgressBars: false,
  },
};

export function AddOnUsageCard({ scenario, onViewUsage }: AddOnUsageCardProps) {
  const data = SCENARIO_DATA[scenario];
  const isOverLimit = scenario === 'over_limit';
  const isNearingLimit = scenario === 'nearing_limit';
  const showWarning = isNearingLimit || isOverLimit;

  // Card background for over-limit state
  const cardBgStyle = isOverLimit
    ? { backgroundColor: 'var(--destructive-light)' }
    : { backgroundColor: 'var(--card)' };

  return (
    <div
      className="w-[280px] rounded-[16px] p-[24px] flex flex-col justify-between"
      style={{
        ...cardBgStyle,
        border: `1px solid ${isOverLimit ? 'var(--destructive)' : 'var(--border-strong)'}`,
      }}
    >
      <div className="flex flex-col gap-[16px]">
        {/* Header */}
        <div className="flex flex-col gap-[4px]">
          <p className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[1.2]"
             style={{ color: 'var(--foreground)' }}>
            Add on usage
          </p>
          <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] leading-[1.4]"
             style={{ color: 'var(--muted-foreground)' }}>
            Tracked by unique users accessing each add-on
          </p>
        </div>

        {/* Warning / Aggregate Section */}
        {showWarning && (
          <div
            className="rounded-[4px] p-[8px]"
            style={{
              backgroundColor: isOverLimit ? 'var(--destructive-light)' : 'var(--warning-light)',
            }}
          >
            <div className="flex flex-col gap-[8px]">
              {/* Seat Count */}
              <div className="flex gap-[4px] items-end">
                <span
                  className="font-[family:var(--font-family-medium)] text-[length:var(--text-4xl)] leading-[1.1]"
                  style={{ color: isOverLimit ? 'var(--destructive)' : 'var(--warning-text)' }}
                >
                  {data.totalActivated}
                </span>
                <div className="flex items-end pb-[2px]">
                  <span
                    className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] leading-[1.4]"
                    style={{ color: 'var(--foreground)' }}
                  >
                    / {data.totalPurchased} seats
                  </span>
                </div>
              </div>

              {/* Warning Message */}
              <div className="flex gap-[4px] items-start">
                <div className="shrink-0 w-[16px] h-[16px] flex items-center justify-center mt-[1px]">
                  <AlertTriangle
                    className="w-[13px] h-[11px]"
                    style={{
                      color: isOverLimit ? 'var(--destructive)' : 'var(--warning-text)',
                    }}
                  />
                </div>
                <div className="flex flex-col gap-[4px]">
                  <p
                    className="font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] leading-[1.2] tracking-[0.2px]"
                    style={{ color: isOverLimit ? 'var(--destructive)' : 'var(--warning-text)' }}
                  >
                    {data.warningAddon} usage limit
                  </p>
                  <p
                    className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] leading-[1.4]"
                    style={{ color: 'var(--foreground)' }}
                  >
                    We're not enforcing limits yet, but we recommend purchasing additional seats.{' '}
                    <button
                      className="underline cursor-pointer"
                      style={{ color: isOverLimit ? 'var(--destructive)' : 'var(--warning-text)' }}
                    >
                      Learn more
                    </button>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Separator - All Add ons (for warning/over states) */}
        {showWarning && (
          <div className="flex items-center gap-[8px]">
            <div className="flex-1 h-0 border-t" style={{ borderColor: 'var(--border-strong)' }} />
            <span
              className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] leading-[1.4] shrink-0"
              style={{ color: 'var(--muted-foreground)' }}
            >
              All Add ons
            </span>
            <div className="flex-1 h-0 border-t" style={{ borderColor: 'var(--border-strong)' }} />
          </div>
        )}

        {/* Add-on Rows */}
        <div className="flex flex-col gap-[8px]">
          {data.addOns.map((addon) => {
            const pct = addon.purchased > 0 ? Math.round((addon.activated / addon.purchased) * 100) : 0;
            return (
              <div key={addon.name} className="flex flex-col gap-[8px]">
                {/* Name and Count Row */}
                <div className="flex items-end justify-between">
                  <span
                    className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] leading-[1.4]"
                    style={{ color: 'var(--foreground)' }}
                  >
                    {addon.name}
                  </span>
                  <span
                    className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[1.2] tracking-[0.2px]"
                    style={{ color: 'var(--foreground)' }}
                  >
                    {addon.activated}/{addon.purchased}
                  </span>
                </div>

                {/* Progress Bar (only for just_started) */}
                {data.showProgressBars && (
                  <div className="flex items-center gap-[10px]">
                    <div className="flex-1 relative h-[4px]">
                      <div
                        className="absolute inset-0 rounded-full"
                        style={{ backgroundColor: 'var(--success)', opacity: 0.2 }}
                      />
                      <div
                        className="absolute inset-y-0 left-0 rounded-full transition-all duration-500"
                        style={{
                          width: `${Math.min(100, pct)}%`,
                          backgroundColor: 'var(--success-dark)',
                        }}
                      />
                    </div>
                    <span
                      className="font-[family:var(--font-family-regular)] text-[length:var(--text-2xs)] leading-[1.1] shrink-0"
                      style={{ color: 'var(--success-dark)' }}
                    >
                      {pct}% utilized
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* CTA - View usage */}
      <button
        onClick={onViewUsage}
        className="w-full flex items-center justify-center gap-[4px] px-[12px] py-[11.5px] rounded-[4px] mt-[24px] cursor-pointer transition-colors"
        style={{
          border: '1px solid var(--brand)',
          backgroundColor: 'transparent',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--brand-light)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
      >
        <span
          className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[1.2]"
          style={{ color: 'var(--brand)' }}
        >
          View usage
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
  );
}