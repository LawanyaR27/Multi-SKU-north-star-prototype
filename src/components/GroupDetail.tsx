import { useState, useEffect } from "react";
import { Search, ChevronDown, MoreHorizontal, Plus, UserPlus, Activity, BarChart3, Edit3, Trash2, ChevronRight, Users } from "lucide-react";
import { mockUsers, mockTeams } from "../data/mockTeams";
import { ChangeLicenseModal } from "./ChangeLicenseModal";
import { ChangeLicensePoolModal } from "./ChangeLicensePoolModal";
import { UserProfileHoverCard } from "./UserProfileHoverCard";
import svgPaths from "../imports/svg-6yw8tkgylx";

interface GroupDetailProps {
  groupName: string;
  onBack: () => void;
  allUsers: Array<{
    id: string;
    name: string;
    email: string;
    status: 'Active' | 'Inactive';
    groups: string[];
    joinedDate: string;
    licensePool: string;
    licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null;
    avatar: string;
    hasGroupAdmin?: boolean;
    isAdmin?: boolean;
    department?: string;
  }>;
  onUpdateUserLicense?: (userId: string, licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null) => void;
  onUpdateUserLicensePool?: (userId: string, newLicensePool: string) => void;
  onUserClick?: (userId: string) => void;
}

interface User {
  id: string;
  name: string;
  email: string;
  status: 'Active' | 'Inactive';
  groups: string[];
  joinedDate: string;
  licensePool: string;
  licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null;
  avatar: string;
  hasGroupAdmin?: boolean;
  isAdmin?: boolean;
  department?: string;
  role?: string;
}

interface SearchUser {
  id: string;
  name: string;
  email: string;
  licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null;
  avatar: string;
  department?: string;
}

// Chevron component for license buttons
const LicenseChevron = () => (
  <div className="relative shrink-0 size-4">
    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
      <g>
        <path d={svgPaths.p1a84c580} fill="var(--brand)" />
      </g>
    </svg>
  </div>
);

// Icons for dropdown options
const ActivityIcon = () => (
  <Activity className="w-4 h-4" />
);

const InsightsIcon = () => (
  <BarChart3 className="w-4 h-4" />
);

const EditIcon = () => (
  <Edit3 className="w-4 h-4" />
);

const DeleteIcon = () => (
  <Trash2 className="w-4 h-4" />
);

