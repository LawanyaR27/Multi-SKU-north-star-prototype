import { useState, useMemo, useRef, useEffect } from 'react';
import { Search, Plus, ChevronDown, Shield, Ticket, MoreHorizontal, FileText, X, Check, AlertTriangle, Lock, Users, BookOpen, BarChart3, Settings } from 'lucide-react';
import { Input } from './ui/input';
import { mockUsers, User } from '../data/mockTeams';

// ── Types ─────────────────────────────────────────────────────────────

type RoleName = 'Organization Admin' | 'License Manager' | 'Group Leader' | 'Curator' | 'Reporter';

interface RoleUser {
  id: string;
  name: string;
  email: string;
  initials: string;
  role: RoleName;
  license: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null;
  status: 'active' | 'inactive';
  permissions: number;
}

// ── Role colors ───────────────────────────────────────────────────────

const ROLE_COLORS: Record<RoleName, { bg: string; text: string; dot: string }> = {
  'Organization Admin': { bg: 'var(--brand)', text: '#ffffff', dot: 'var(--brand)' },
  'License Manager': { bg: '#DCFCE7', text: '#166534', dot: '#22c55e' },
  'Group Leader': { bg: '#DBEAFE', text: '#1E40AF', dot: '#3B82F6' },
  'Curator': { bg: '#F3E8FF', text: '#6B21A8', dot: '#A855F7' },
  'Reporter': { bg: '#E0F2FE', text: '#075985', dot: '#0EA5E9' },
};

// ── Permissions data ──────────────────────────────────────────────────

interface PermissionItem {
  label: string;
  description: string;
  view: boolean | null; // null = not applicable
  edit: boolean | null;
}

interface PermissionModule {
  key: string;
  label: string;
  icon: 'users' | 'ticket' | 'book' | 'chart' | 'settings';
  permissions: PermissionItem[];
  requiresLicense?: boolean;
}

const DEFAULT_PERMISSIONS: PermissionModule[] = [
  {
    key: 'user-management',
    label: 'User management',
    icon: 'users',
    permissions: [
      { label: 'Add users', description: 'Add or invite new users to the organization or specific groups', view: null, edit: true },
      { label: 'Remove users', description: 'Remove users from the organization', view: null, edit: true },
      { label: 'Deactivate users', description: 'Deactivate user accounts to revoke access without deletion', view: null, edit: true },
      { label: 'Manage groups', description: 'Create, edit, delete groups and manage group membership', view: true, edit: true },
      { label: 'Manage pools', description: 'View or manage license pool configuration and user assignment to pools', view: true, edit: true },
    ],
  },
  {
    key: 'license-management',
    label: 'License management',
    icon: 'ticket',
    permissions: [
      { label: 'Assign license', description: 'Assign, revoke, and change license types for users', view: null, edit: true },
      { label: 'Manage license pool', description: 'Create, edit, and configure license pool allocation and budgets', view: true, edit: true },
      { label: 'Approve license request', description: 'View and approve or reject license requests submitted by users', view: true, edit: true },
    ],
  },
  {
    key: 'content-management',
    label: 'Content management',
    icon: 'book',
    requiresLicense: true,
    permissions: [
      { label: 'All courses', description: 'View or manage the full course catalog', view: true, edit: true },
      { label: 'Custom courses', description: 'Create, edit, and publish custom courses', view: true, edit: true },
      { label: 'Imported courses', description: 'Import and manage external courses', view: true, edit: true },
      { label: 'Learning paths', description: 'Create and manage learning paths', view: true, edit: true },
      { label: 'Assessments', description: 'Create and manage assessments', view: true, edit: true },
    ],
  },
  {
    key: 'insights-reporting',
    label: 'Insights & Reporting',
    icon: 'chart',
    permissions: [
      { label: 'Skill insights', description: 'View skill gap analysis and skill adoption data', view: true, edit: null },
      { label: 'User adoption', description: 'View user adoption metrics and funnel analysis', view: true, edit: null },
      { label: 'User activity', description: 'View individual user activity and engagement data', view: true, edit: null },
      { label: 'Course insights', description: 'View course performance and completion rates', view: true, edit: null },
      { label: 'Data exports', description: 'Generate and download data export reports', view: true, edit: true },
    ],
  },
  {
    key: 'account-settings',
    label: 'Account & Settings',
    icon: 'settings',
    permissions: [
      { label: 'Billing', description: 'View or manage billing, invoices, and payment settings', view: true, edit: true },
      { label: 'SSO & SCIM', description: 'Configure single sign-on and user provisioning', view: true, edit: true },
      { label: 'Customize appearance', description: 'Customize branding, colors, and portal appearance', view: true, edit: true },
      { label: 'APIs & Integrations', description: 'Manage API keys and third-party integrations', view: true, edit: true },
    ],
  },
];

function getPermissionCount(modules: PermissionModule[], hasLicense: boolean): number {
  let count = 0;
  for (const mod of modules) {
    if (mod.requiresLicense && !hasLicense) continue;
    for (const p of mod.permissions) {
      if (p.view) count++;
      if (p.edit) count++;
    }
  }
  return count;
}

// ── Mock role users (from existing mockUsers) ─────────────────────────

