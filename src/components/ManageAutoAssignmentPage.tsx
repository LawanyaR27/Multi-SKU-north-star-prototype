import { useState } from "react";
import { ChevronLeft, Plus, AlertTriangle, Trash2, Search, Check, X } from "lucide-react";
import { Switch } from "./ui/switch";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { CreateAutoAssignmentRuleModal } from "./CreateAutoAssignmentRuleModal";
import { UserProfileHoverCard } from "./UserProfileHoverCard";

interface LicenseAssignmentRule {
  id: string;
  name: string;
  description: string;
  licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth';
  licensePool: string;
}

interface User {
  id: string;
  name: string;
  email: string;
  licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null;
  avatar: string;
  department?: string;
  isAdmin?: boolean;
  hasGroupAdmin?: boolean;
}

interface UserAssignment {
  userId: string;
  assignmentId: string;
  assignmentType: 'Course' | 'Path' | 'Lab' | 'Assessment' | 'Badge';
  assignedDate: string;
  assignedBy: string;
}

interface ManageAutoAssignmentPageProps {
  users?: User[];
  userAssignments?: UserAssignment[];
  onAddAssignments?: (assignments: UserAssignment[]) => void;
  onBack: () => void;
}

// Mock license assignment rules data (similar to screenshot)
const mockLicenseAssignmentRules: LicenseAssignmentRule[] = [
  {
    id: 'rule-1',
    name: 'Enterprise Auto-Assignment',
    description: 'Users requesting Enterprise licenses from license pools: Marketing will be auto-assigned',
    licenseType: 'Enterprise',
    licensePool: 'Marketing'
  }
];

