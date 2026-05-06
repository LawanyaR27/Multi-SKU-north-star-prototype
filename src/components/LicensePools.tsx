import { useState } from 'react';
import { Search, Plus, Users, UserPlus, Eye, Edit3, Trash2, ChevronDown, ChevronUp, Package, Mail, AlertTriangle, Globe } from 'lucide-react';
import { Input } from './ui/input';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { CreateLicensePoolModal } from './CreateLicensePoolModal';
import { AllocationModal } from './AllocationModal';
import {
  type BaseLicenseType,
  type AddOnInventory as AddOnInvType,
  LICENSE_ADDON_MAP,
  INITIAL_ADDON_INVENTORY,
  getAddOnStatus,
  getInventoryForLicense,
  getUtilizationPercent,
  getRemainingSeats,
} from '../data/licenseAddOnsConfig';
import IconOnlyButton from '../imports/IconOnlyButton-115-2115';

// ── Status badge helpers ─────────────────────────────────────────────

function getStatusLabel(status: 'safe' | 'warning' | 'at-limit', remaining: number): string {
  if (status === 'at-limit') {
    return remaining < 0 ? `${Math.abs(remaining)} seats over` : 'At limit';
  }
  if (status === 'warning') return 'Approaching limit';
  return 'Healthy';
}

function StatusBadge({ status, remaining }: { status: 'safe' | 'warning' | 'at-limit'; remaining: number }) {
  const label = getStatusLabel(status, remaining);
  const styles: Record<string, { bg: string; text: string; border: string }> = {
    safe: { bg: 'var(--success-light)', text: 'var(--success-dark)', border: 'var(--success)' },
    warning: { bg: 'var(--warning-light)', text: 'var(--warning-text)', border: 'var(--warning-border)' },
    'at-limit': { bg: 'var(--destructive-light)', text: 'var(--destructive)', border: 'var(--destructive)' },
  };
  const s = styles[status];
  return (
    <span
      className="px-[8px] py-[3px] rounded-full whitespace-nowrap"
      style={{
        backgroundColor: s.bg,
        color: s.text,
        border: `1px solid ${s.border}`,
        fontFamily: 'var(--font-family-bold)',
        fontSize: 'var(--text-xs)',
        lineHeight: '1.3',
      }}
    >
      {label}
    </span>
  );
}

// ── Progress bar color by status ─────────────────────────────────────

function getBarColor(activated: number, purchased: number): string {
  if (purchased === 0) return 'var(--muted-foreground)';
  const ratio = activated / purchased;
  if (ratio >= 1) return 'var(--destructive)';
  if (ratio >= 0.8) return 'var(--warning)';
  return 'var(--success-dark)';
}

// ── Add-on row inside expanded license ───────────────────────────────