export function GroupDetail({ groupName, onBack, allUsers, onUpdateUserLicense, onUpdateUserLicensePool, onUserClick }: GroupDetailProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState<'All roles' | 'Admins' | 'Group Admins' | 'Users'>('All roles');
  const [licenseFilter, setLicenseFilter] = useState<'All license types' | 'Enterprise' | 'AI Readiness' | 'AI Growth'>('All license types');
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [showAddUser, setShowAddUser] = useState(false);
  const [addUserSearch, setAddUserSearch] = useState("");
  const [searchResults, setSearchResults] = useState<SearchUser[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [hoveredGroup, setHoveredGroup] = useState<string | null>(null);
  const [changeLicenseModal, setChangeLicenseModal] = useState<{
    isOpen: boolean;
    user: User | null;
  }>({ isOpen: false, user: null });
  const [changeLicensePoolModal, setChangeLicensePoolModal] = useState<{
    isOpen: boolean;
    user: User | null;
  }>({ isOpen: false, user: null });

  // Get users in this group from the global state
  const users: User[] = allUsers
    .filter(user => user.groups.includes(groupName))
    .map(user => ({
      ...user,
      role: user.role || 'User'
    }));

  // Filter users based on search term, role, and license
  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRole = roleFilter === 'All roles' || 
                       (roleFilter === 'Admins' && user.isAdmin) ||
                       (roleFilter === 'Group Admins' && user.hasGroupAdmin) ||
                       (roleFilter === 'Users' && !user.isAdmin && !user.hasGroupAdmin);

    const matchesLicense = licenseFilter === 'All license types' || 
                          user.licenseType === licenseFilter;

    return matchesSearch && matchesRole && matchesLicense;
  });

  // Get all users not in this group for add user search
  const availableUsers: SearchUser[] = mockUsers
    .filter(user => {
      const globalUser = allUsers.find(u => u.id === user.id);
      return globalUser ? !globalUser.groups.includes(groupName) : true;
    })
    .map(user => ({
      id: user.id,
      name: user.name,
      email: user.email,
      licenseType: user.license,
      avatar: user.initials,
      department: user.department
    }));

  // Handle add user search
  useEffect(() => {
    if (addUserSearch.trim().length > 0) {
      const filtered = availableUsers.filter(user => 
        user.name.toLowerCase().includes(addUserSearch.toLowerCase()) ||
        user.email.toLowerCase().includes(addUserSearch.toLowerCase())
      ).slice(0, 10);
      
      setSearchResults(filtered);
      setShowResults(true);
    } else {
      setSearchResults([]);
      setShowResults(false);
    }
  }, [addUserSearch]);

  const handleAddUser = (user: SearchUser) => {
    // In a real app, this would add the user to the group
    console.log('Adding user to group:', user, groupName);
    setAddUserSearch("");
    setShowResults(false);
    setShowAddUser(false);
  };

  const handleDropdownClick = (dropdownId: string) => {
    setOpenDropdown(openDropdown === dropdownId ? null : dropdownId);
  };

  const handleLicenseClick = (user: User) => {
    setChangeLicenseModal({
      isOpen: true,
      user: user
    });
  };

  const handleCloseLicenseModal = () => {
    setChangeLicenseModal({
      isOpen: false,
      user: null
    });
  };

  const handleLicensePoolClick = (user: User) => {
    setChangeLicensePoolModal({
      isOpen: true,
      user: user
    });
  };

  const handleCloseLicensePoolModal = () => {
    setChangeLicensePoolModal({
      isOpen: false,
      user: null
    });
  };

  const handleUpdateLicense = (userId: string, licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null) => {
    if (onUpdateUserLicense) {
      onUpdateUserLicense(userId, licenseType);
    }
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

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setOpenDropdown(null);
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  // Component to display groups with hover functionality
  const GroupsDisplay = ({ user }: { user: User }) => {
    const currentGroupIndex = user.groups.indexOf(groupName);
    const otherGroups = user.groups.filter(group => group !== groupName);
    
    if (user.groups.length === 1) {
      return (
        <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">
          {groupName}
        </div>
      );
    }
    
    return (
      <div className="relative">
        <div 
          className="flex items-center gap-1 cursor-pointer"
          onMouseEnter={() => setHoveredGroup(user.id)}
          onMouseLeave={() => setHoveredGroup(null)}
        >
          <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">
            {groupName}
          </span>
          <div className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-[6px] py-[2px] rounded text-[length:var(--text-xs)] font-[family:var(--font-family-bold)] leading-[14.4px]">
            {otherGroups.length}
          </div>
          <ChevronRight className="w-3 h-3 text-[color:var(--color-placeholder)]" />
        </div>
        
        {hoveredGroup === user.id && (
          <div className="absolute top-full left-0 mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-30 min-w-[180px] p-2">
            <div className="text-[length:var(--text-xs)] font-[family:var(--font-family-bold)] text-[color:var(--color-muted-foreground)] mb-1">
              Other groups:
            </div>
            {otherGroups.map((group, index) => (
              <div key={index} className="text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] py-1">
                {group}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-7xl ml-[16px] mr-auto space-y-6 px-[24px] py-[21px]">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="text-[color:var(--color-brand)] hover:text-[color:var(--color-brand-hover)] font-[family:var(--font-family-bold)] text-[length:var(--text-base)]"
      >
        ← Back to Groups
      </button>
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="font-[family:var(--font-family-bold)] text-[length:var(--text-2xl)] text-[color:var(--color-foreground)] leading-[38.4px]">
          {groupName}
        </h1>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-4 bg-[color:var(--color-card)]">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[color:var(--color-placeholder)]" />
          <input
            type="text"
            placeholder="Search users"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-[color:var(--color-border-strong)] rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-base)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)]"
          />
        </div>

        {/* Role Filter */}
        <div className="relative" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => handleDropdownClick('role-filter')}
            className="flex items-center gap-2 px-4 py-2 border border-[color:var(--color-border-strong)] rounded-lg bg-[color:var(--color-card)] hover:bg-[color:var(--color-surface)] transition-colors font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]"
          >
            {roleFilter}
            <ChevronDown className="w-4 h-4" />
          </button>
          {openDropdown === 'role-filter' && (
            <div className="absolute top-full left-0 mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-20 min-w-[160px]">
              {['All roles', 'Admins', 'Group Admins', 'Users'].map((role) => (
                <button
                  key={role}
                  onClick={() => {
                    setRoleFilter(role as any);
                    setOpenDropdown(null);
                  }}
                  className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors"
                >
                  {role}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* License Filter */}
        <div className="relative" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => handleDropdownClick('license-filter')}
            className="flex items-center gap-2 px-4 py-2 border border-[color:var(--color-border-strong)] rounded-lg bg-[color:var(--color-card)] hover:bg-[color:var(--color-surface)] transition-colors font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]"
          >
            {licenseFilter}
            <ChevronDown className="w-4 h-4" />
          </button>
          {openDropdown === 'license-filter' && (
            <div className="absolute top-full left-0 mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-20 min-w-[160px]">
              {['All license types', 'Enterprise', 'AI Readiness', 'AI Growth'].map((license) => (
                <button
                  key={license}
                  onClick={() => {
                    setLicenseFilter(license as any);
                    setOpenDropdown(null);
                  }}
                  className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors"
                >
                  {license}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* More Options Button */}
        <div className="relative" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => handleDropdownClick('group-more')}
            className="flex items-center justify-center w-10 h-10 border border-[color:var(--color-border-strong)] rounded-lg bg-[color:var(--color-card)] hover:bg-[color:var(--color-surface)] transition-colors"
          >
            <MoreHorizontal className="w-5 h-5 text-[color:var(--color-placeholder)]" />
          </button>
          {openDropdown === 'group-more' && (
            <div className="absolute top-full right-0 mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-20 min-w-[180px]">
              <button className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2">
                <ActivityIcon />
                View user activity
              </button>
              <button className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2">
                <InsightsIcon />
                View course insights
              </button>
              <button className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2">
                <EditIcon />
                Edit section
              </button>
              <button className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-destructive)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2">
                <DeleteIcon />
                Remove section
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Add User Section */}
      <div className="border-b border-[color:var(--color-border-strong)] pb-4">
        {!showAddUser ? (
          <div className="inline-block border border-[color:var(--color-accent)] rounded-lg p-3 bg-[color:var(--color-surface)] hover:bg-[color:var(--color-accent)] transition-colors">
            <button
              onClick={() => setShowAddUser(true)}
              className="flex items-center gap-2 text-[color:var(--color-brand)] hover:text-[color:var(--color-brand-hover)] transition-colors font-[family:var(--font-family-bold)] text-[length:var(--text-base)]"
            >
              <UserPlus className="w-5 h-5" />
              Add user by name or email
            </button>
          </div>
        ) : (
          <div className="relative">
            <div className="flex items-center gap-2 mb-2">
              <input
                type="text"
                placeholder="Enter name or email address"
                value={addUserSearch}
                onChange={(e) => setAddUserSearch(e.target.value)}
                className="flex-1 px-3 py-2 border border-[color:var(--color-border-strong)] rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-base)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)]"
                autoFocus
              />
              <button
                onClick={() => {
                  setShowAddUser(false);
                  setAddUserSearch("");
                  setShowResults(false);
                }}
                className="px-3 py-2 text-[color:var(--color-placeholder)] hover:text-[color:var(--color-foreground)] transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      {/* User Table */}
      <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[color:var(--color-surface)] border-b border-[color:var(--color-border-strong)]">
              <tr>
                <th className="text-left px-6 py-4 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[18.2px]">
                  Name
                </th>
                <th className="text-left px-6 py-4 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[18.2px]">
                  Status
                </th>
                <th className="text-left px-6 py-4 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[18.2px]">
                  Groups
                </th>
                <th className="text-left px-6 py-4 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[18.2px]">
                  Joined date
                </th>
                <th className="text-left px-6 py-4 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[18.2px]">
                  License pool
                </th>
                <th className="text-left px-6 py-4 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[18.2px]">
                  License type
                </th>
                <th className="w-12 px-6 py-4"></th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-b border-[color:var(--color-border-strong)] last:border-b-0 hover:bg-[color:var(--color-surface)] transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-[color:var(--color-brand)] rounded-full flex items-center justify-center text-[color:var(--color-primary-foreground)] font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[18.2px]">
                        {user.avatar}
                      </div>
                      <div>
                        <UserProfileHoverCard user={user}>
                          <div 
                            className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[19.2px] cursor-pointer hover:text-[color:var(--color-brand)] transition-colors"
                            onClick={() => onUserClick && onUserClick(user.id)}
                          >
                            {user.name}
                          </div>
                        </UserProfileHoverCard>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex px-2 py-1 bg-[color:var(--color-success-light)] text-[color:var(--color-success-dark)] rounded font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] leading-[14.4px]">
                      {user.status === 'Active' ? 'Active' : user.status === 'Inactive' ? 'Deactivated' : 'SCIM provisioned'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <GroupsDisplay user={user} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">
                      {user.joinedDate}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">
                      {user.licensePool}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">
                      {user.licenseType ? (
                        <button
                          onClick={() => handleLicenseClick(user)}
                          className="bg-[color:var(--color-brand-muted)] box-border cursor-pointer flex gap-1 items-center justify-start overflow-clip px-2 py-[5.5px] relative rounded shrink-0 hover:bg-[color:var(--color-brand-light)] transition-colors"
                        >
                          <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-brand)] leading-[18.2px]">
                            {user.licenseType}
                          </div>
                          <LicenseChevron />
                        </button>
                      ) : (
                        <button 
                          onClick={() => handleLicenseClick(user)}
                          className="text-[color:var(--color-brand)] hover:text-[color:var(--color-brand-hover)] font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[18.2px] transition-colors"
                        >
                          Assign license
                        </button>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="relative" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => handleDropdownClick(`user-${user.id}`)}
                        className="p-1 hover:bg-[color:var(--color-accent)] rounded transition-colors"
                      >
                        <MoreHorizontal className="w-4 h-4 text-[color:var(--color-placeholder)]" />
                      </button>
                      {openDropdown === `user-${user.id}` && (
                        <div className="absolute top-full right-0 mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-10 min-w-[180px]">
                          <button 
                            onClick={() => {
                              onUserClick && onUserClick(user.id);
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
                            onClick={() => {
                              handleLicensePoolClick(user);
                              setOpenDropdown(null);
                            }}
                            className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                          >
                            <Users className="w-4 h-4" />
                            Change license pool
                          </button>
                          {user.licenseType && (
                            <button 
                              onClick={() => {
                                if (onUpdateUserLicense) {
                                  onUpdateUserLicense(user.id, null);
                                }
                                setOpenDropdown(null);
                              }}
                              className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-destructive)] hover:bg-[color:var(--color-surface)] transition-colors"
                            >
                              Remove license
                            </button>
                          )}
                          <button className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-destructive)] hover:bg-[color:var(--color-surface)] transition-colors">
                            Remove from group
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Results count */}
      <div className="text-[color:var(--color-muted-foreground)] font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] leading-[19.6px]">
        Showing {filteredUsers.length} of {users.length} users
      </div>

      {/* Add User Search Results */}
      {showResults && searchResults.length > 0 && (
        <div className="fixed inset-0 pointer-events-none z-[60]">
          <div className="max-w-7xl ml-[16px] mr-auto px-[24px] py-[21px] pointer-events-auto">
            <div className="relative">
              <div className="h-[180px]" />
              <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-xl max-h-64 overflow-y-auto max-w-md">
                {searchResults.map((user) => (
                  <button
                    key={user.id}
                    onClick={() => handleAddUser(user)}
                    className="w-full flex items-center gap-3 p-4 hover:bg-[color:var(--color-surface)] transition-colors text-left border-b border-[color:var(--color-border-strong)] last:border-b-0"
                  >
                    <div className="w-8 h-8 bg-[color:var(--color-brand)] rounded-full flex items-center justify-center text-[color:var(--color-primary-foreground)] font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[18.2px] flex-shrink-0">
                      {user.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.2px]">
                          {user.name}
                        </div>
                        {user.licenseType && (
                          <div className="bg-[color:var(--color-brand-muted)] text-[color:var(--color-brand)] px-2 py-1 rounded text-[length:var(--text-xs)] font-[family:var(--font-family-bold)] leading-[14.4px] tracking-[0.2px] flex-shrink-0">
                            {user.licenseType}
                          </div>
                        )}
                      </div>
                      <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] leading-[16.8px]">
                        {user.email}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Change License Modal */}
      {changeLicenseModal.user && (
        <ChangeLicenseModal
          isOpen={changeLicenseModal.isOpen}
          onClose={handleCloseLicenseModal}
          user={changeLicenseModal.user}
          onUpdateLicense={handleUpdateLicense}
        />
      )}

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
    </div>
  );
}