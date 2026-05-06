import { useState, useEffect } from 'react';
import { Search, Plus, User as UserIcon, Users, Check, X, Shield, Target, TrendingDown, Info } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './ui/dialog';

import { User as UserType, Team, mockUsers, mockTeams, getTeamSummaries } from '../data/mockTeams';
import { GroupPill } from './GroupPill';
import MultiSelect from '../imports/MultiSelect-120-7267';
import TextInput from '../imports/TextInput-120-7325';
import svgPaths from '../imports/svg-5gzxpjlq8p';
import imgAvatarSmNormal from "figma:asset/c3c7f1518ffb0ea5cc1e7ce5fa1b753070db57fb.png";

interface AdminUser {
  id: string;
  name: string;
  email: string;
  initials?: string;
  avatar?: string;
}

interface Group {
  id: string;
  name: string;
  userCount: number;
  type: 'group';
}

interface LicenseAllocation {
  licenseType: string;
  allocated: number;
  available: number;
}

interface CreateLicensePoolModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (poolData: {
    name: string;
    admins: any[];
    users: any[];
    licenseAllocations: { licenseType: string; allocated: number; available: number }[];
  }) => void;
}

// Convert teams to groups format for compatibility
const mockGroups: Group[] = mockTeams.map(team => ({
  id: team.id,
  name: team.name,
  userCount: team.memberIds.length,
  type: 'group' as const
}));

const defaultLicenseAvailability = {
  'Enterprise': 1000,
  'AI Readiness': 1000,
  'AI Growth': 1000,
};

