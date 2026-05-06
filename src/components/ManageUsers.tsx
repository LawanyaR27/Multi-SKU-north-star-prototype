import { useState } from "react";
import { ChevronDown, ChevronRight, Search, Plus, MoreHorizontal, Users } from "lucide-react";
import { BulkLicenseAssignmentModal } from "./BulkLicenseAssignmentModal";
import { CustomToast } from "./CustomToast";
import { LicenseSelectionModal } from "./LicenseSelectionModal";
import { ChangeLicensePoolModal } from "./ChangeLicensePoolModal";
import { ChangeLicenseModal } from "./ChangeLicenseModal";
import { FilterButton } from "./FilterButton";
import { UserProfileHoverCard } from "./UserProfileHoverCard";
import { 
  availableLicenses, 
  licenseFilterOptions, 
  groupFilterOptions, 
  licensePoolFilterOptions 
} from "../data/manageUsersConstants";
import { AddOnType } from "../data/licenseAddOnsConfig";

interface User {
  id: string;
  name: string;
  email: string;
  status: 'Active' | 'Inactive';
  groups: string[];
  joinedDate: string;
  licensePool: string;
  licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null;
  addOns: AddOnType[];
  avatar: string;
  hasGroupAdmin?: boolean;
  isAdmin?: boolean;
  department?: string;
}

interface ManageUsersProps {
  initialLicenseFilter: 'Enterprise' | 'AI Readiness' | 'AI Growth' | 'All';
  users: User[];
  onUpdateUserLicense: (userId: string, licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null) => void;
  onBulkUpdateUserLicenses: (userIds: string[], licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null) => void;
  onUpdateUserLicensePool?: (userId: string, newLicensePool: string) => void;
  onOpenInviteModal: () => void;
  onUserClick?: (userId: string) => void;
  licenseStats?: {
    stats: {
      [key: string]: {
        assigned: number;
        total: number;
        available: number;
      };
    };
  };
}