const INITIAL_ROLE_USERS: RoleUser[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice.johnson@company.com', initials: 'AJ', role: 'Organization Admin', license: 'Enterprise', status: 'active', permissions: 22 },
  { id: '5', name: 'Ethan Hunt', email: 'ethan.hunt@company.com', initials: 'EH', role: 'Organization Admin', license: 'Enterprise', status: 'active', permissions: 22 },
  { id: '11', name: 'Kevin Hart', email: 'kevin.hart@company.com', initials: 'KH', role: 'Organization Admin', license: null, status: 'active', permissions: 17 },
  { id: '13', name: 'Michael Jordan', email: 'michael.jordan@company.com', initials: 'MJ', role: 'License Manager', license: 'Enterprise', status: 'active', permissions: 22 },
  { id: '2', name: 'Bob Smith', email: 'bob.smith@company.com', initials: 'BS', role: 'License Manager', license: 'AI Readiness', status: 'active', permissions: 22 },
  { id: '17', name: 'Quinn Fabray', email: 'quinn.fabray@company.com', initials: 'QF', role: 'License Manager', license: 'Enterprise', status: 'active', permissions: 22 },
  { id: '26', name: 'Zoe Barnes', email: 'zoe.barnes@company.com', initials: 'ZB', role: 'Group Leader', license: 'AI Readiness', status: 'active', permissions: 22 },
  { id: '3', name: 'Charlie Brown', email: 'charlie.brown@company.com', initials: 'CB', role: 'Group Leader', license: 'AI Growth', status: 'active', permissions: 22 },
  { id: '8', name: 'Hannah Montana', email: 'hannah.montana@company.com', initials: 'HM', role: 'Group Leader', license: 'Enterprise', status: 'active', permissions: 22 },
  { id: '23', name: 'Wanda Maximoff', email: 'wanda.maximoff@company.com', initials: 'WM', role: 'Group Leader', license: null, status: 'active', permissions: 17 },
  { id: '15', name: 'Oscar Wilde', email: 'oscar.wilde@company.com', initials: 'OW', role: 'Curator', license: 'Enterprise', status: 'active', permissions: 22 },
  { id: '27', name: 'Adam Smith', email: 'adam.smith@company.com', initials: 'AS', role: 'Curator', license: 'AI Growth', status: 'active', permissions: 22 },
  { id: '7', name: 'George Washington', email: 'george.washington@company.com', initials: 'GW', role: 'Reporter', license: 'AI Readiness', status: 'active', permissions: 22 },
  { id: '4', name: 'Diana Prince', email: 'diana.prince@company.com', initials: 'DP', role: 'Reporter', license: 'AI Growth', status: 'active', permissions: 22 },
  { id: '12', name: 'Luna Lovegood', email: 'luna.lovegood@company.com', initials: 'LL', role: 'Reporter', license: 'Enterprise', status: 'inactive', permissions: 22 },
];

// ── Confirmation Modal ────────────────────────────────────────────────