export function ManageAutoAssignmentPage({ 
  users = [], 
  userAssignments = [],
  onAddAssignments,
  onBack
}: ManageAutoAssignmentPageProps) {
  const [autoAssignEnabled, setAutoAssignEnabled] = useState(true); // Keep in green state
  const [emailNotificationsEnabled, setEmailNotificationsEnabled] = useState(false);
  const [rules, setRules] = useState<LicenseAssignmentRule[]>(mockLicenseAssignmentRules);
  const [adminNotificationSetting, setAdminNotificationSetting] = useState<'all-admin' | 'all-group-admin' | 'specific-admins'>('all-admin');
  const [selectedAdminsForNotifications, setSelectedAdminsForNotifications] = useState<Set<string>>(new Set());
  const [adminSearchTerm, setAdminSearchTerm] = useState('');
  const [showAdminSelector, setShowAdminSelector] = useState(false);
  const [isCreateRuleModalOpen, setIsCreateRuleModalOpen] = useState(false);

  const handleDeleteRule = (ruleId: string) => {
    setRules(prevRules => prevRules.filter(rule => rule.id !== ruleId));
  };

  const handleCreateRule = () => {
    setIsCreateRuleModalOpen(true);
  };

  const handleCreateRuleModalClose = () => {
    setIsCreateRuleModalOpen(false);
  };

  const handleCreateNewRule = (ruleData: {
    name: string;
    licenseType: string;
    selectedUsers: string[];
    selectedGroups: string[];
    selectedLicensePools: string[];
  }) => {
    // Create description based on selections
    let description = `Users requesting ${ruleData.licenseType} licenses`;
    
    const criteria: string[] = [];
    if (ruleData.selectedGroups.length > 0) {
      criteria.push(`from group${ruleData.selectedGroups.length > 1 ? 's' : ''}: ${ruleData.selectedGroups.join(', ')}`);
    }
    if (ruleData.selectedLicensePools.length > 0) {
      criteria.push(`from license pool${ruleData.selectedLicensePools.length > 1 ? 's' : ''}: ${ruleData.selectedLicensePools.join(', ')}`);
    }
    if (ruleData.selectedUsers.length > 0) {
      const userNames = ruleData.selectedUsers.map(userId => {
        const user = users.find(u => u.id === userId);
        return user ? user.name : userId;
      });
      criteria.push(`specific users: ${userNames.join(', ')}`);
    }
    
    if (criteria.length > 0) {
      description += ` ${criteria.join(' or ')} will be auto-assigned`;
    } else {
      description += ` will be auto-assigned`;
    }

    const newRule: LicenseAssignmentRule = {
      id: `rule-${Date.now()}`,
      name: ruleData.name,
      description: description,
      licenseType: ruleData.licenseType as 'Enterprise' | 'AI Readiness' | 'AI Growth',
      licensePool: ruleData.selectedLicensePools.length > 0 ? ruleData.selectedLicensePools[0] : 'Default'
    };

    setRules(prevRules => [...prevRules, newRule]);
    setIsCreateRuleModalOpen(false);
  };

  // Filter admins and group admins based on search term
  const adminUsers = users.filter(user => user.isAdmin || user.hasGroupAdmin);
  const filteredAdmins = adminUsers.filter(user => 
    user.name.toLowerCase().includes(adminSearchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(adminSearchTerm.toLowerCase())
  );

  // Handle admin selection for notifications
  const handleAdminSelection = (adminId: string, checked: boolean) => {
    const newSelected = new Set(selectedAdminsForNotifications);
    if (checked) {
      newSelected.add(adminId);
    } else {
      newSelected.delete(adminId);
    }
    setSelectedAdminsForNotifications(newSelected);
  };

  // Handle select all admins
  const handleSelectAllAdmins = (checked: boolean) => {
    if (checked) {
      setSelectedAdminsForNotifications(new Set(filteredAdmins.map(admin => admin.id)));
    } else {
      setSelectedAdminsForNotifications(new Set());
    }
  };

  // Check if all filtered admins are selected
  const isAllAdminsSelected = filteredAdmins.length > 0 && 
    filteredAdmins.every(admin => selectedAdminsForNotifications.has(admin.id));
  
  const isAdminIndeterminate = selectedAdminsForNotifications.size > 0 && !isAllAdminsSelected;

  return (
    <div className="max-w-7xl ml-[16px] mr-auto space-y-6 px-[24px] py-[21px]">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-brand)] hover:text-[color:var(--color-brand-hover)] transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        Back to License Requests
      </button>

      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="font-[family:var(--font-family-bold)] text-[length:var(--text-2xl)] text-[color:var(--color-foreground)] leading-[38.4px]">
          Manage auto assignment
        </h1>
        <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)] leading-[25.2px]">
          Configure auto assignment rules and email notifications for license requests.
        </p>
      </div>

      {/* Auto Assignment Settings */}
      <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg p-6 space-y-6">
        <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-xl)] text-[color:var(--color-foreground)] leading-[24px]">
          Auto assignment settings
        </h2>

        {/* Enable Auto Assignment Toggle */}
        <div className="flex items-start justify-between">
          <div className="space-y-2 flex-1">
            <div className="flex items-center gap-3">
              <Label 
                htmlFor="auto-assign-toggle"
                className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]"
              >
                Enable auto assignment
              </Label>
              <Switch 
                id="auto-assign-toggle"
                checked={autoAssignEnabled}
                onCheckedChange={setAutoAssignEnabled}
              />
            </div>
            <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px]">
              When enabled, license requests that match your rules will be automatically approved and licenses assigned.
            </p>
            
            {/* SCIM Warning */}
            {autoAssignEnabled && (
              <div className="flex items-start gap-3 p-3 bg-[color:var(--color-warning-light)] border border-[color:var(--color-warning)] rounded-lg">
                <AlertTriangle className="w-5 h-5 text-[color:var(--color-warning-text)] flex-shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-warning-text)]">
                    SCIM users excluded
                  </p>
                  <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-warning-text)] leading-[19.6px]">
                    Auto assignment will not work for SCIM-enabled users. These users will continue to require manual approval.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Auto Assignment Rules Section - Now nested under the toggle */}
        {autoAssignEnabled && (
          <div className="space-y-4 pl-6 border-l-2 border-[color:var(--color-border-strong)]">
            <div className="flex items-center justify-between">
              <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)] leading-[21.6px]">
                Auto assignment rules
              </h3>
              <Button
                onClick={handleCreateRule}
                className="bg-[color:var(--color-brand)] hover:bg-[color:var(--color-brand-hover)] text-[color:var(--color-primary-foreground)] font-[family:var(--font-family-bold)] text-[length:var(--text-sm)]"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create rule
              </Button>
            </div>

            {/* Rules List */}
            <div className="space-y-3">
              {rules.map((rule) => (
                <div key={rule.id} className="bg-[color:var(--color-surface)] border border-[color:var(--color-border-strong)] rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-2 h-2 bg-[color:var(--color-brand)] rounded-full"></span>
                        <h4 className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]">
                          {rule.name}
                        </h4>
                      </div>
                      <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px]">
                        {rule.description}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeleteRule(rule.id)}
                      className="text-[color:var(--color-destructive)] hover:opacity-80 font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] flex items-center gap-1 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}

              {rules.length === 0 && (
                <div className="text-center py-8">
                  <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)] mb-4">
                    No auto assignment rules have been created yet.
                  </p>
                  <Button
                    onClick={handleCreateRule}
                    className="bg-[color:var(--color-brand)] hover:bg-[color:var(--color-brand-hover)] text-[color:var(--color-primary-foreground)] font-[family:var(--font-family-bold)] text-[length:var(--text-sm)]"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Create your first rule
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Email Notifications Toggle */}
        <div className="flex items-start justify-between">
          <div className="space-y-2 flex-1">
            <div className="flex items-center gap-3">
              <Label 
                htmlFor="email-notifications-toggle"
                className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]"
              >
                Email notifications for license requests
              </Label>
              <Switch 
                id="email-notifications-toggle"
                checked={emailNotificationsEnabled}
                onCheckedChange={setEmailNotificationsEnabled}
              />
            </div>
            <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px]">
              Send email notifications to admins when learners submit license requests. Select which admins should receive these notifications.
            </p>

            {/* Admin Selection Interface - shown when email notifications is enabled */}
            {emailNotificationsEnabled && (
              <div className="space-y-4 pl-6 border-l-2 border-[color:var(--color-border-strong)] mt-4">
                <div>
                  <h4 className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] mb-4">
                    Who should receive notifications?
                  </h4>

                  {/* Radio Button Options */}
                  <RadioGroup 
                    value={adminNotificationSetting} 
                    onValueChange={setAdminNotificationSetting}
                    className="space-y-4"
                  >
                    {/* All Admins */}
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem 
                        value="all-admin" 
                        id="all-admin"
                        className="text-[color:var(--color-brand)] border-[color:var(--color-brand)] data-[state=checked]:bg-[color:var(--color-brand)]"
                      />
                      <div className="flex-1">
                        <Label 
                          htmlFor="all-admin" 
                          className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] cursor-pointer"
                        >
                          All admins
                        </Label>
                        <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] mt-1">
                          All system administrators will receive notifications ({users.filter(u => u.isAdmin).length} admins)
                        </p>
                      </div>
                    </div>

                    {/* All Group Admins */}
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem 
                        value="all-group-admin" 
                        id="all-group-admin"
                        className="text-[color:var(--color-brand)] border-[color:var(--color-brand)] data-[state=checked]:bg-[color:var(--color-brand)]"
                      />
                      <div className="flex-1">
                        <Label 
                          htmlFor="all-group-admin" 
                          className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] cursor-pointer"
                        >
                          All group admins
                        </Label>
                        <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] mt-1">
                          All group administrators will receive notifications ({users.filter(u => u.hasGroupAdmin).length} group admins)
                        </p>
                      </div>
                    </div>

                    {/* Specific Admins */}
                    <div className="flex items-start space-x-3">
                      <RadioGroupItem 
                        value="specific-admins" 
                        id="specific-admins"
                        className="text-[color:var(--color-brand)] border-[color:var(--color-brand)] data-[state=checked]:bg-[color:var(--color-brand)] mt-0.5"
                      />
                      <div className="flex-1">
                        <Label 
                          htmlFor="specific-admins" 
                          className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] cursor-pointer"
                        >
                          Specific admins
                        </Label>
                        <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] mt-1 mb-3">
                          Choose specific administrators to receive notifications
                        </p>

                        {/* Specific Admin Selection - shown when "specific-admins" is selected */}
                        {adminNotificationSetting === 'specific-admins' && (
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
                                {selectedAdminsForNotifications.size} of {adminUsers.length} admins selected
                              </span>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setShowAdminSelector(!showAdminSelector)}
                                className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)]"
                              >
                                {showAdminSelector ? 'Done' : 'Select Admins'}
                              </Button>
                            </div>

                            {showAdminSelector && (
                              <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg p-4 space-y-4">
                                {/* Search */}
                                <div className="relative">
                                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[color:var(--color-placeholder)]" />
                                  <input
                                    type="text"
                                    placeholder="Search admins by name or email"
                                    value={adminSearchTerm}
                                    onChange={(e) => setAdminSearchTerm(e.target.value)}
                                    className="w-full pl-10 pr-4 py-2 border border-[color:var(--color-border-strong)] rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-base)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)]"
                                  />
                                </div>

                                {/* Select All */}
                                <div className="flex items-center gap-3 p-3 bg-[color:var(--color-surface)] rounded-lg">
                                  <Checkbox
                                    checked={isAllAdminsSelected}
                                    onCheckedChange={handleSelectAllAdmins}
                                    className="data-[state=checked]:bg-[color:var(--color-brand)] data-[state=checked]:border-[color:var(--color-brand)]"
                                  />
                                  <Label className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                                    Select all admins {filteredAdmins.length !== adminUsers.length && `(${filteredAdmins.length} filtered)`}
                                  </Label>
                                </div>

                                {/* Admins List */}
                                <div className="max-h-60 overflow-y-auto space-y-2">
                                  {filteredAdmins.map((admin) => (
                                    <div key={admin.id} className="flex items-center gap-3 p-2 hover:bg-[color:var(--color-surface)] rounded-lg transition-colors">
                                      <Checkbox
                                        checked={selectedAdminsForNotifications.has(admin.id)}
                                        onCheckedChange={(checked) => handleAdminSelection(admin.id, checked)}
                                        className="data-[state=checked]:bg-[color:var(--color-brand)] data-[state=checked]:border-[color:var(--color-brand)]"
                                      />
                                      <div className="flex items-center gap-3 flex-1">
                                        <div className="w-8 h-8 bg-[color:var(--color-brand)] rounded-full flex items-center justify-center text-[color:var(--color-primary-foreground)] font-[family:var(--font-family-bold)] text-[length:var(--text-sm)]">
                                          {admin.avatar}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                          <div className="flex items-center gap-2">
                                            <UserProfileHoverCard user={admin}>
                                              <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] truncate cursor-pointer hover:text-[color:var(--color-brand)] transition-colors">
                                                {admin.name}
                                              </div>
                                            </UserProfileHoverCard>
                                            {admin.isAdmin && (
                                              <span className="px-2 py-0.5 bg-[color:var(--color-brand-muted)] text-[color:var(--color-brand)] rounded text-[length:var(--text-xs)] font-[family:var(--font-family-bold)]">
                                                Admin
                                              </span>
                                            )}
                                            {admin.hasGroupAdmin && (
                                              <span className="px-2 py-0.5 bg-[color:var(--color-success-light)] text-[color:var(--color-success-dark)] rounded text-[length:var(--text-xs)] font-[family:var(--font-family-bold)]">
                                                Group Admin
                                              </span>
                                            )}
                                          </div>
                                          {admin.department && (
                                            <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-placeholder)] truncate mt-1">
                                              {admin.department}
                                            </div>
                                          )}
                                        </div>
                                      </div>
                                    </div>
                                  ))}

                                  {filteredAdmins.length === 0 && (
                                    <div className="text-center py-4">
                                      <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
                                        No admins found matching "{adminSearchTerm}"
                                      </p>
                                    </div>
                                  )}
                                </div>
                              </div>
                            )}

                            {/* Selected Admins Summary - shown when admins are selected but selector is closed */}
                            {selectedAdminsForNotifications.size > 0 && !showAdminSelector && (
                              <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg p-3">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                                    Selected admins for notifications
                                  </span>
                                  <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)]">
                                    {selectedAdminsForNotifications.size} selected
                                  </span>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                  {Array.from(selectedAdminsForNotifications).slice(0, 5).map(adminId => {
                                    const admin = users.find(u => u.id === adminId);
                                    return admin ? (
                                      <div key={adminId} className="flex items-center gap-2 bg-[color:var(--color-card)] text-[color:var(--color-brand)] px-2 py-1 rounded-lg text-[length:var(--text-xs)] font-[family:var(--font-family-bold)]">
                                        {admin.name}
                                        <button
                                          onClick={() => handleAdminSelection(adminId, false)}
                                          className="hover:text-[color:var(--color-brand-hover)] transition-colors"
                                        >
                                          <X className="w-3 h-3" />
                                        </button>
                                      </div>
                                    ) : null;
                                  })}
                                  {selectedAdminsForNotifications.size > 5 && (
                                    <div className="bg-[color:var(--color-card)] text-[color:var(--color-muted-foreground)] px-2 py-1 rounded-lg text-[length:var(--text-xs)] font-[family:var(--font-family-regular)]">
                                      +{selectedAdminsForNotifications.size - 5} more
                                    </div>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </RadioGroup>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Create Auto Assignment Rule Modal */}
      <CreateAutoAssignmentRuleModal
        isOpen={isCreateRuleModalOpen}
        onClose={handleCreateRuleModalClose}
        onCreateRule={handleCreateNewRule}
        users={users}
      />
    </div>
  );
}