export function ManageUsers({ initialLicenseFilter, users, onUpdateUserLicense, onBulkUpdateUserLicenses, onUpdateUserLicensePool, onOpenInviteModal, onUserClick, licenseStats }: ManageUsersProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All statuses');
  const [roleFilter, setRoleFilter] = useState('All roles');
  const [groupFilter, setGroupFilter] = useState('All groups');
  const [licensePoolFilter, setLicensePoolFilter] = useState('All license pools');
  const [licenseTypeFilter, setLicenseTypeFilter] = useState(initialLicenseFilter === 'All' ? 'All license types' : `${initialLicenseFilter} only`);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openFilterDropdown, setOpenFilterDropdown] = useState<string | null>(null);
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [openAssignLicenseDropdown, setOpenAssignLicenseDropdown] = useState(false);
  const [isAssignmentModalOpen, setIsAssignmentModalOpen] = useState(false);
  const [selectedLicenseForAssignment, setSelectedLicenseForAssignment] = useState<string>('');
  const [showToast, setShowToast] = useState(false);
  const [toastData, setToastData] = useState({ title: '', description: '' });
  const [licenseModalOpen, setLicenseModalOpen] = useState(false);
  const [selectedUserForLicense, setSelectedUserForLicense] = useState<User | null>(null);
  const [changeLicensePoolModal, setChangeLicensePoolModal] = useState<{
    isOpen: boolean;
    user: User | null;
  }>({ isOpen: false, user: null });

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesLicenseType = licenseTypeFilter === 'All license types' || 
                              (licenseTypeFilter === 'Enterprise only' && user.licenseType === 'Enterprise') ||
                              (licenseTypeFilter === 'AI Readiness only' && user.licenseType === 'AI Readiness') ||
                              (licenseTypeFilter === 'AI Growth only' && user.licenseType === 'AI Growth') ||
                              (licenseTypeFilter === 'No license' && user.licenseType === null);

    const matchesGroup = groupFilter === 'All groups' ||
                        (groupFilter === 'Not in a group' && user.groups.length === 0) ||
                        (groupFilter !== 'Not in a group' && user.groups.includes(groupFilter));

    const matchesLicensePool = licensePoolFilter === 'All license pools' ||
                              user.licensePool === licensePoolFilter;
    
    return matchesSearch && matchesLicenseType && matchesGroup && matchesLicensePool;
  });

  const handleLicenseChange = (userId: string, newLicenseType: string) => {
    onUpdateUserLicense(userId, newLicenseType as User['licenseType']);
    setOpenDropdown(null);
  };

  const handleOpenLicenseModal = (user: User) => {
    setSelectedUserForLicense(user);
    setLicenseModalOpen(true);
    setOpenDropdown(null);
  };

  // Get license pool-specific available licenses
  const getLicensePoolSpecificLicenses = (user: User | null) => {
    if (!user) return availableLicenses;
    
    const userPool = availableLicensePools.find(pool => pool.name === user.licensePool);
    if (!userPool) return availableLicenses;

    return availableLicenses.map(license => {
      let poolLicenseKey = '';
      
      // Map license types to pool license keys
      switch (license.type) {
        case 'Enterprise':
          poolLicenseKey = 'enterprise';
          break;
        case 'AI Readiness':
          poolLicenseKey = 'ai-readiness';
          break;
        case 'AI Growth':
          poolLicenseKey = 'ai-growth';
          break;
        default:
          poolLicenseKey = license.type.toLowerCase().replace(/\s+/g, '-');
      }

      return {
        ...license,
        remaining: userPool.availableLicenses[poolLicenseKey] || 0
      };
    });
  };

  const handleSelectLicenseFromModal = (licenseType: string) => {
    if (selectedUserForLicense) {
      handleLicenseChange(selectedUserForLicense.id, licenseType);
    }
    setLicenseModalOpen(false);
    setSelectedUserForLicense(null);
  };

  const handleSelectUser = (userId: string, isSelected: boolean) => {
    if (isSelected) {
      setSelectedUsers(prev => [...prev, userId]);
    } else {
      setSelectedUsers(prev => prev.filter(id => id !== userId));
    }
  };

  const handleSelectAll = (isSelected: boolean) => {
    if (isSelected) {
      setSelectedUsers(filteredUsers.map(user => user.id));
    } else {
      setSelectedUsers([]);
    }
  };

  const handleClearSelection = () => {
    setSelectedUsers([]);
  };

  const handleAssignLicense = (licenseType: string) => {
    // Open bulk assignment modal directly instead of using old flow
    setOpenAssignLicenseDropdown(false);
    setIsAssignmentModalOpen(true);
  };

  const handleRemoveUserFromAssignment = (userId: string) => {
    setSelectedUsers(prev => prev.filter(id => id !== userId));
  };

  const handleAssignLicenses = (userIds: string[], licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth') => {
    onBulkUpdateUserLicenses(userIds, licenseType);
    setSelectedUsers([]);
  };

  const handleShowToast = (title: string, description: string) => {
    setToastData({ title, description });
    setShowToast(true);
  };

  const handleLicensePoolClick = (user: User) => {
    setChangeLicensePoolModal({
      isOpen: true,
      user: user
    });
    setOpenDropdown(null);
  };

  const handleCloseLicensePoolModal = () => {
    setChangeLicensePoolModal({
      isOpen: false,
      user: null
    });
  };

  const handleUpdateLicensePool = (userId: string, newLicensePool: string) => {
    if (onUpdateUserLicensePool) {
      onUpdateUserLicensePool(userId, newLicensePool);
    }
  };

  // Mock available license pools with available license counts
  const availableLicensePools = [
    {
      id: 'default',
      name: 'Default license pool',
      isDefault: true,
      availableLicenses: {
        'enterprise': 100,
        'ai-readiness': 10,
        'ai-growth': 50
      }
    },
    {
      id: 'marketing',
      name: 'Marketing',
      isDefault: false,
      availableLicenses: {
        'enterprise': 28,
        'ai-readiness': 28,
        'ai-growth': 0
      }
    },
    {
      id: 'engineering',
      name: 'Engineering',
      isDefault: false,
      availableLicenses: {
        'enterprise': 45,
        'ai-readiness': 78,
        'ai-growth': 30
      }
    },
    {
      id: 'sales',
      name: 'Sales',
      isDefault: false,
      availableLicenses: {
        'enterprise': 15,
        'ai-readiness': 5,
        'ai-growth': 25
      }
    }
  ];

  const getSelectedUsersData = () => {
    return users.filter(user => selectedUsers.includes(user.id));
  };

  const allSelected = filteredUsers.length > 0 && selectedUsers.length === filteredUsers.length;
  const someSelected = selectedUsers.length > 0 && selectedUsers.length < filteredUsers.length;

  return (
    <div className="max-w-7xl ml-[24px] space-y-6 px-[24px] py-[21px]">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="font-[family:var(--font-family-medium)] text-[length:var(--text-2xl)] text-[color:var(--color-foreground)] leading-[38.4px]">All users</h1>
          <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)] leading-[22.4px]">
            All users who have joined your account. Includes deactivated users. <a href="#" className="text-[color:var(--color-brand)] underline">Learn more</a>
          </p>
        </div>
        
        <div className="relative">
          <button 
            onClick={() => setOpenFilterDropdown(openFilterDropdown === 'invite' ? null : 'invite')}
            className="bg-[color:var(--color-brand)] text-[color:var(--color-destructive-foreground)] px-4 py-2 rounded flex items-center gap-2 font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] leading-[16.8px] hover:bg-[color:var(--color-brand-hover)] transition-colors"
          >
            <Plus className="w-4 h-4" />
            Invite new users
            <ChevronDown className="w-4 h-4" />
          </button>
          
          {openFilterDropdown === 'invite' && (
            <div className="absolute top-full right-0 mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-20 min-w-[200px]">
              <button
                onClick={() => {
                  setOpenFilterDropdown(null);
                  onOpenInviteModal();
                }}
                className="w-full text-left px-4 py-3 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors border-b border-[color:var(--color-border)]"
              >
                Individual email addresses
              </button>
              <button
                onClick={() => {
                  setOpenFilterDropdown(null);
                }}
                className="w-full text-left px-4 py-3 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors"
              >
                Import users from CSV
              </button>
            </div>
          )}
        </div>
      </div>

      {/* License Summary Bar - removed */}

      <div className="space-y-4">
        <div className="relative max-w-md">
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
            <Search className="w-4 h-4 text-[color:var(--color-placeholder)]" />
          </div>
          <input
            type="text"
            placeholder="Search users"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-[color:var(--color-border-strong)] rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] placeholder-[color:var(--color-placeholder)] focus:outline-none focus:border-[color:var(--color-brand)]"
          />
        </div>

        {selectedUsers.length > 0 && (
          <div className="bg-[color:var(--color-muted)] rounded-lg px-4 py-2 flex items-center gap-4">
            <span className="text-[color:var(--color-foreground)] font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] leading-[16.8px]">
              {selectedUsers.length} users selected
            </span>
            <button className="bg-[color:var(--color-card)] text-[color:var(--color-brand)] px-3 py-1.5 rounded font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] leading-[16.8px] hover:bg-[color:var(--color-surface)] transition-colors">
              Add to group
            </button>
            <div className="relative">
              <button
                onClick={() => setOpenAssignLicenseDropdown(!openAssignLicenseDropdown)}
                className="bg-[color:var(--color-card)] text-[color:var(--color-brand)] px-3 py-1.5 rounded font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] leading-[16.8px] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-1"
              >
                Assign licenses to
                <ChevronRight className="w-4 h-4" />
              </button>
              
              {openAssignLicenseDropdown && (
                <div className="absolute top-full left-0 mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-20 min-w-[160px]">
                  {availableLicenses.map((license) => (
                    <button
                      key={license.type}
                      onClick={() => handleAssignLicense(license.type)}
                      className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors border-b border-[color:var(--color-border)] last:border-b-0"
                    >
                      {license.type}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button
              onClick={handleClearSelection}
              className="text-[color:var(--color-brand)] font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] leading-[16.8px] underline hover:no-underline transition-all"
            >
              Clear selection
            </button>
          </div>
        )}

        <div className="flex items-center gap-2 flex-wrap relative">
          <FilterButton label={statusFilter} />
          <FilterButton label={roleFilter} />
          
          <div className="relative">
            <FilterButton 
              label={groupFilter} 
              isActive={groupFilter !== 'All groups'} 
              onClick={() => setOpenFilterDropdown(openFilterDropdown === 'group' ? null : 'group')}
            />
            
            {openFilterDropdown === 'group' && (
              <div className="absolute top-full left-0 mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-20 min-w-[180px]">
                {groupFilterOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setGroupFilter(option);
                      setOpenFilterDropdown(null);
                    }}
                    className={`w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] hover:bg-[color:var(--color-surface)] transition-colors ${
                      groupFilter === option ? 'text-[color:var(--color-brand)]' : 'text-[color:var(--color-foreground)]'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>
          
          <div className="relative">
            <FilterButton 
              label={licensePoolFilter} 
              isActive={licensePoolFilter !== 'All license pools'} 
              onClick={() => setOpenFilterDropdown(openFilterDropdown === 'licensePool' ? null : 'licensePool')}
            />
            
            {openFilterDropdown === 'licensePool' && (
              <div className="absolute top-full left-0 mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-20 min-w-[180px]">
                {licensePoolFilterOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setLicensePoolFilter(option);
                      setOpenFilterDropdown(null);
                    }}
                    className={`w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] hover:bg-[color:var(--color-surface)] transition-colors ${
                      licensePoolFilter === option ? 'text-[color:var(--color-brand)]' : 'text-[color:var(--color-foreground)]'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>
          
          <div className="relative">
            <FilterButton 
              label={licenseTypeFilter} 
              isActive={licenseTypeFilter !== 'All license types'} 
              onClick={() => setOpenFilterDropdown(openFilterDropdown === 'license' ? null : 'license')}
            />
            
            {openFilterDropdown === 'license' && (
              <div className="absolute top-full left-0 mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-20 min-w-[180px]">
                {licenseFilterOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setLicenseTypeFilter(option);
                      setOpenFilterDropdown(null);
                    }}
                    className={`w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] hover:bg-[color:var(--color-surface)] transition-colors ${
                      licenseTypeFilter === option ? 'text-[color:var(--color-brand)]' : 'text-[color:var(--color-foreground)]'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>
          
          <button className="px-3 py-2 rounded border border-[color:var(--color-border-strong)] bg-[color:var(--color-card)] text-[color:var(--color-foreground)] text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] hover:border-[color:var(--color-placeholder)] transition-colors">
            Export
          </button>
        </div>
      </div>

      <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg overflow-hidden">
        <div className="bg-[color:var(--color-surface)] border-b border-[color:var(--color-border-strong)] p-4">
          <div className="grid grid-cols-[40px_1fr_100px_150px_120px_140px_120px_40px] gap-4 items-center">
            <div className="flex items-center justify-center">
              <input 
                type="checkbox" 
                className="w-4 h-4 rounded border-[color:var(--color-border-strong)]"
                checked={allSelected}
                ref={(el) => {
                  if (el) {
                    el.indeterminate = someSelected;
                  }
                }}
                onChange={(e) => handleSelectAll(e.target.checked)}
              />
            </div>
            <div className="font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">Name</div>
            <div className="font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">Status</div>
            <div className="font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">Groups</div>
            <div className="font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">Joined date</div>
            <div className="font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">License pool</div>
            <div className="font-[family:var(--font-family-medium)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">License type</div>
            <div></div>
          </div>
        </div>

        <div className="divide-y divide-[color:var(--color-border-strong)]">
          {filteredUsers.map((user) => (
            <div key={user.id} className="p-4">
              <div className="grid grid-cols-[40px_1fr_100px_150px_120px_140px_120px_40px] gap-4 items-center">
                <div className="flex items-center justify-center">
                  <input 
                    type="checkbox" 
                    className="w-4 h-4 rounded border-[color:var(--color-border-strong)]"
                    checked={selectedUsers.includes(user.id)}
                    onChange={(e) => handleSelectUser(user.id, e.target.checked)}
                  />
                </div>

                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 bg-[color:var(--color-brand)] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-[color:var(--color-destructive-foreground)] font-[family:var(--font-family-medium)] text-[length:var(--text-sm)]">{user.avatar}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px] flex items-center gap-1 flex-wrap">
                      <UserProfileHoverCard user={user}>
                        <button
                          onClick={() => onUserClick?.(user.id)}
                          className="text-[color:var(--color-brand)] underline hover:no-underline cursor-pointer font-[family:var(--font-family-regular)] text-[length:var(--text-sm)]"
                        >
                          {user.name}
                        </button>
                      </UserProfileHoverCard>
                      {user.hasGroupAdmin && (
                        <span className="bg-[color:var(--color-warning-light)] text-[color:var(--color-warning-foreground)] px-1 py-0.5 rounded text-[length:var(--text-2xs)] font-[family:var(--font-family-medium)] uppercase tracking-wide whitespace-nowrap">
                          GROUP ADMIN
                        </span>
                      )}
                      {user.isAdmin && (
                        <span className="bg-[color:var(--color-brand)] text-[color:var(--color-destructive-foreground)] px-1 py-0.5 rounded text-[length:var(--text-2xs)] font-[family:var(--font-family-medium)] uppercase tracking-wide whitespace-nowrap">
                          ADMIN
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <span className="bg-[color:var(--color-success-light)] text-[color:var(--color-success)] px-2 py-1 rounded text-[length:var(--text-xs)] font-[family:var(--font-family-medium)] leading-[14.4px]">
                    {user.status === 'Active' ? 'Active' : user.status === 'Inactive' ? 'Deactivated' : 'SCIM provisioned'}
                  </span>
                </div>

                <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px] truncate">
                  {user.groups.join(', ')}
                </div>

                <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">
                  {user.joinedDate}
                </div>

                <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px] truncate">
                  {user.licensePool}
                </div>

                <div className="flex items-center justify-start">
                  {user.licenseType ? (
                    <button
                      onClick={() => handleOpenLicenseModal(user)}
                      className="bg-[color:var(--color-brand-muted)] text-[color:var(--color-brand)] px-3 py-1 rounded text-[length:var(--text-sm)] font-[family:var(--font-family-medium)] hover:bg-[color:var(--color-brand)] hover:text-[color:var(--color-destructive-foreground)] focus:bg-[color:var(--color-brand)] focus:text-[color:var(--color-destructive-foreground)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-brand)]/50 focus:ring-offset-1 transition-colors flex items-center gap-1"
                      aria-label={`Change license for ${user.name}, currently ${user.licenseType}`}
                    >
                      {user.licenseType}
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  ) : (
                    <button
                      onClick={() => handleOpenLicenseModal(user)}
                      className="text-[color:var(--color-destructive)] px-3 py-1 text-[length:var(--text-sm)] font-[family:var(--font-family-medium)] underline hover:no-underline focus:outline-none focus:ring-2 focus:ring-[color:var(--color-destructive)]/30 focus:ring-offset-1 transition-all"
                      aria-label={`Assign license to ${user.name}`}
                    >
                      Assign license
                    </button>
                  )}
                </div>

                <div className="flex items-center justify-center">
                  <div className="relative">
                    <button
                      onClick={() => setOpenDropdown(openDropdown === `user-${user.id}` ? null : `user-${user.id}`)}
                      className="p-1 hover:bg-[color:var(--color-accent)] rounded transition-colors"
                      aria-label={`More actions for ${user.name}`}
                    >
                      <MoreHorizontal className="w-4 h-4 text-[color:var(--color-placeholder)]" />
                    </button>
                    {openDropdown === `user-${user.id}` && (
                      <div className="absolute top-full right-0 mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-20 min-w-[180px]">
                        <button 
                          onClick={() => {
                            onUserClick?.(user.id);
                            setOpenDropdown(null);
                          }}
                          className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors"
                        >
                          View profile
                        </button>
                        <button className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors">
                          Edit user
                        </button>
                        <button 
                          onClick={() => handleLicensePoolClick(user)}
                          className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                        >
                          <Users className="w-4 h-4" />
                          Change license pool
                        </button>
                        {user.licenseType && (
                          <button 
                            onClick={() => {
                              onUpdateUserLicense(user.id, null);
                              setOpenDropdown(null);
                            }}
                            className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-destructive)] hover:bg-[color:var(--color-surface)] transition-colors"
                          >
                            Remove license
                          </button>
                        )}
                        <button className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-destructive)] hover:bg-[color:var(--color-surface)] transition-colors">
                          Deactivate user
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedUserForLicense && (
        <ChangeLicenseModal
          isOpen={licenseModalOpen}
          onClose={() => {
            setLicenseModalOpen(false);
            setSelectedUserForLicense(null);
          }}
          user={{
            id: selectedUserForLicense.id,
            name: selectedUserForLicense.name,
            licenseType: selectedUserForLicense.licenseType,
            licensePool: selectedUserForLicense.licensePool,
          }}
          onUpdateLicense={onUpdateUserLicense}
        />
      )}

      <BulkLicenseAssignmentModal
        isOpen={isAssignmentModalOpen}
        onClose={() => setIsAssignmentModalOpen(false)}
        selectedUsers={getSelectedUsersData()}
        onAssignLicenses={handleAssignLicenses}
      />

      {/* Change License Pool Modal */}
      {changeLicensePoolModal.user && (
        <ChangeLicensePoolModal
          isOpen={changeLicensePoolModal.isOpen}
          onClose={handleCloseLicensePoolModal}
          user={changeLicensePoolModal.user}
          availablePools={availableLicensePools}
          onUpdateUserLicensePool={handleUpdateLicensePool}
        />
      )}

      {showToast && (
        <CustomToast
          title={toastData.title}
          description={toastData.description}
          onClose={() => setShowToast(false)}
        />
      )}
    </div>
  );
}