function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel,
  variant = 'warning',
}: {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmLabel: string;
  variant?: 'warning' | 'destructive';
}) {
  if (!isOpen) return null;
  const isDestructive = variant === 'destructive';
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="w-[440px] rounded-[12px] p-[32px]" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border-strong)' }}>
        <div className="flex flex-col items-center text-center gap-[16px]">
          <div className="w-[48px] h-[48px] rounded-full flex items-center justify-center" style={{ backgroundColor: isDestructive ? 'var(--destructive-light)' : 'var(--warning-light)' }}>
            <AlertTriangle className="w-[24px] h-[24px]" style={{ color: isDestructive ? 'var(--destructive)' : 'var(--warning)' }} />
          </div>
          <h3 style={{ fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-lg)', color: 'var(--foreground)' }}>{title}</h3>
          <p style={{ fontFamily: 'var(--font-family-regular)', fontSize: 'var(--text-sm)', color: 'var(--muted-foreground)', lineHeight: '1.5' }}>{description}</p>
          <div className="flex gap-[12px] w-full mt-[8px]">
            <button
              onClick={onClose}
              className="flex-1 py-[10px] rounded-[6px] transition-colors"
              style={{ border: '1px solid var(--border-strong)', fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-sm)', color: 'var(--foreground)' }}
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 py-[10px] rounded-[6px] transition-colors"
              style={{ backgroundColor: isDestructive ? 'var(--destructive)' : 'var(--warning)', color: '#ffffff', fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-sm)' }}
            >
              {confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Module icon helper ────────────────────────────────────────────────

function ModuleIcon({ icon, size = 16 }: { icon: string; size?: number }) {
  const style = { width: size, height: size };
  switch (icon) {
    case 'users': return <Users style={style} />;
    case 'ticket': return <Ticket style={style} />;
    case 'book': return <BookOpen style={style} />;
    case 'chart': return <BarChart3 style={style} />;
    case 'settings': return <Settings style={style} />;
    default: return null;
  }
}

// ── Edit Permissions Modal ────────────────────────────────────────────

function EditPermissionsModal({
  isOpen,
  onClose,
  user,
  onSave,
}: {
  isOpen: boolean;
  onClose: () => void;
  user: RoleUser | null;
  onSave: (userId: string, permCount: number) => void;
}) {
  const [activeModule, setActiveModule] = useState('user-management');
  const [permState, setPermState] = useState<Record<string, Record<string, { view: boolean; edit: boolean }>>>({});

  // Initialize perm state when modal opens
  useEffect(() => {
    if (isOpen && user) {
      const state: Record<string, Record<string, { view: boolean; edit: boolean }>> = {};
      for (const mod of DEFAULT_PERMISSIONS) {
        state[mod.key] = {};
        for (const p of mod.permissions) {
          state[mod.key][p.label] = {
            view: p.view === true,
            edit: p.edit === true,
          };
        }
      }
      setPermState(state);
      setActiveModule('user-management');
    }
  }, [isOpen, user?.id]);

  if (!isOpen || !user) return null;

  const hasLicense = user.license !== null;

  const togglePerm = (moduleKey: string, permLabel: string, field: 'view' | 'edit') => {
    setPermState(prev => ({
      ...prev,
      [moduleKey]: {
        ...prev[moduleKey],
        [permLabel]: {
          ...prev[moduleKey][permLabel],
          [field]: !prev[moduleKey][permLabel][field],
        },
      },
    }));
  };

  // Count enabled
  let enabledCount = 0;
  for (const mod of DEFAULT_PERMISSIONS) {
    if (mod.requiresLicense && !hasLicense) continue;
    const modState = permState[mod.key];
    if (!modState) continue;
    for (const p of mod.permissions) {
      if (modState[p.label]?.view) enabledCount++;
      if (modState[p.label]?.edit) enabledCount++;
    }
  }

  const currentModule = DEFAULT_PERMISSIONS.find(m => m.key === activeModule);
  const isDisabledModule = currentModule?.requiresLicense && !hasLicense;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div
        className="w-[900px] rounded-[12px] overflow-hidden flex flex-col"
        style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border-strong)', maxHeight: '85vh' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-[24px] py-[20px]" style={{ borderBottom: '1px solid var(--border-strong)' }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-lg)', color: 'var(--foreground)' }}>Edit Permissions</h2>
            <p style={{ fontFamily: 'var(--font-family-regular)', fontSize: 'var(--text-sm)', color: 'var(--muted-foreground)', marginTop: '4px' }}>
              {user.name} &middot; {user.role}{!hasLicense ? ' \u00b7 No license' : ''}
            </p>
          </div>
          <button onClick={onClose} className="p-[4px] rounded hover:bg-[color:var(--color-surface)] transition-colors">
            <X className="w-[20px] h-[20px]" style={{ color: 'var(--muted-foreground)' }} />
          </button>
        </div>

        {/* Body */}
        <div className="flex flex-1 overflow-hidden">
          {/* Left sidebar */}
          <div className="w-[240px] shrink-0 py-[12px] overflow-y-auto" style={{ backgroundColor: 'var(--surface)', borderRight: '1px solid var(--border-strong)' }}>
            {DEFAULT_PERMISSIONS.map(mod => {
              const isLocked = mod.requiresLicense && !hasLicense;
              const modPerms = permState[mod.key];
              let modCount = 0;
              if (!isLocked && modPerms) {
                for (const p of mod.permissions) {
                  if (modPerms[p.label]?.view) modCount++;
                  if (modPerms[p.label]?.edit) modCount++;
                }
              }
              const isActive = activeModule === mod.key;
              return (
                <button
                  key={mod.key}
                  onClick={() => !isLocked ? setActiveModule(mod.key) : setActiveModule(mod.key)}
                  className="w-full flex items-center gap-[10px] px-[16px] py-[10px] text-left transition-colors"
                  style={{
                    borderLeft: isActive ? '3px solid var(--brand)' : '3px solid transparent',
                    backgroundColor: isActive ? 'var(--card)' : 'transparent',
                    opacity: isLocked ? 0.4 : 1,
                  }}
                >
                  <ModuleIcon icon={mod.icon} />
                  <span style={{
                    fontFamily: isActive ? 'var(--font-family-bold)' : 'var(--font-family-regular)',
                    fontSize: 'var(--text-sm)',
                    color: isActive ? 'var(--brand)' : 'var(--foreground)',
                    flex: 1,
                  }}>
                    {mod.label}
                  </span>
                  {isLocked ? (
                    <Lock className="w-[14px] h-[14px]" style={{ color: 'var(--muted-foreground)' }} />
                  ) : (
                    <span
                      className="w-[22px] h-[22px] rounded-full flex items-center justify-center"
                      style={{ backgroundColor: 'var(--brand)', color: '#ffffff', fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-xs)' }}
                    >
                      {modCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right content */}
          <div className="flex-1 overflow-y-auto p-[24px]">
            {isDisabledModule ? (
              <div className="rounded-[8px] p-[16px] flex gap-[12px]" style={{ backgroundColor: 'var(--warning-light)', border: '1px solid var(--warning-border)' }}>
                <Lock className="w-[20px] h-[20px] shrink-0 mt-[2px]" style={{ color: 'var(--warning-text)' }} />
                <div>
                  <p style={{ fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-sm)', color: 'var(--warning-foreground)' }}>License required</p>
                  <p style={{ fontFamily: 'var(--font-family-regular)', fontSize: 'var(--text-sm)', color: 'var(--warning-text-light)', lineHeight: '1.5', marginTop: '4px' }}>
                    This user does not have a license. Content management permissions are only available to users with an active license. Assign a license to enable these permissions.
                  </p>
                </div>
              </div>
            ) : currentModule ? (
              <div>
                {/* Column headers */}
                <div className="flex items-center px-[0px] pb-[12px] mb-[4px]" style={{ borderBottom: '1px solid var(--border-strong)' }}>
                  <span className="flex-1" style={{ fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-xs)', color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Feature</span>
                  <span className="w-[80px] text-center" style={{ fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-xs)', color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>View</span>
                  <span className="w-[80px] text-center" style={{ fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-xs)', color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Edit</span>
                </div>

                {currentModule.permissions.map(p => {
                  const ps = permState[currentModule.key]?.[p.label] || { view: false, edit: false };
                  return (
                    <div key={p.label} className="flex items-center py-[14px]" style={{ borderBottom: '1px solid var(--border)' }}>
                      <div className="flex-1">
                        <p style={{ fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-sm)', color: 'var(--foreground)' }}>{p.label}</p>
                        <p style={{ fontFamily: 'var(--font-family-regular)', fontSize: 'var(--text-xs)', color: 'var(--muted-foreground)', lineHeight: '1.4', marginTop: '2px' }}>{p.description}</p>
                      </div>
                      <div className="w-[80px] flex justify-center">
                        {p.view !== null ? (
                          <button
                            onClick={() => togglePerm(currentModule.key, p.label, 'view')}
                            className="w-[20px] h-[20px] rounded-[4px] flex items-center justify-center transition-colors"
                            style={{
                              backgroundColor: ps.view ? 'var(--brand)' : 'transparent',
                              border: ps.view ? 'none' : '2px solid var(--border-strong)',
                            }}
                          >
                            {ps.view && <Check className="w-[14px] h-[14px]" style={{ color: '#ffffff' }} />}
                          </button>
                        ) : (
                          <span style={{ color: 'var(--muted-foreground)', fontSize: 'var(--text-sm)' }}>&mdash;</span>
                        )}
                      </div>
                      <div className="w-[80px] flex justify-center">
                        {p.edit !== null ? (
                          <button
                            onClick={() => togglePerm(currentModule.key, p.label, 'edit')}
                            className="w-[20px] h-[20px] rounded-[4px] flex items-center justify-center transition-colors"
                            style={{
                              backgroundColor: ps.edit ? 'var(--brand)' : 'transparent',
                              border: ps.edit ? 'none' : '2px solid var(--border-strong)',
                            }}
                          >
                            {ps.edit && <Check className="w-[14px] h-[14px]" style={{ color: '#ffffff' }} />}
                          </button>
                        ) : (
                          <span style={{ color: 'var(--muted-foreground)', fontSize: 'var(--text-sm)' }}>&mdash;</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : null}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-[24px] py-[16px]" style={{ borderTop: '1px solid var(--border-strong)' }}>
          <span style={{ fontFamily: 'var(--font-family-regular)', fontSize: 'var(--text-sm)', color: 'var(--muted-foreground)' }}>
            {enabledCount} permissions enabled
          </span>
          <div className="flex gap-[12px]">
            <button
              onClick={onClose}
              className="px-[20px] py-[9px] rounded-[6px] transition-colors"
              style={{ border: '1px solid var(--border-strong)', fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-sm)', color: 'var(--foreground)' }}
            >
              Cancel
            </button>
            <button
              onClick={() => { onSave(user.id, enabledCount); onClose(); }}
              className="px-[20px] py-[9px] rounded-[6px] transition-colors"
              style={{ backgroundColor: 'var(--brand)', color: '#ffffff', fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-sm)' }}
            >
              Save changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Add Role Modal ────────────────────────────────────────────────────

function AddRoleModal({
  isOpen,
  onClose,
  onAdd,
  existingUserIds,
}: {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (user: RoleUser) => void;
  existingUserIds: Set<string>;
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedRole, setSelectedRole] = useState<RoleName | null>(null);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);

  const availableUsers = useMemo(() => {
    return mockUsers.filter(u =>
      !existingUserIds.has(u.id) &&
      (u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase()))
    ).slice(0, 8);
  }, [searchTerm, existingUserIds]);

  const handleAdd = () => {
    if (!selectedUser || !selectedRole) return;
    const hasLicense = selectedUser.license !== null;
    onAdd({
      id: selectedUser.id,
      name: selectedUser.name,
      email: selectedUser.email,
      initials: selectedUser.initials,
      role: selectedRole,
      license: selectedUser.license || null,
      status: 'active',
      permissions: getPermissionCount(DEFAULT_PERMISSIONS, hasLicense),
    });
    setSearchTerm('');
    setSelectedUser(null);
    setSelectedRole(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="w-[480px] rounded-[12px]" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border-strong)' }}>
        {/* Header */}
        <div className="flex items-center justify-between px-[24px] py-[20px]" style={{ borderBottom: '1px solid var(--border-strong)' }}>
          <h2 style={{ fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-lg)', color: 'var(--foreground)' }}>Add role</h2>
          <button onClick={onClose} className="p-[4px] rounded hover:bg-[color:var(--color-surface)]">
            <X className="w-[20px] h-[20px]" style={{ color: 'var(--muted-foreground)' }} />
          </button>
        </div>

        {/* Body */}
        <div className="px-[24px] py-[20px] space-y-[16px]">
          {/* Search user */}
          <div>
            <label style={{ fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-sm)', color: 'var(--foreground)', display: 'block', marginBottom: '6px' }}>Search user</label>
            <div className="relative">
              <Search className="absolute left-[10px] top-1/2 -translate-y-1/2 w-[16px] h-[16px]" style={{ color: 'var(--placeholder)' }} />
              <input
                value={selectedUser ? selectedUser.name : searchTerm}
                onChange={e => { setSearchTerm(e.target.value); setSelectedUser(null); setShowUserDropdown(true); }}
                onFocus={() => setShowUserDropdown(true)}
                placeholder="Search by name or email..."
                className="w-full pl-[34px] pr-[12px] py-[9px] rounded-[6px]"
                style={{ border: '1px solid var(--border-strong)', fontFamily: 'var(--font-family-regular)', fontSize: 'var(--text-sm)', color: 'var(--foreground)', backgroundColor: 'var(--card)', outline: 'none' }}
              />
              {showUserDropdown && searchTerm && !selectedUser && availableUsers.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-[4px] rounded-[8px] overflow-hidden z-10 max-h-[240px] overflow-y-auto" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border-strong)', boxShadow: '0 4px 12px var(--shadow-color)' }}>
                  {availableUsers.map(u => (
                    <button
                      key={u.id}
                      onClick={() => { setSelectedUser(u); setShowUserDropdown(false); setSearchTerm(''); }}
                      className="w-full flex items-center gap-[10px] px-[12px] py-[8px] text-left hover:bg-[color:var(--color-surface)] transition-colors"
                    >
                      <div className="w-[32px] h-[32px] rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: 'var(--brand)', color: '#ffffff', fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-xs)' }}>
                        {u.initials}
                      </div>
                      <div>
                        <p style={{ fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-sm)', color: 'var(--foreground)' }}>{u.name}</p>
                        <p style={{ fontFamily: 'var(--font-family-regular)', fontSize: 'var(--text-xs)', color: 'var(--muted-foreground)' }}>{u.email}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Assign role */}
          <div>
            <label style={{ fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-sm)', color: 'var(--foreground)', display: 'block', marginBottom: '6px' }}>Assign role</label>
            <div className="relative">
              <button
                onClick={() => setShowRoleDropdown(!showRoleDropdown)}
                className="w-full flex items-center justify-between px-[12px] py-[9px] rounded-[6px]"
                style={{ border: '1px solid var(--border-strong)', fontFamily: 'var(--font-family-regular)', fontSize: 'var(--text-sm)', color: selectedRole ? 'var(--foreground)' : 'var(--placeholder)', backgroundColor: 'var(--card)' }}
              >
                {selectedRole || 'Select a role...'}
                <ChevronDown className="w-[16px] h-[16px]" style={{ color: 'var(--muted-foreground)' }} />
              </button>
              {showRoleDropdown && (
                <div className="absolute top-full left-0 right-0 mt-[4px] rounded-[8px] overflow-hidden z-10" style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border-strong)', boxShadow: '0 4px 12px var(--shadow-color)' }}>
                  {(Object.keys(ROLE_COLORS) as RoleName[]).map(role => (
                    <button
                      key={role}
                      onClick={() => { setSelectedRole(role); setShowRoleDropdown(false); }}
                      className="w-full flex items-center gap-[10px] px-[12px] py-[8px] text-left hover:bg-[color:var(--color-surface)] transition-colors"
                    >
                      <div className="w-[8px] h-[8px] rounded-full" style={{ backgroundColor: ROLE_COLORS[role].dot }} />
                      <span style={{ fontFamily: 'var(--font-family-regular)', fontSize: 'var(--text-sm)', color: 'var(--foreground)' }}>{role}</span>
                      {selectedRole === role && <Check className="w-[14px] h-[14px] ml-auto" style={{ color: 'var(--brand)' }} />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-[12px] px-[24px] py-[16px]" style={{ borderTop: '1px solid var(--border-strong)' }}>
          <button
            onClick={onClose}
            className="px-[20px] py-[9px] rounded-[6px] transition-colors"
            style={{ border: '1px solid var(--border-strong)', fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-sm)', color: 'var(--foreground)' }}
          >
            Cancel
          </button>
          <button
            onClick={handleAdd}
            disabled={!selectedUser || !selectedRole}
            className="px-[20px] py-[9px] rounded-[6px] transition-colors"
            style={{
              backgroundColor: selectedUser && selectedRole ? 'var(--brand)' : 'var(--muted)',
              color: selectedUser && selectedRole ? '#ffffff' : 'var(--muted-foreground)',
              fontFamily: 'var(--font-family-bold)',
              fontSize: 'var(--text-sm)',
              cursor: selectedUser && selectedRole ? 'pointer' : 'not-allowed',
            }}
          >
            Add & configure permissions
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Dropdown wrapper (click outside) ──────────────────────────────────

function Dropdown({ isOpen, onClose, children, align = 'left' }: { isOpen: boolean; onClose: () => void; children: React.ReactNode; align?: 'left' | 'right' }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [isOpen, onClose]);

  if (!isOpen) return null;
  return (
    <div
      ref={ref}
      className="absolute top-full mt-[4px] z-20 rounded-[8px] py-[4px] min-w-[200px]"
      style={{
        backgroundColor: 'var(--card)',
        border: '1px solid var(--border-strong)',
        boxShadow: '0 4px 16px var(--shadow-color)',
        ...(align === 'right' ? { right: 0 } : { left: 0 }),
      }}
    >
      {children}
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────

export function RolesPermissions() {
  const [users, setUsers] = useState<RoleUser[]>(INITIAL_ROLE_USERS);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<RoleName | null>(null);
  const [licenseFilter, setLicenseFilter] = useState<string | null>(null);
  const [showRoleFilter, setShowRoleFilter] = useState(false);
  const [showLicenseFilter, setShowLicenseFilter] = useState(false);
  const [openRoleDropdown, setOpenRoleDropdown] = useState<string | null>(null);
  const [openLicenseDropdown, setOpenLicenseDropdown] = useState<string | null>(null);
  const [openActionsDropdown, setOpenActionsDropdown] = useState<string | null>(null);

  // Modals
  const [isAddRoleOpen, setIsAddRoleOpen] = useState(false);
  const [editPermUser, setEditPermUser] = useState<RoleUser | null>(null);
  const [confirmModal, setConfirmModal] = useState<{
    type: 'change-role' | 'remove-license' | 'assign-license' | 'remove-from-role';
    user: RoleUser;
    newRole?: RoleName;
    newLicense?: string;
  } | null>(null);

  const filteredUsers = useMemo(() => {
    return users.filter(u => {
      if (searchTerm && !u.name.toLowerCase().includes(searchTerm.toLowerCase()) && !u.email.toLowerCase().includes(searchTerm.toLowerCase())) return false;
      if (roleFilter && u.role !== roleFilter) return false;
      if (licenseFilter === 'none' && u.license !== null) return false;
      if (licenseFilter && licenseFilter !== 'none' && u.license !== licenseFilter) return false;
      return true;
    });
  }, [users, searchTerm, roleFilter, licenseFilter]);

  const stats = useMemo(() => {
    const rolesInUse = new Set(users.map(u => u.role)).size;
    const licenseFree = users.filter(u => u.license === null).length;
    return { total: users.length, rolesInUse, licenseFree };
  }, [users]);

  const existingUserIds = useMemo(() => new Set(users.map(u => u.id)), [users]);

  const handleChangeRole = (user: RoleUser, newRole: RoleName) => {
    setOpenRoleDropdown(null);
    if (newRole === user.role) return;
    setConfirmModal({ type: 'change-role', user, newRole });
  };

  const handleChangeLicense = (user: RoleUser, newLicense: string) => {
    setOpenLicenseDropdown(null);
    if (newLicense === 'none' && user.license === null) return;
    if (newLicense === user.license) return;
    if (newLicense === 'none') {
      setConfirmModal({ type: 'remove-license', user });
    } else {
      setConfirmModal({ type: 'assign-license', user, newLicense });
    }
  };

  const handleRemoveFromRole = (user: RoleUser) => {
    setOpenActionsDropdown(null);
    setConfirmModal({ type: 'remove-from-role', user });
  };

  const handleConfirm = () => {
    if (!confirmModal) return;
    const { type, user } = confirmModal;
    if (type === 'change-role' && confirmModal.newRole) {
      setUsers(prev => prev.map(u => u.id === user.id ? { ...u, role: confirmModal.newRole! } : u));
    } else if (type === 'remove-license') {
      setUsers(prev => prev.map(u => u.id === user.id ? { ...u, license: null, permissions: 17 } : u));
    } else if (type === 'assign-license' && confirmModal.newLicense) {
      const lic = confirmModal.newLicense as RoleUser['license'];
      setUsers(prev => prev.map(u => u.id === user.id ? { ...u, license: lic, permissions: 22 } : u));
    } else if (type === 'remove-from-role') {
      setUsers(prev => prev.filter(u => u.id !== user.id));
    }
    setConfirmModal(null);
  };

  const getConfirmProps = () => {
    if (!confirmModal) return { title: '', description: '', confirmLabel: '', variant: 'warning' as const };
    const { type, user } = confirmModal;
    switch (type) {
      case 'change-role':
        return {
          title: 'Change role?',
          description: `Changing ${user.name}'s role from ${user.role} to ${confirmModal.newRole} will reset their permissions to the default ${confirmModal.newRole} permissions. Any custom permission changes will be lost.`,
          confirmLabel: 'Change role',
          variant: 'warning' as const,
        };
      case 'remove-license':
        return {
          title: 'Remove license?',
          description: `Removing the license from ${user.name} will revoke their access to content management features. Their content permissions will be disabled. This action can be reversed by assigning a new license.`,
          confirmLabel: 'Remove license',
          variant: 'warning' as const,
        };
      case 'assign-license':
        return {
          title: 'Assign license?',
          description: `Assigning a ${confirmModal.newLicense} license to ${user.name} will enable content management permissions and consume a license seat. Do you want to proceed?`,
          confirmLabel: 'Assign license',
          variant: 'warning' as const,
        };
      case 'remove-from-role':
        return {
          title: 'Remove from role?',
          description: `This will remove ${user.name} from the ${user.role} role and revoke all associated permissions. This action cannot be undone.`,
          confirmLabel: 'Remove from role',
          variant: 'destructive' as const,
        };
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-[24px] px-[32px] py-[21px]">
      {/* Page header */}
      <div className="flex items-start justify-between">
        <div className="space-y-[6px]">
          <h1 style={{ fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-4xl)', color: 'var(--foreground)', lineHeight: '1.3' }}>
            Roles & Permissions
          </h1>
          <p style={{ fontFamily: 'var(--font-family-regular)', fontSize: 'var(--text-base)', color: 'var(--muted-foreground)', lineHeight: '1.5', maxWidth: '640px' }}>
            Manage who can do what across your organization. Assign system roles to control access to admin tools, content, licenses, and reporting.
          </p>
        </div>
        <button
          onClick={() => setIsAddRoleOpen(true)}
          className="flex items-center gap-[6px] px-[16px] py-[9px] rounded-[6px] transition-colors shrink-0"
          style={{ backgroundColor: 'var(--brand)', color: '#ffffff', fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-sm)' }}
        >
          <Plus className="w-[16px] h-[16px]" />
          Add role
        </button>
      </div>

      {/* Search + filters */}
      <div className="flex items-center gap-[12px]">
        <div className="relative flex-1 max-w-[320px]">
          <Search className="absolute left-[10px] top-1/2 -translate-y-1/2 w-[16px] h-[16px]" style={{ color: 'var(--placeholder)' }} />
          <Input
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search by name or email..."
            className="pl-9 border-[color:var(--color-border-strong)] font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] placeholder-[color:var(--color-placeholder)]"
          />
        </div>
        <div className="relative">
          <button
            onClick={() => { setShowRoleFilter(!showRoleFilter); setShowLicenseFilter(false); }}
            className="flex items-center gap-[6px] px-[12px] py-[8px] rounded-[6px] transition-colors"
            style={{ border: '1px solid var(--border-strong)', fontFamily: 'var(--font-family-regular)', fontSize: 'var(--text-sm)', color: roleFilter ? 'var(--brand)' : 'var(--foreground)', backgroundColor: roleFilter ? 'var(--brand-light)' : 'var(--card)' }}
          >
            <Shield className="w-[14px] h-[14px]" />
            {roleFilter || 'Filter by role'}
            <ChevronDown className="w-[14px] h-[14px]" />
          </button>
          <Dropdown isOpen={showRoleFilter} onClose={() => setShowRoleFilter(false)}>
            <button
              onClick={() => { setRoleFilter(null); setShowRoleFilter(false); }}
              className="w-full px-[12px] py-[8px] text-left hover:bg-[color:var(--color-surface)] transition-colors"
              style={{ fontFamily: 'var(--font-family-regular)', fontSize: 'var(--text-sm)', color: 'var(--foreground)' }}
            >
              All roles
            </button>
            {(Object.keys(ROLE_COLORS) as RoleName[]).map(role => (
              <button
                key={role}
                onClick={() => { setRoleFilter(role); setShowRoleFilter(false); }}
                className="w-full flex items-center gap-[8px] px-[12px] py-[8px] text-left hover:bg-[color:var(--color-surface)] transition-colors"
                style={{ fontFamily: 'var(--font-family-regular)', fontSize: 'var(--text-sm)', color: 'var(--foreground)' }}
              >
                <div className="w-[8px] h-[8px] rounded-full" style={{ backgroundColor: ROLE_COLORS[role].dot }} />
                {role}
                {roleFilter === role && <Check className="w-[14px] h-[14px] ml-auto" style={{ color: 'var(--brand)' }} />}
              </button>
            ))}
          </Dropdown>
        </div>
        <div className="relative">
          <button
            onClick={() => { setShowLicenseFilter(!showLicenseFilter); setShowRoleFilter(false); }}
            className="flex items-center gap-[6px] px-[12px] py-[8px] rounded-[6px] transition-colors"
            style={{ border: '1px solid var(--border-strong)', fontFamily: 'var(--font-family-regular)', fontSize: 'var(--text-sm)', color: licenseFilter ? 'var(--brand)' : 'var(--foreground)', backgroundColor: licenseFilter ? 'var(--brand-light)' : 'var(--card)' }}
          >
            <Ticket className="w-[14px] h-[14px]" />
            {licenseFilter === 'none' ? 'No license' : licenseFilter || 'Filter by license'}
            <ChevronDown className="w-[14px] h-[14px]" />
          </button>
          <Dropdown isOpen={showLicenseFilter} onClose={() => setShowLicenseFilter(false)}>
            <button onClick={() => { setLicenseFilter(null); setShowLicenseFilter(false); }} className="w-full px-[12px] py-[8px] text-left hover:bg-[color:var(--color-surface)] transition-colors" style={{ fontFamily: 'var(--font-family-regular)', fontSize: 'var(--text-sm)', color: 'var(--foreground)' }}>All licenses</button>
            {['Enterprise', 'AI Readiness', 'AI Growth', 'none'].map(lic => (
              <button key={lic} onClick={() => { setLicenseFilter(lic); setShowLicenseFilter(false); }} className="w-full flex items-center gap-[8px] px-[12px] py-[8px] text-left hover:bg-[color:var(--color-surface)] transition-colors" style={{ fontFamily: 'var(--font-family-regular)', fontSize: 'var(--text-sm)', color: 'var(--foreground)' }}>
                {lic === 'none' ? 'No license' : lic}
                {licenseFilter === lic && <Check className="w-[14px] h-[14px] ml-auto" style={{ color: 'var(--brand)' }} />}
              </button>
            ))}
          </Dropdown>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-[8px] overflow-hidden" style={{ border: '1px solid var(--border-strong)' }}>
        {/* Table header */}
        <div className="flex items-center px-[20px] py-[12px]" style={{ backgroundColor: 'var(--surface)', borderBottom: '1px solid var(--border-strong)' }}>
          <div className="w-[280px] shrink-0" style={{ fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-xs)', color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Name</div>
          <div className="w-[180px] shrink-0" style={{ fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-xs)', color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Role</div>
          <div className="w-[160px] shrink-0" style={{ fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-xs)', color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>License type</div>
          <div className="w-[110px] shrink-0 text-center" style={{ fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-xs)', color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Permissions</div>
          <div className="w-[90px] shrink-0" style={{ fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-xs)', color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Status</div>
          <div className="w-[48px] shrink-0" />
        </div>

        {/* Table rows */}
        {filteredUsers.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-[48px]">
            <Search className="w-[32px] h-[32px] mb-[12px]" style={{ color: 'var(--muted-foreground)' }} />
            <p style={{ fontFamily: 'var(--font-family-regular)', fontSize: 'var(--text-sm)', color: 'var(--muted-foreground)' }}>No users found matching your filters.</p>
          </div>
        ) : (
          filteredUsers.map(user => {
            const rc = ROLE_COLORS[user.role];
            return (
              <div
                key={user.id}
                className="flex items-center px-[20px] py-[12px] hover:bg-[color:var(--color-surface)] transition-colors"
                style={{ borderBottom: '1px solid var(--border)' }}
              >
                {/* Name */}
                <div className="w-[280px] shrink-0 flex items-center gap-[10px]">
                  <div className="w-[36px] h-[36px] rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: 'var(--brand)', color: '#ffffff', fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-xs)' }}>
                    {user.initials}
                  </div>
                  <div>
                    <p style={{ fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-sm)', color: 'var(--foreground)', lineHeight: '1.3' }}>{user.name}</p>
                    <p style={{ fontFamily: 'var(--font-family-regular)', fontSize: 'var(--text-xs)', color: 'var(--muted-foreground)', lineHeight: '1.3' }}>{user.email}</p>
                  </div>
                </div>

                {/* Role badge */}
                <div className="w-[180px] shrink-0 relative">
                  <button
                    onClick={() => { setOpenRoleDropdown(openRoleDropdown === user.id ? null : user.id); setOpenActionsDropdown(null); setOpenLicenseDropdown(null); }}
                    className="flex items-center gap-[6px] px-[10px] py-[4px] rounded-full transition-colors"
                    style={{ backgroundColor: rc.bg, color: rc.text, fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-xs)' }}
                  >
                    {user.role}
                    <ChevronDown className="w-[12px] h-[12px]" />
                  </button>
                  <Dropdown isOpen={openRoleDropdown === user.id} onClose={() => setOpenRoleDropdown(null)}>
                    {(Object.keys(ROLE_COLORS) as RoleName[]).map(role => (
                      <button
                        key={role}
                        onClick={() => handleChangeRole(user, role)}
                        className="w-full flex items-center gap-[8px] px-[12px] py-[8px] text-left hover:bg-[color:var(--color-surface)] transition-colors"
                        style={{ fontFamily: 'var(--font-family-regular)', fontSize: 'var(--text-sm)', color: 'var(--foreground)' }}
                      >
                        <div className="w-[8px] h-[8px] rounded-full" style={{ backgroundColor: ROLE_COLORS[role].dot }} />
                        {role}
                        {user.role === role && <Check className="w-[14px] h-[14px] ml-auto" style={{ color: 'var(--brand)' }} />}
                      </button>
                    ))}
                  </Dropdown>
                </div>

                {/* License type badge */}
                <div className="w-[160px] shrink-0 relative">
                  <button
                    onClick={() => { setOpenLicenseDropdown(openLicenseDropdown === user.id ? null : user.id); setOpenRoleDropdown(null); setOpenActionsDropdown(null); }}
                    className="flex items-center gap-[6px] px-[10px] py-[4px] rounded-full transition-colors"
                    style={user.license ? {
                      backgroundColor: 'var(--brand-light)',
                      color: 'var(--brand)',
                      fontFamily: 'var(--font-family-bold)',
                      fontSize: 'var(--text-xs)',
                      border: '1px solid transparent',
                    } : {
                      backgroundColor: 'transparent',
                      color: 'var(--muted-foreground)',
                      fontFamily: 'var(--font-family-regular)',
                      fontSize: 'var(--text-xs)',
                      border: '1px dashed var(--border-strong)',
                    }}
                  >
                    {user.license || 'No license'}
                    <ChevronDown className="w-[12px] h-[12px]" />
                  </button>
                  <Dropdown isOpen={openLicenseDropdown === user.id} onClose={() => setOpenLicenseDropdown(null)}>
                    {['Enterprise', 'AI Readiness', 'AI Growth', 'none'].map(lic => (
                      <button
                        key={lic}
                        onClick={() => handleChangeLicense(user, lic)}
                        className="w-full flex items-center gap-[8px] px-[12px] py-[8px] text-left hover:bg-[color:var(--color-surface)] transition-colors"
                        style={{ fontFamily: 'var(--font-family-regular)', fontSize: 'var(--text-sm)', color: 'var(--foreground)' }}
                      >
                        {lic === 'none' ? 'No license' : lic}
                        {((lic === 'none' && !user.license) || user.license === lic) && <Check className="w-[14px] h-[14px] ml-auto" style={{ color: 'var(--brand)' }} />}
                      </button>
                    ))}
                  </Dropdown>
                </div>

                {/* Permissions count */}
                <div className="w-[110px] shrink-0 text-center">
                  <button
                    onClick={() => { setEditPermUser(user); setOpenRoleDropdown(null); setOpenActionsDropdown(null); setOpenLicenseDropdown(null); }}
                    style={{ fontFamily: 'var(--font-family-bold)', fontSize: 'var(--text-sm)', color: 'var(--brand)', cursor: 'pointer' }}
                  >
                    {user.permissions}
                  </button>
                </div>

                {/* Status */}
                <div className="w-[90px] shrink-0 flex items-center gap-[6px]">
                  <div className="w-[8px] h-[8px] rounded-full" style={{ backgroundColor: user.status === 'active' ? 'var(--success)' : 'var(--muted-foreground)' }} />
                  <span style={{ fontFamily: 'var(--font-family-regular)', fontSize: 'var(--text-sm)', color: 'var(--foreground)', textTransform: 'capitalize' }}>{user.status}</span>
                </div>

                {/* Actions */}
                <div className="w-[48px] shrink-0 flex justify-center relative">
                  <button
                    onClick={() => { setOpenActionsDropdown(openActionsDropdown === user.id ? null : user.id); setOpenRoleDropdown(null); setOpenLicenseDropdown(null); }}
                    className="p-[6px] rounded hover:bg-[color:var(--color-surface)] transition-colors"
                  >
                    <MoreHorizontal className="w-[16px] h-[16px]" style={{ color: 'var(--muted-foreground)' }} />
                  </button>
                  <Dropdown isOpen={openActionsDropdown === user.id} onClose={() => setOpenActionsDropdown(null)} align="right">
                    <button
                      onClick={() => { setOpenActionsDropdown(null); setEditPermUser(user); }}
                      className="w-full flex items-center gap-[8px] px-[12px] py-[8px] text-left hover:bg-[color:var(--color-surface)] transition-colors"
                      style={{ fontFamily: 'var(--font-family-regular)', fontSize: 'var(--text-sm)', color: 'var(--foreground)' }}
                    >
                      <FileText className="w-[14px] h-[14px]" />
                      Edit permissions
                    </button>
                    <button
                      onClick={() => handleRemoveFromRole(user)}
                      className="w-full flex items-center gap-[8px] px-[12px] py-[8px] text-left hover:bg-[color:var(--color-surface)] transition-colors"
                      style={{ fontFamily: 'var(--font-family-regular)', fontSize: 'var(--text-sm)', color: 'var(--destructive)' }}
                    >
                      <X className="w-[14px] h-[14px]" />
                      Remove from role
                    </button>
                  </Dropdown>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Modals */}
      <AddRoleModal
        isOpen={isAddRoleOpen}
        onClose={() => setIsAddRoleOpen(false)}
        onAdd={(newUser) => {
          setUsers(prev => [...prev, newUser]);
          setIsAddRoleOpen(false);
          // Auto-open edit permissions for the new user
          setTimeout(() => setEditPermUser(newUser), 100);
        }}
        existingUserIds={existingUserIds}
      />

      <EditPermissionsModal
        isOpen={!!editPermUser}
        onClose={() => setEditPermUser(null)}
        user={editPermUser}
        onSave={(userId, permCount) => {
          setUsers(prev => prev.map(u => u.id === userId ? { ...u, permissions: permCount } : u));
        }}
      />

      <ConfirmationModal
        isOpen={!!confirmModal}
        onClose={() => setConfirmModal(null)}
        onConfirm={handleConfirm}
        {...getConfirmProps()}
      />
    </div>
  );
}