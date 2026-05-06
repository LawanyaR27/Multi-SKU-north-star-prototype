import { Users, CalendarDays, AlertTriangle } from "lucide-react";

interface LicenseCardProps {
  type: string;
  used: number;
  total: number;
  available: number;
  renewalDate: string;
  utilizationPercentage: number;
  progressColor: string;
  onManageUsers: (type: 'Enterprise' | 'AI Readiness' | 'AI Growth') => void;
}

export function LicenseCard({ 
  type, 
  used, 
  total, 
  available, 
  renewalDate, 
  utilizationPercentage, 
  progressColor,
  onManageUsers
}: LicenseCardProps) {
  const isOverLimit = used > total;
  const baseProgressColor = isOverLimit ? 'bg-[color:var(--destructive)]' : progressColor;
  const barWidth = isOverLimit ? 100 : utilizationPercentage;
  
  return (
    <div className="w-full">
      <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg p-6 space-y-6">
        {/* Header with license type and buttons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[23px]">{type}</h3>
            {isOverLimit && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[color:var(--color-destructive-light)] text-[color:var(--color-destructive)] text-[length:var(--text-2xs)] font-[family:var(--font-family-medium)]">
                <AlertTriangle className="w-3 h-3" />
                Over limit
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => onManageUsers(type as 'Enterprise' | 'AI Readiness' | 'AI Growth')}
              className="border border-[color:var(--color-brand)] text-[color:var(--color-brand)] px-2 py-[5.5px] rounded flex items-center gap-1 font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] leading-[16.8px] hover:bg-[color:var(--color-brand-light)] transition-colors text-left"
            >
              <Users className="w-4 h-4" />
              Manage users
            </button>
          </div>
        </div>

        {/* License utilization */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px]">License utilization</span>
            <span className={`font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] leading-[14.4px] ${isOverLimit ? 'text-[color:var(--color-destructive)]' : 'text-[color:var(--color-foreground)]'}`}>
              {utilizationPercentage}%
            </span>
          </div>
          
          {/* Progress bar */}
          <div className="w-full bg-[color:var(--color-muted)] rounded-[100000px] h-1.5">
            <div 
              className={`h-1.5 rounded-[100000px] transition-all duration-300 ${baseProgressColor}`}
              style={{ width: `${barWidth}%` }}
            />
          </div>

          {/* Stats */}
          <div className="flex justify-between items-center pt-2">
            <div className="text-center">
              <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] text-[color:var(--color-foreground)] tracking-[0.2004px] leading-[14.4px]">{total.toLocaleString()}</div>
              <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] leading-[16.8px]">Total licenses</div>
            </div>
            
            <div className="text-center">
              <div className={`font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] tracking-[0.2004px] leading-[14.4px] ${isOverLimit ? 'text-[color:var(--color-destructive)]' : 'text-[color:var(--color-foreground)]'}`}>{used.toLocaleString()}</div>
              <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] leading-[16.8px]">Currently in use</div>
            </div>
            
            <div className="text-center">
              <div className={`font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] tracking-[0.2004px] leading-[14.4px] ${available < 0 ? 'text-[color:var(--color-destructive)]' : 'text-[color:var(--color-foreground)]'}`}>{available}</div>
              <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] leading-[16.8px]">
                {available < 0 ? 'Over limit' : 'Available to assign'}
              </div>
            </div>
          </div>
        </div>

        {/* Renewal date */}
        <div className="flex items-center gap-2 text-[color:var(--color-muted-foreground)] font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] leading-[16.8px] pt-2">
          <CalendarDays className="w-4 h-4" />
          <span>Renewal : {renewalDate}</span>
        </div>
      </div>
    </div>
  );
}