function AddOnRow({ addon }: { addon: AddOnInvType }) {
  const status = getAddOnStatus(addon.activated, addon.purchased);
  const remaining = getRemainingSeats(addon.activated, addon.purchased);
  const pct = getUtilizationPercent(addon.activated, addon.purchased);
  const barWidth = Math.min(100, pct);
  const barColor = getBarColor(addon.activated, addon.purchased);
  const isOver = addon.activated > addon.purchased;

  return (
    <div
      className="flex items-center gap-[16px] px-[24px] py-[10px]"
      style={{
        borderLeft: isOver ? `3px solid var(--destructive)` : '3px solid transparent',
        backgroundColor: isOver ? 'var(--destructive-light)' : 'transparent',
      }}
    >
      {/* Add-on name */}
      <div className="w-[180px] shrink-0">
        <span
          style={{
            fontFamily: 'var(--font-family-regular)',
            fontSize: 'var(--text-sm)',
            color: 'var(--foreground)',
            lineHeight: '1.4',
          }}
        >
          {addon.type}
        </span>
      </div>

      {/* Progress bar */}
      <div className="flex-1 h-[6px] rounded-full overflow-hidden" style={{ backgroundColor: 'var(--muted)' }}>
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${barWidth}%`, backgroundColor: barColor }}
        />
      </div>

      {/* Count */}
      <div className="w-[90px] text-right shrink-0">
        <span
          style={{
            fontFamily: 'var(--font-family-bold)',
            fontSize: 'var(--text-sm)',
            color: isOver ? 'var(--destructive)' : 'var(--foreground)',
            lineHeight: '1.2',
          }}
        >
          {addon.activated.toLocaleString()}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-family-regular)',
            fontSize: 'var(--text-sm)',
            color: 'var(--muted-foreground)',
            lineHeight: '1.2',
          }}
        >
          {' '}/ {addon.purchased.toLocaleString()}
        </span>
      </div>

      {/* Status badge */}
      <div className="w-[140px] text-right shrink-0">
        <StatusBadge status={status} remaining={remaining} />
      </div>
    </div>
  );
}

// ── License row (collapsible) ────────────────────────────────────────

interface LicenseRowProps {
  name: string;
  used: number;
  total: number;
  addOns: AddOnInvType[];
  isDefaultPool: boolean;
  poolId: string;
  onAllocateClick?: () => void;
}

function LicenseRow({ name, used, total, addOns, isDefaultPool, poolId, onAllocateClick }: LicenseRowProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const utilizationPct = total > 0 ? Math.round((used / total) * 100) : 0;
  const remaining = total - used;
  const barColor = getBarColor(used, total);
  const hasOverage = addOns.some(a => a.activated > a.purchased);
  const addonCount = addOns.length;

  return (
    <div
      className="rounded-[8px] overflow-hidden"
      style={{
        border: '1px solid var(--border-strong)',
        backgroundColor: 'var(--card)',
      }}
    >
      {/* Collapsed header row */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center gap-[16px] px-[20px] py-[14px] cursor-pointer transition-colors hover:bg-[color:var(--color-surface)]"
      >
        {/* License name + add-on count + overage flag */}
        <div className="flex items-center gap-[10px] min-w-[260px] shrink-0">
          <span
            style={{
              fontFamily: 'var(--font-family-bold)',
              fontSize: 'var(--text-sm)',
              color: 'var(--foreground)',
              lineHeight: '1.3',
            }}
          >
            {name}
          </span>
          {addonCount > 0 && (
            <span
              className="px-[6px] py-[2px] rounded-[4px]"
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border-strong)',
                fontFamily: 'var(--font-family-regular)',
                fontSize: 'var(--text-xs)',
                color: 'var(--muted-foreground)',
                lineHeight: '1.3',
              }}
            >
              {addonCount} add-on{addonCount > 1 ? 's' : ''}
            </span>
          )}
          {addonCount === 0 && (
            <span
              style={{
                fontFamily: 'var(--font-family-regular)',
                fontSize: 'var(--text-xs)',
                color: 'var(--muted-foreground)',
                lineHeight: '1.3',
              }}
            >
              No add-ons
            </span>
          )}
          {hasOverage && (
            <span className="flex items-center gap-[4px]">
              <AlertTriangle className="w-[12px] h-[12px]" style={{ color: 'var(--destructive)' }} />
              <span
                style={{
                  fontFamily: 'var(--font-family-regular)',
                  fontSize: 'var(--text-xs)',
                  color: 'var(--destructive)',
                  lineHeight: '1.3',
                }}
              >
                Over usage
              </span>
            </span>
          )}
        </div>

        {/* Progress bar */}
        <div className="flex-1 h-[6px] rounded-full overflow-hidden" style={{ backgroundColor: 'var(--muted)' }}>
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{ width: `${Math.min(100, utilizationPct)}%`, backgroundColor: barColor }}
          />
        </div>

        {/* Seat count */}
        <div className="shrink-0 text-right w-[130px]">
          <span
            style={{
              fontFamily: 'var(--font-family-regular)',
              fontSize: 'var(--text-sm)',
              color: 'var(--foreground)',
              lineHeight: '1.3',
            }}
          >
            {used.toLocaleString()} / {total.toLocaleString()} ({utilizationPct}%)
          </span>
        </div>

        {/* Chevron */}
        {isExpanded ? (
          <ChevronUp className="w-[16px] h-[16px] shrink-0" style={{ color: 'var(--muted-foreground)' }} />
        ) : (
          <ChevronDown className="w-[16px] h-[16px] shrink-0" style={{ color: 'var(--muted-foreground)' }} />
        )}
      </button>

      {/* Expanded content */}
      {isExpanded && (
        <div style={{ borderTop: '1px solid var(--border-strong)' }}>
          {/* Seats remaining + CTA */}
          <div className="flex items-center justify-between px-[24px] py-[12px]">
            <span
              style={{
                fontFamily: 'var(--font-family-regular)',
                fontSize: 'var(--text-sm)',
                color: 'var(--foreground)',
                lineHeight: '1.4',
              }}
            >
              {/* Base licenses cannot have overusage — always show remaining (capped at 0) */}
              {Math.max(0, remaining).toLocaleString()} seats remaining
            </span>
            {isDefaultPool ? (
              <button
                className="flex items-center gap-[6px] px-[14px] py-[7px] rounded-[4px] transition-colors"
                style={{
                  border: '1px solid var(--foreground)',
                  backgroundColor: 'transparent',
                  fontFamily: 'var(--font-family-bold)',
                  fontSize: 'var(--text-xs)',
                  color: 'var(--foreground)',
                  lineHeight: '1.3',
                }}
              >
                <Mail className="w-[14px] h-[14px]" />
                Request additional seats
              </button>
            ) : (
              <button
                onClick={(e) => { e.stopPropagation(); onAllocateClick?.(); }}
                className="flex items-center gap-[6px] px-[14px] py-[7px] rounded-[4px] transition-colors"
                style={{
                  border: '1px solid var(--foreground)',
                  backgroundColor: 'transparent',
                  fontFamily: 'var(--font-family-bold)',
                  fontSize: 'var(--text-xs)',
                  color: 'var(--foreground)',
                  lineHeight: '1.3',
                }}
              >
                Allocate
              </button>
            )}
          </div>

          {/* Add-on usage section */}
          {addonCount > 0 && (
            <div style={{ borderTop: '1px solid var(--border-strong)' }}>
              {/* Section header */}
              <div className="flex items-center gap-[8px] px-[24px] py-[10px]">
                <Globe className="w-[14px] h-[14px]" style={{ color: 'var(--muted-foreground)' }} />
                <span
                  style={{
                    fontFamily: 'var(--font-family-bold)',
                    fontSize: 'var(--text-xs)',
                    color: 'var(--muted-foreground)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.4px',
                    lineHeight: '1.3',
                  }}
                >
                  Add-on usage
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-family-regular)',
                    fontSize: 'var(--text-xs)',
                    color: 'var(--muted-foreground)',
                    lineHeight: '1.3',
                  }}
                >
                  Tracked by unique users org-wide
                </span>
              </div>

              {/* Add-on rows */}
              <div>
                {addOns.map((addon) => (
                  <AddOnRow key={`${addon.type}-${addon.forLicense}`} addon={addon} />
                ))}
              </div>

              {/* Footer note */}
              {!isDefaultPool && (
                <div className="px-[24px] py-[10px]">
                  <p
                    style={{
                      fontFamily: 'var(--font-family-regular)',
                      fontSize: 'var(--text-xs)',
                      color: 'var(--muted-foreground)',
                      lineHeight: '1.4',
                    }}
                  >
                    Usage counts against org-wide seat limits. All licensed users in this pool can access these add-ons.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ── Pool Card ────────────────────────────────────────────────────────

interface LicenseType {
  id: string;
  name: string;
  used: number;
  total: number;
  color: string;
  warningThreshold: number;
}

interface LicensePool {
  id: string;
  name: string;
  isDefault: boolean;
  licenseTypes: LicenseType[];
  totalGroups: number;
  lastUpdated: string;
  status: 'healthy' | 'warning' | 'critical';
}

interface LicensePoolsProps {
  pools: LicensePool[];
  onCreatePool: (poolData: {
    name: string;
    admins: any[];
    users: any[];
    licenseAllocations: { licenseType: string; allocated: number; available: number }[];
  }) => void;
  onAllocateLicenses?: (fromPoolId: string, toPoolId: string, licenseTypeId: string, amount: number) => void;
  addOnInventory?: AddOnInvType[];
  scenarioLicenseStats?: {
    Enterprise: { assigned: number; total: number; available: number };
    'AI Readiness': { assigned: number; total: number; available: number };
    'AI Growth': { assigned: number; total: number; available: number };
  };
}

function PoolCard({
  pool,
  onAllocateClick,
  effectiveAddOnInventory,
  scenarioLicenseStats,
}: {
  pool: LicensePool;
  onAllocateClick?: (licenseType: LicenseType, poolId: string) => void;
  effectiveAddOnInventory?: AddOnInvType[];
  scenarioLicenseStats?: LicensePoolsProps['scenarioLicenseStats'];
}) {
  const totalUsers = pool.isDefault ? 3140 : pool.totalGroups;
  const totalGroups = pool.isDefault ? 60 : Math.max(Math.floor(pool.totalGroups / 10), 1);

  return (
    <div
      className="rounded-[12px] overflow-hidden"
      style={{
        border: '1px solid var(--border-strong)',
        backgroundColor: 'var(--card)',
      }}
    >
      {/* Pool header */}
      <div className="flex items-start justify-between px-[24px] py-[20px]">
        <div className="flex flex-col gap-[6px]">
          {/* Name + badge */}
          <div className="flex items-center gap-[10px]">
            <span
              style={{
                fontFamily: 'var(--font-family-bold)',
                fontSize: 'var(--text-lg)',
                color: 'var(--foreground)',
                lineHeight: '1.3',
              }}
            >
              {pool.name}
            </span>
            {pool.isDefault && (
              <span
                className="px-[10px] py-[3px] rounded-full"
                style={{
                  backgroundColor: 'var(--brand)',
                  color: 'var(--background)',
                  fontFamily: 'var(--font-family-bold)',
                  fontSize: 'var(--text-xs)',
                  lineHeight: '1.3',
                }}
              >
                Parent Pool
              </span>
            )}
          </div>

          {/* User + Group counts */}
          <div className="flex items-center gap-[16px]">
            <span className="flex items-center gap-[4px]">
              <Users className="w-[14px] h-[14px]" style={{ color: 'var(--muted-foreground)' }} />
              <span
                style={{
                  fontFamily: 'var(--font-family-regular)',
                  fontSize: 'var(--text-sm)',
                  color: 'var(--muted-foreground)',
                  lineHeight: '1.3',
                }}
              >
                {totalUsers.toLocaleString()} users
              </span>
            </span>
            <span className="flex items-center gap-[4px]">
              <Users className="w-[14px] h-[14px]" style={{ color: 'var(--muted-foreground)' }} />
              <span
                style={{
                  fontFamily: 'var(--font-family-regular)',
                  fontSize: 'var(--text-sm)',
                  color: 'var(--muted-foreground)',
                  lineHeight: '1.3',
                }}
              >
                {totalGroups} groups
              </span>
            </span>
          </div>

          {/* Owner */}
          <span
            style={{
              fontFamily: 'var(--font-family-regular)',
              fontSize: 'var(--text-sm)',
              color: 'var(--muted-foreground)',
              lineHeight: '1.3',
            }}
          >
            {pool.isDefault ? 'Owner: Sarah Chen' : 'Pool manager: Alex Johnson'}
          </span>
        </div>

        {/* Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="w-10 h-10">
              <IconOnlyButton />
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            {pool.isDefault ? (
              <>
                <DropdownMenuItem>
                  <UserPlus className="w-4 h-4 mr-2" />
                  Move users to this pool
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Eye className="w-4 h-4 mr-2" />
                  See members
                </DropdownMenuItem>
              </>
            ) : (
              <>
                <DropdownMenuItem>
                  <Eye className="w-4 h-4 mr-2" />
                  See members
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Edit3 className="w-4 h-4 mr-2" />
                  Edit license pool
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-[color:var(--color-destructive)] focus:text-[color:var(--color-destructive)]">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete license pool
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* License rows */}
      <div className="px-[16px] pb-[16px] flex flex-col gap-[8px]">
        {pool.licenseTypes.map((lt) => {
          const normalizedName = lt.name.replace(' license', '') as BaseLicenseType;
          const inventory = effectiveAddOnInventory || INITIAL_ADDON_INVENTORY;
          const addOns = getInventoryForLicense(inventory, normalizedName);

          // Apply scenario license stats to the default pool
          let effectiveUsed = lt.used;
          let effectiveTotal = lt.total;
          if (pool.isDefault && scenarioLicenseStats) {
            const scenarioEntry = scenarioLicenseStats[normalizedName as keyof typeof scenarioLicenseStats];
            if (scenarioEntry) {
              effectiveUsed = scenarioEntry.assigned;
              effectiveTotal = scenarioEntry.total;
            }
          }

          return (
            <LicenseRow
              key={lt.id}
              name={lt.name}
              used={effectiveUsed}
              total={effectiveTotal}
              addOns={addOns}
              isDefaultPool={pool.isDefault}
              poolId={pool.id}
              onAllocateClick={() => onAllocateClick?.(lt, pool.id)}
            />
          );
        })}
      </div>
    </div>
  );
}

// ── Main component ───────────────────────────────────────────────────

export function LicensePools({ pools, onCreatePool, onAllocateLicenses, addOnInventory, scenarioLicenseStats }: LicensePoolsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isAllocationModalOpen, setIsAllocationModalOpen] = useState(false);
  const [allocationModalData, setAllocationModalData] = useState<{
    licenseType: LicenseType;
    poolId: string;
    poolName: string;
    availableInDefault: number;
  } | null>(null);

  const filteredPools = pools.filter(pool =>
    pool.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreatePool = (poolData: {
    name: string;
    admins: any[];
    users: any[];
    licenseAllocations: { licenseType: string; allocated: number; available: number }[];
  }) => {
    onCreatePool(poolData);
    setIsCreateModalOpen(false);
  };

  const handleAllocateClick = (licenseType: LicenseType, poolId: string) => {
    const defaultPool = pools.find(pool => pool.isDefault);
    if (!defaultPool) return;

    const defaultLicenseType = defaultPool.licenseTypes.find(
      lt => lt.name === licenseType.name ||
        (lt.name === 'Enterprise' && licenseType.name === 'Enterprise license') ||
        (lt.name === 'AI Readiness' && licenseType.name === 'AI Readiness')
    );

    if (!defaultLicenseType) return;

    const availableInDefault = defaultLicenseType.total - defaultLicenseType.used;
    const targetPool = pools.find(pool => pool.id === poolId);
    if (!targetPool) return;

    setAllocationModalData({
      licenseType,
      poolId,
      poolName: targetPool.name,
      availableInDefault,
    });
    setIsAllocationModalOpen(true);
  };

  const handleAllocate = (amount: number) => {
    if (!allocationModalData || !onAllocateLicenses) return;
    onAllocateLicenses('default', allocationModalData.poolId, allocationModalData.licenseType.id, amount);
    setIsAllocationModalOpen(false);
    setAllocationModalData(null);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 px-[0px] py-[21px]">
      {/* Page Header */}
      <div className="space-y-2">
        <h1
          style={{
            fontFamily: 'var(--font-family-bold)',
            fontSize: 'var(--text-4xl)',
            color: 'var(--foreground)',
            lineHeight: '1.3',
          }}
        >
          License pools
        </h1>
        <p
          style={{
            fontFamily: 'var(--font-family-regular)',
            fontSize: 'var(--text-base)',
            color: 'var(--muted-foreground)',
            lineHeight: '1.5',
          }}
        >
          Organize and manage your licenses by creating separate pools for different teams or departments.{' '}
          <a href="#" style={{ color: 'var(--brand)', textDecoration: 'underline' }}>
            Learn more
          </a>
        </p>
      </div>

      {/* Actions and Search */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="flex items-center gap-1 px-3 py-[8.5px] rounded transition-colors"
            style={{
              backgroundColor: 'var(--brand)',
              color: 'var(--background)',
              fontFamily: 'var(--font-family-bold)',
              fontSize: 'var(--text-sm)',
              lineHeight: '1.3',
            }}
          >
            <Plus className="w-4 h-4" />
            Create license pool
          </button>
          <button
            className="flex items-center gap-1 px-3 py-[8.5px] rounded transition-colors"
            style={{
              border: '1px solid var(--brand)',
              color: 'var(--brand)',
              backgroundColor: 'transparent',
              fontFamily: 'var(--font-family-bold)',
              fontSize: 'var(--text-sm)',
              lineHeight: '1.3',
            }}
          >
            <Package className="w-4 h-4" />
            Import org chart
          </button>
        </div>

        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: 'var(--placeholder)' }} />
          <Input
            placeholder="Search for license pool"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 border-[color:var(--color-border-strong)] font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] placeholder-[color:var(--color-placeholder)]"
          />
        </div>
      </div>

      {/* License Pools */}
      <div className="space-y-6">
        {filteredPools.map((pool) => (
          <PoolCard
            key={pool.id}
            pool={pool}
            onAllocateClick={handleAllocateClick}
            effectiveAddOnInventory={addOnInventory}
            scenarioLicenseStats={scenarioLicenseStats}
          />
        ))}
      </div>

      {/* Empty State */}
      {filteredPools.length === 0 && (
        <div className="text-center py-12">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1516880711640-ef7db81be3e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc1NTQ3NTQ2M3ww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="No pools found"
            className="mx-auto w-64 h-40 object-cover rounded-lg mb-4"
          />
          <h3
            style={{
              fontFamily: 'var(--font-family-bold)',
              fontSize: 'var(--text-lg)',
              color: 'var(--foreground)',
              lineHeight: '1.3',
            }}
          >
            No license pools found
          </h3>
          <p
            className="mb-4"
            style={{
              fontFamily: 'var(--font-family-regular)',
              fontSize: 'var(--text-base)',
              color: 'var(--muted-foreground)',
              lineHeight: '1.5',
            }}
          >
            {searchTerm ? 'Try adjusting your search criteria.' : 'Create your first license pool to get started.'}
          </p>
        </div>
      )}

      {/* Create License Pool Modal */}
      <CreateLicensePoolModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreate={handleCreatePool}
      />

      {/* Allocation Modal */}
      {allocationModalData && (
        <AllocationModal
          isOpen={isAllocationModalOpen}
          onClose={() => { setIsAllocationModalOpen(false); setAllocationModalData(null); }}
          onAllocate={handleAllocate}
          licenseType={allocationModalData.licenseType.name}
          availableInDefault={allocationModalData.availableInDefault}
          poolName={allocationModalData.poolName}
        />
      )}
    </div>
  );
}