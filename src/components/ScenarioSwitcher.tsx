import { useState, useRef, useCallback, useEffect } from "react";
import { type AddOnScenario } from "./AddOnUsageCard";
import { GripVertical } from "lucide-react";

interface ScenarioSwitcherProps {
  currentScenario: AddOnScenario;
  onScenarioChange: (scenario: AddOnScenario) => void;
}

const SCENARIOS: { key: AddOnScenario; label: string; emoji: string }[] = [
  { key: 'just_started', label: 'Just started using', emoji: '\u{1F7E2}' },
  { key: 'nearing_limit', label: 'Nearing the limit', emoji: '\u{1F7E1}' },
  { key: 'over_limit', label: 'Over the limit', emoji: '\u{1F534}' },
];

export function ScenarioSwitcher({ currentScenario, onScenarioChange }: ScenarioSwitcherProps) {
  const [position, setPosition] = useState({ x: 20, y: 20 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isCollapsed, setIsCollapsed] = useState(false);
  const widgetRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    // Only start drag from the grip area
    if ((e.target as HTMLElement).closest('[data-drag-handle]')) {
      setIsDragging(true);
      setDragOffset({
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      });
      e.preventDefault();
    }
  }, [position]);

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      const newX = Math.max(0, Math.min(window.innerWidth - 240, e.clientX - dragOffset.x));
      const newY = Math.max(0, Math.min(window.innerHeight - 60, e.clientY - dragOffset.y));
      setPosition({ x: newX, y: newY });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragOffset]);

  return (
    <div
      ref={widgetRef}
      className="fixed z-[9999] rounded-[12px] shadow-lg select-none"
      style={{
        left: position.x,
        top: position.y,
        backgroundColor: 'var(--card)',
        border: '1px solid var(--border-strong)',
        cursor: isDragging ? 'grabbing' : 'default',
      }}
      onMouseDown={handleMouseDown}
    >
      {/* Header / Drag Handle */}
      <div
        data-drag-handle
        className="flex items-center gap-[8px] px-[12px] py-[8px] cursor-grab rounded-t-[12px]"
        style={{
          backgroundColor: 'var(--surface)',
          borderBottom: isCollapsed ? 'none' : '1px solid var(--border-strong)',
          borderRadius: isCollapsed ? '12px' : '12px 12px 0 0',
        }}
      >
        <GripVertical className="w-[14px] h-[14px]" style={{ color: 'var(--muted-foreground)' }} />
        <span
          className="font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] leading-[1.2]"
          style={{ color: 'var(--foreground)' }}
        >
          Add-on Scenario
        </span>
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="ml-auto w-[20px] h-[20px] flex items-center justify-center rounded cursor-pointer"
          style={{ color: 'var(--muted-foreground)' }}
        >
          {isCollapsed ? '+' : '\u2212'}
        </button>
      </div>

      {/* Scenario Options */}
      {!isCollapsed && (
        <div className="flex flex-col gap-[2px] p-[8px]">
          {SCENARIOS.map(({ key, label, emoji }) => {
            const isActive = currentScenario === key;
            return (
              <button
                key={key}
                onClick={() => onScenarioChange(key)}
                className="flex items-center gap-[8px] px-[10px] py-[6px] rounded-[6px] cursor-pointer transition-colors w-full text-left"
                style={{
                  backgroundColor: isActive ? 'var(--brand-muted)' : 'transparent',
                  border: isActive ? '1px solid var(--brand)' : '1px solid transparent',
                }}
              >
                <span className="text-[length:var(--text-xs)]">{emoji}</span>
                <span
                  className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] leading-[1.4]"
                  style={{ color: isActive ? 'var(--brand)' : 'var(--foreground)' }}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