export function CreateLicensePoolModal({ isOpen, onClose, onCreate }: CreateLicensePoolModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [poolName, setPoolName] = useState('');
  const [selectedAdmins, setSelectedAdmins] = useState<AdminUser[]>([]);
  const [adminSearchQuery, setAdminSearchQuery] = useState('');
  const [userSearchQuery, setUserSearchQuery] = useState('');
  const [selectedUsers, setSelectedUsers] = useState<(UserType | Group)[]>([]);
  const [licenseAllocations, setLicenseAllocations] = useState<LicenseAllocation[]>([
    { licenseType: 'Enterprise', allocated: 0, available: defaultLicenseAvailability['Enterprise'] },
    { licenseType: 'AI Readiness', allocated: 0, available: defaultLicenseAvailability['AI Readiness'] },
    { licenseType: 'AI Growth', allocated: 0, available: defaultLicenseAvailability['AI Growth'] },
  ]);

  // Reset modal state when closed
  useEffect(() => {
    if (!isOpen) {
      setCurrentStep(1);
      setPoolName('');
      setSelectedAdmins([]);
      setAdminSearchQuery('');
      setUserSearchQuery('');
      setSelectedUsers([]);
      setLicenseAllocations([
        { licenseType: 'Enterprise', allocated: 0, available: defaultLicenseAvailability['Enterprise'] },
        { licenseType: 'AI Readiness', allocated: 0, available: defaultLicenseAvailability['AI Readiness'] },
        { licenseType: 'AI Growth', allocated: 0, available: defaultLicenseAvailability['AI Growth'] },
      ]);
    }
  }, [isOpen]);

  const filteredUsersForAdmin = adminSearchQuery.trim().length > 0 
    ? mockUsers.filter(user =>
        user.name.toLowerCase().includes(adminSearchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(adminSearchQuery.toLowerCase())
      ).filter(user => !selectedAdmins.find(admin => admin.id === user.id))
    : [];

  const filteredUsersAndGroups = [
    ...mockUsers.filter(user =>
      user.name.toLowerCase().includes(userSearchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(userSearchQuery.toLowerCase())
    ),
    ...mockGroups.filter(group =>
      group.name.toLowerCase().includes(userSearchQuery.toLowerCase())
    )
  ];

  const handleAdminSelect = (user: UserType) => {
    if (!selectedAdmins.find(admin => admin.id === user.id)) {
      const adminUser: AdminUser = {
        id: user.id,
        name: user.name,
        email: user.email
      };
      setSelectedAdmins([...selectedAdmins, adminUser]);
    }
    setAdminSearchQuery('');
  };

  const handleAdminRemove = (userId: string) => {
    setSelectedAdmins(selectedAdmins.filter(admin => admin.id !== userId));
  };

  const handleUserSelect = (userOrGroup: UserType | Group) => {
    if (!selectedUsers.find(item => item.id === userOrGroup.id)) {
      setSelectedUsers([...selectedUsers, userOrGroup]);
    }
    setUserSearchQuery('');
  };

  const handleUserRemove = (id: string) => {
    setSelectedUsers(selectedUsers.filter(item => item.id !== id));
  };

  const handleLicenseAllocationChange = (licenseType: string, value: string) => {
    const numericValue = parseInt(value) || 0;
    setLicenseAllocations(allocations =>
      allocations.map(allocation =>
        allocation.licenseType === licenseType
          ? { ...allocation, allocated: numericValue }
          : allocation
      )
    );
  };

  const totalUsersSelected = selectedUsers.reduce((total, item) => {
    if ('userCount' in item) {
      return total + item.userCount;
    }
    return total + 1;
  }, 0);

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleCreate = () => {
    const poolData = {
      name: poolName,
      admins: selectedAdmins,
      users: selectedUsers,
      licenseAllocations: licenseAllocations.filter(allocation => allocation.allocated > 0)
    };
    
    onCreate(poolData);
    onClose();
  };

  const canProceedStep1 = poolName.trim().length > 0;
  const canProceedStep2 = selectedUsers.length > 0 && licenseAllocations.some(allocation => allocation.allocated > 0);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-[600px] p-0 flex flex-col max-w-none max-h-[80vh]">
        <DialogTitle className="sr-only">Create a license pool</DialogTitle>
        <DialogDescription className="sr-only">
          Step-by-step wizard to create a new license pool with name, admin assignment, user allocation, and license distribution.
        </DialogDescription>
        
        {/* Header */}
        <div className="bg-[color:var(--color-card)] border-b border-[color:var(--color-border-strong)] px-6 py-4 relative">
          <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)]">Create a license pool</h2>
          
          {/* Progress Bar */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-[color:var(--color-muted)]">
            <div 
              className="h-full bg-[color:var(--color-brand)] transition-all duration-300"
              style={{ width: `${(currentStep / 3) * 100}%` }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto overflow-x-visible px-6 py-6">
          {currentStep === 1 && (
            <div className="space-y-6">
              {/* Pool Name - Design System TextInput */}
              <div
                className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative size-full"
                data-name="text-input"
              >
                {/* Label Group */}
                <div
                  className="box-border content-stretch flex flex-row gap-2 h-5 items-center justify-start p-0 relative shrink-0 w-full"
                  data-name="label-group"
                >
                  <div className="basis-0 flex flex-col font-[family:var(--font-family-bold)] grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[color:var(--color-foreground)] text-[length:var(--text-sm)] text-left">
                    <p className="block leading-[1.2]">Name</p>
                  </div>
                </div>

                {/* Text Input Base */}
                <div className="bg-[color:var(--color-card)] max-h-12 relative rounded shrink-0 w-full" data-name="text-input-base">
                  <div className="flex flex-row items-center max-h-inherit overflow-clip relative size-full">
                    <div className="box-border content-stretch flex flex-row font-[family:var(--font-family-regular)] gap-4 items-center justify-start leading-[0] max-h-inherit not-italic px-4 py-[9px] relative text-[color:var(--color-muted-foreground)] text-[length:var(--text-base)] text-left w-full">
                      <div className="basis-0 grow min-h-px min-w-px relative shrink-0">
                        <input
                          type="text"
                          value={poolName}
                          onChange={(e) => setPoolName(e.target.value)}
                          placeholder="Enter license pool name"
                          maxLength={30}
                          className="w-full bg-transparent border-none outline-none text-[color:var(--color-foreground)] placeholder-[color:var(--color-muted-foreground)] font-[family:var(--font-family-regular)] text-[length:var(--text-base)] leading-[1.4]"
                        />
                      </div>
                      <div className="relative shrink-0 w-[27px]">
                        <p className="block leading-[1.4] text-right">{30 - poolName.length}</p>
                      </div>
                    </div>
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute border border-[color:var(--color-placeholder)] border-solid inset-[-0.5px] pointer-events-none rounded-[4.5px]"
                  />
                </div>
              </div>

              {/* Admin Selection - Design System MultiSelect */}
              <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative size-full">
                {/* Label Group */}
                <div className="box-border content-stretch flex flex-row gap-2 h-5 items-center justify-start leading-[0] not-italic p-0 relative shrink-0 w-full">
                  <div className="flex flex-col font-[family:var(--font-family-bold)] justify-center relative shrink-0 text-[color:var(--color-foreground)] text-[length:var(--text-sm)] text-left text-nowrap">
                    <p className="block leading-[1.2] whitespace-pre">Select group admins to manage this pool</p>
                  </div>
                  <div className="basis-0 flex flex-col font-[family:var(--font-family-regular)] grow justify-center min-h-px min-w-px relative shrink-0 text-[color:var(--color-muted-foreground)] text-[length:var(--text-xs)] text-right">
                    <p className="block leading-[1.4]">Optional</p>
                  </div>
                </div>

                {/* MultiSelect Base */}
                <div className="bg-[color:var(--color-card)] max-h-[230px] max-w-[800px] min-w-[280px] relative rounded shrink-0 w-full">
                  <div className="box-border content-stretch flex flex-col items-center justify-end max-h-inherit max-w-inherit min-w-inherit overflow-visible p-0 relative w-full">
                    {/* Selected Admin Pills */}
                    {selectedAdmins.length > 0 && (
                      <div className="relative shrink-0 w-full">
                        <div className="overflow-clip relative size-full">
                          <div className="box-border content-stretch flex flex-col gap-4 items-start justify-start pb-[5px] pt-4 px-4 relative w-full">
                            <div className="box-border content-stretch flex flex-col gap-2 items-start justify-start p-0 relative shrink-0 w-full">
                              <div className="[flex-flow:wrap] box-border content-center flex gap-1.5 items-center justify-start p-0 relative shrink-0 w-full">
                                {selectedAdmins.map(admin => (
                                  <div key={admin.id} className="bg-[color:var(--color-muted)] box-border content-stretch flex flex-row gap-1 items-center justify-start pl-0 pr-2.5 py-0 relative rounded-[60px] shrink-0">
                                    {/* Avatar */}
                                    <div className="relative rounded-[100px] shrink-0 size-[34px]">
                                      <div
                                        className="absolute bg-center bg-cover bg-no-repeat inset-0 rounded-[100px]"
                                        style={{ backgroundImage: `url('${imgAvatarSmNormal}')` }}
                                      >
                                        <div
                                          aria-hidden="true"
                                          className="absolute border border-[color:var(--color-muted)] border-solid inset-0 pointer-events-none rounded-[100px]"
                                        />
                                      </div>
                                    </div>
                                    {/* Admin Name */}
                                    <div className="font-[family:var(--font-family-bold)] leading-[0] not-italic relative shrink-0 text-[color:var(--color-foreground)] text-[length:var(--text-xs)] text-nowrap text-right tracking-[0.2004px]">
                                      <p className="adjustLetterSpacing block leading-[1.2] whitespace-pre">{admin.name.split(' ').map(n => n[0]).join('').slice(0, 2)}</p>
                                    </div>
                                    {/* Close Button */}
                                    <button onClick={() => handleAdminRemove(admin.id)} className="relative shrink-0 size-4">
                                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                                        <g id="close">
                                          <path d={svgPaths.p34548240} fill="var(--foreground)" id="Vector" />
                                        </g>
                                      </svg>
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {/* Input Field */}
                    <div className="max-h-12 relative shrink-0 w-full">
                      <div className="flex flex-row items-center max-h-inherit overflow-visible relative size-full">
                        <div className="box-border content-stretch flex flex-row gap-4 items-center justify-start max-h-inherit px-4 py-[9px] relative w-full">
                          <div className="font-[family:var(--font-family-regular)] leading-[0] not-italic relative shrink-0 text-[color:var(--color-muted-foreground)] text-[length:var(--text-base)] text-left w-full">
                            <input
                              type="text"
                              value={adminSearchQuery}
                              onChange={(e) => setAdminSearchQuery(e.target.value)}
                              placeholder="Enter name or email"
                              className="w-full bg-transparent border-none outline-none text-[color:var(--color-foreground)] placeholder-[color:var(--color-muted-foreground)]"
                              autoComplete="off"
                            />
                          </div>
                        </div>
                      </div>
                      
                      {/* Search Results */}
                      {filteredUsersForAdmin.length > 0 && (
                        <div className="absolute top-full left-0 right-0 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg mt-1 max-h-48 overflow-y-auto z-50 shadow-lg">
                          {filteredUsersForAdmin.slice(0, 5).map(user => (
                            <button
                              key={user.id}
                              onClick={() => handleAdminSelect(user)}
                              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[color:var(--color-surface)] border-b border-[color:var(--color-border)] last:border-b-0"
                            >
                              <div className="w-8 h-8 bg-[color:var(--color-primary)] text-[color:var(--color-primary-foreground)] rounded-full flex items-center justify-center text-[length:var(--text-sm)] font-[family:var(--font-family-medium)]">
                                {user.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                              </div>
                              <div className="flex-1 text-left">
                                <div className="font-[family:var(--font-family-medium)] text-[color:var(--color-foreground)]">{user.name}</div>
                                <div className="text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">{user.email}</div>
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute border border-[color:var(--color-placeholder)] border-solid inset-[-0.5px] pointer-events-none rounded-[4.5px]"
                  />
                </div>

                {/* Helper Text */}
                <div
                  className="font-[family:var(--font-family-regular)] leading-[0] min-w-full not-italic relative shrink-0 text-[color:var(--color-muted-foreground)] text-[length:var(--text-xs)] text-left"
                  style={{ width: "min-content" }}
                >
                  <p className="block leading-[1.4]">
                    Pool managers will have permissions to invite new users directly to this pool. Note that a group admin can
                    only manage one pool
                  </p>
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-8">
              {/* Move or Add Users Section */}
              <div>
                <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[1.2] mb-4">Move or Add users to this license pool</h3>
                
                {/* Selected Users/Groups */}
                {selectedUsers.length > 0 && (
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-3 p-4 bg-[color:var(--color-surface)] rounded-lg border border-[color:var(--color-border)]">
                      {selectedUsers.map(item => (
                        'userCount' in item ? (
                          <GroupPill
                            key={item.id}
                            label={item.name}
                            userCount={item.userCount}
                            onRemove={() => handleUserRemove(item.id)}
                          />
                        ) : (
                          <div key={item.id} className="flex items-center gap-2 bg-[color:var(--color-card)] px-3 py-1 rounded-full border border-[color:var(--color-border)]">
                            <div className="w-6 h-6 bg-[color:var(--color-primary)] text-[color:var(--color-primary-foreground)] rounded-full flex items-center justify-center text-[length:var(--text-xs)] font-[family:var(--font-family-medium)]">
                              {item.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                            </div>
                            <span className="text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">{item.name}</span>
                            <button
                              onClick={() => handleUserRemove(item.id)}
                              className="text-[color:var(--color-placeholder)] hover:text-[color:var(--color-muted-foreground)]"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        )
                      ))}
                    </div>
                    <p className="text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] mt-2">
                      Total users selected: {totalUsersSelected}
                    </p>
                  </div>
                )}

                {/* Search Input - Design System Style */}
                <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start max-w-[800px] min-w-[280px] p-0 relative shrink-0 w-full">
                  {/* Label Group */}
                  <div className="box-border content-stretch flex flex-row gap-2 h-5 items-center justify-start leading-[0] not-italic p-0 relative shrink-0 w-full">
                    <div className="basis-0 flex flex-col font-[family:var(--font-family-bold)] grow justify-center min-h-px min-w-px relative shrink-0 text-[color:var(--color-foreground)] text-[length:var(--text-sm)] text-left">
                      <p className="block leading-[1.2]">Search users or group</p>
                    </div>
                    <div className="basis-0 flex flex-col font-[family:var(--font-family-regular)] grow justify-center min-h-px min-w-px relative shrink-0 text-[color:var(--color-muted-foreground)] text-[length:var(--text-xs)] text-right">
                      <p className="block leading-[1.4]">Optional</p>
                    </div>
                  </div>
                  
                  {/* Text Input Base */}
                  <div className="bg-[color:var(--color-card)] max-h-12 relative rounded shrink-0 w-full">
                    <div className="flex flex-row items-center max-h-inherit overflow-clip relative size-full">
                      <div className="box-border content-stretch flex flex-row gap-4 items-center justify-start max-h-inherit px-4 py-[9px] relative w-full">
                        <div className="basis-0 font-[family:var(--font-family-regular)] grow leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[color:var(--color-muted-foreground)] text-[length:var(--text-base)] text-left">
                          <input
                            type="text"
                            value={userSearchQuery}
                            onChange={(e) => setUserSearchQuery(e.target.value)}
                            placeholder="Enter name or email or group"
                            className="w-full bg-transparent border-none outline-none text-[color:var(--color-foreground)] placeholder-[color:var(--color-muted-foreground)] font-[family:var(--font-family-regular)] text-[length:var(--text-base)] leading-[1.4]"
                            autoComplete="off"
                          />
                        </div>
                      </div>
                    </div>
                    <div
                      aria-hidden="true"
                      className="absolute border border-[color:var(--color-placeholder)] border-solid inset-[-0.5px] pointer-events-none rounded-[4.5px]"
                    />
                  </div>
                  
                  {/* Search Results */}
                  {userSearchQuery && filteredUsersAndGroups.length > 0 && (
                    <div className="absolute top-full left-0 right-0 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg mt-1 max-h-64 overflow-y-auto z-10 shadow-lg">
                      {filteredUsersAndGroups.slice(0, 8).map(item => (
                        <button
                          key={item.id}
                          onClick={() => handleUserSelect(item)}
                          className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[color:var(--color-surface)] border-b border-[color:var(--color-border)] last:border-b-0"
                          disabled={selectedUsers.some(selected => selected.id === item.id)}
                        >
                          <div className="w-8 h-8 bg-[color:var(--color-primary)] text-[color:var(--color-primary-foreground)] rounded-full flex items-center justify-center text-[length:var(--text-sm)] font-[family:var(--font-family-medium)]">
                            {'userCount' in item ? <Users className="w-4 h-4" /> : 
                              item.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                          </div>
                          <div className="flex-1 text-left">
                            <div className="font-[family:var(--font-family-medium)] text-[color:var(--color-foreground)]">{item.name}</div>
                            <div className="text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
                              {'userCount' in item ? `${item.userCount} users` : 
                                ('email' in item ? item.email : 'User')}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* License Allocation Section */}
              <div>
                <h3 className="font-[family:var(--font-family-medium)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)] mb-4">Allocate licenses for this pool</h3>
                
                <div className="space-y-4">
                  {licenseAllocations.map(allocation => (
                    <div key={allocation.licenseType} className="flex items-center justify-between py-3 px-4 border border-[color:var(--color-border-strong)] rounded-lg">
                      <div className="flex-1">
                        <div className="font-[family:var(--font-family-medium)] text-[color:var(--color-foreground)]">{allocation.licenseType}</div>
                        <div className="text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
                          {allocation.available.toLocaleString()} available in default pool
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Input
                          type="number"
                          value={allocation.allocated || ''}
                          onChange={(e) => handleLicenseAllocationChange(allocation.licenseType, e.target.value)}
                          placeholder="0"
                          className="w-24 text-center"
                          min="0"
                          max={allocation.available}
                        />
                        <span className="text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">licenses</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Warning Banner */}
                <div className="bg-[color:var(--color-warning-light)] box-border content-stretch flex flex-row gap-4 items-start justify-start overflow-clip p-[16px] relative rounded-2xl shrink-0 w-full mx-[0px] my-[16px]">
                  {/* Warning Icon */}
                  <div className="relative shrink-0 size-8">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                      <g>
                        <path d="M4.56733 27.064C4.34133 27.064 4.13833 27.0088 3.95833 26.8983C3.77833 26.7879 3.63844 26.6422 3.53867 26.4613C3.43467 26.2818 3.37744 26.0873 3.367 25.878C3.35655 25.6687 3.413 25.4613 3.53633 25.256L14.9507 5.53867C15.0742 5.33333 15.2287 5.18156 15.414 5.08333C15.5996 4.98511 15.7949 4.936 16 4.936C16.2051 4.936 16.4004 4.98511 16.586 5.08333C16.7713 5.18156 16.9258 5.33333 17.0493 5.53867L28.4637 25.256C28.587 25.4613 28.6434 25.6687 28.633 25.878C28.6226 26.0873 28.5653 26.2818 28.4613 26.4613C28.3616 26.6422 28.2217 26.7879 28.0417 26.8983C27.8617 27.0088 27.6587 27.064 27.4327 27.064H4.56733ZM5.93333 25.064H26.0667L16 7.73067L5.93333 25.064ZM16 23.4743C16.3051 23.4743 16.5609 23.3711 16.7673 23.1647C16.9738 22.9582 17.077 22.7024 17.077 22.3973C17.077 22.0922 16.9738 21.8364 16.7673 21.63C16.5609 21.4236 16.3051 21.3203 16 21.3203C15.6949 21.3203 15.4391 21.4236 15.2327 21.63C15.0262 21.8364 14.923 22.0922 14.923 22.3973C14.923 22.7024 15.0262 22.9582 15.2327 23.1647C15.4391 23.3711 15.6949 23.4743 16 23.4743ZM16.0003 19.987C16.2839 19.987 16.5213 19.8912 16.7127 19.6997C16.9042 19.5079 17 19.2703 17 18.987V14.3203C17 14.037 16.9041 13.7996 16.7123 13.608C16.5206 13.4162 16.283 13.3203 15.9997 13.3203C15.7161 13.3203 15.4787 13.4162 15.2873 13.608C15.0958 13.7996 15 14.037 15 14.3203V18.987C15 19.2703 15.0959 19.5079 15.2877 19.6997C15.4794 19.8912 15.717 19.987 16.0003 19.987Z" fill="var(--warning-text)" />
                      </g>
                    </svg>
                  </div>
                  
                  {/* Warning Text */}
                  <div className="basis-0 box-border content-stretch flex flex-col gap-2 grow items-start justify-end min-h-px min-w-px p-0 relative shrink-0">
                    <div className="relative shrink-0 w-full">
                      <div className="flex flex-row items-center justify-center relative size-full">
                        <div className="box-border content-stretch flex flex-row items-center justify-center pl-0 pr-8 py-0 relative w-full">
                          <div className="basis-0 font-[family:var(--font-family-regular)] grow leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[color:var(--color-foreground)] text-[length:var(--text-sm)] text-left">
                            <p className="block leading-[1.4]">
                              Licenses will be moved from the default license pool to this new pool.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-8">
              <div>
                <h3 className="font-[family:var(--font-family-medium)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)] mb-6">Review and create pool</h3>
                
                {/* Pool Summary */}
                <div className="space-y-4">
                  {/* Pool Details */}
                  <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-sm">
                    <div className="flex items-center gap-3 p-4 border-b border-[color:var(--color-border)] bg-[color:var(--color-surface)] rounded-t-lg">
                      <div className="w-8 h-8 bg-[color:var(--color-info-light)] rounded-lg flex items-center justify-center">
                        <Info className="w-4 h-4 text-[color:var(--color-info)]" />
                      </div>
                      <h4 className="font-[family:var(--font-family-bold)] text-[color:var(--color-foreground)]">Pool Details</h4>
                    </div>
                    <div className="p-4 space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-[color:var(--color-muted-foreground)]">Pool name:</span>
                        <span className="font-[family:var(--font-family-bold)] text-[color:var(--color-foreground)]">{poolName}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[color:var(--color-muted-foreground)]">Total number of users:</span>
                        <span className="font-[family:var(--font-family-bold)] text-[color:var(--color-foreground)]">{totalUsersSelected.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Pool Managers */}
                  <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-sm">
                    <div className="flex items-center gap-3 p-4 border-b border-[color:var(--color-border)] bg-[color:var(--color-surface)] rounded-t-lg">
                      <div className="w-8 h-8 bg-[color:var(--color-brand-muted)] rounded-lg flex items-center justify-center">
                        <Shield className="w-4 h-4 text-[color:var(--color-brand)]" />
                      </div>
                      <h4 className="font-[family:var(--font-family-bold)] text-[color:var(--color-foreground)]">Pool Managers</h4>
                    </div>
                    <div className="p-4">
                      {selectedAdmins.length > 0 ? (
                        <div className="space-y-2">
                          {selectedAdmins.map(admin => (
                            <div key={admin.id} className="flex items-center gap-3">
                              <div className="w-6 h-6 bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] rounded-full flex items-center justify-center text-[length:var(--text-xs)] font-[family:var(--font-family-bold)]">
                                {admin.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                              </div>
                              <span className="text-[color:var(--color-foreground)]">{admin.name}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-2">
                          <span className="text-[color:var(--color-muted-foreground)] text-[length:var(--text-sm)]">No managers assigned</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* License Allocation */}
                  <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-sm">
                    <div className="flex items-center gap-3 p-4 border-b border-[color:var(--color-border)] bg-[color:var(--color-surface)] rounded-t-lg">
                      <div className="w-8 h-8 bg-[color:var(--color-success-light)] rounded-lg flex items-center justify-center">
                        <Target className="w-4 h-4 text-[color:var(--color-success)]" />
                      </div>
                      <h4 className="font-[family:var(--font-family-bold)] text-[color:var(--color-foreground)]">License Allocation</h4>
                    </div>
                    <div className="p-4">
                      <div className="space-y-3">
                        {licenseAllocations
                          .filter(allocation => allocation.allocated > 0)
                          .map(allocation => (
                            <div key={allocation.licenseType} className="flex justify-between items-center">
                              <span className="text-[color:var(--color-foreground)]">{allocation.licenseType}</span>
                              <span className="font-[family:var(--font-family-bold)] text-[color:var(--color-foreground)]">{allocation.allocated.toLocaleString()}</span>
                            </div>
                          ))}
                      </div>
                      {licenseAllocations.filter(allocation => allocation.allocated > 0).length === 0 && (
                        <div className="text-center py-2">
                          <span className="text-[color:var(--color-muted-foreground)] text-[length:var(--text-sm)]">No licenses allocated</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-[color:var(--color-card)] border-t border-[color:var(--color-border-strong)] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {currentStep > 1 && (
              <Button 
                variant="outline" 
                onClick={handleBack}
              >
                Back
              </Button>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
              Step {currentStep} of 3
            </span>
            
            {currentStep < 3 ? (
              <Button 
                onClick={handleNext}
                disabled={currentStep === 1 ? !canProceedStep1 : !canProceedStep2}
              >
                Next
              </Button>
            ) : (
              <Button 
                onClick={handleCreate}
                disabled={!canProceedStep2}
              >
                Create pool
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}