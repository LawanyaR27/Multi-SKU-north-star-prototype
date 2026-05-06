import { useState } from "react";
import { X, Plus, Trash2, Users, Building2 } from "lucide-react";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";

interface User {
  id: string;
  name: string;
  email: string;
  licensePool: string;
  groups: string[];
  avatar: string;
  department?: string;
}

interface Group {
  name: string;
  userCount: number;
}

interface LicensePool {
  id: string;
  name: string;
  isDefault: boolean;
}

interface CreateAutoAssignmentRuleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateRule: (rule: {
    name: string;
    licenseType: string;
    selectedUsers: string[];
    selectedGroups: string[];
    selectedLicensePools: string[];
  }) => void;
  users?: User[];
}

// Mock data for groups and license pools
const mockGroups: Group[] = [
  { name: 'Marketing', userCount: 45 },
  { name: 'Engineering', userCount: 120 },
  { name: 'Sales', userCount: 78 },
  { name: 'Design', userCount: 32 },
  { name: 'Product', userCount: 56 },
  { name: 'Customer Success', userCount: 28 },
];

const mockLicensePools: LicensePool[] = [
  { id: 'default', name: 'Default license pool', isDefault: true },
  { id: 'marketing', name: 'Marketing', isDefault: false },
  { id: 'engineering', name: 'Engineering', isDefault: false },
  { id: 'sales', name: 'Sales', isDefault: false },
];

const licenseTypes = [
  'Enterprise',
  'AI Readiness',
  'AI Growth'
];

export function CreateAutoAssignmentRuleModal({
  isOpen,
  onClose,
  onCreateRule,
  users = []
}: CreateAutoAssignmentRuleModalProps) {
  const [ruleName, setRuleName] = useState('');
  const [selectedLicenseType, setSelectedLicenseType] = useState('');
  const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set());
  const [selectedGroups, setSelectedGroups] = useState<Set<string>>(new Set());
  const [selectedLicensePools, setSelectedLicensePools] = useState<Set<string>>(new Set());
  const [activeTab, setActiveTab] = useState<'users' | 'groups' | 'pools'>('groups');

  const handleSave = () => {
    if (!ruleName.trim() || !selectedLicenseType) {
      return;
    }

    onCreateRule({
      name: ruleName.trim(),
      licenseType: selectedLicenseType,
      selectedUsers: Array.from(selectedUsers),
      selectedGroups: Array.from(selectedGroups),
      selectedLicensePools: Array.from(selectedLicensePools)
    });

    // Reset form
    setRuleName('');
    setSelectedLicenseType('');
    setSelectedUsers(new Set());
    setSelectedGroups(new Set());
    setSelectedLicensePools(new Set());
    onClose();
  };

  const handleCancel = () => {
    // Reset form
    setRuleName('');
    setSelectedLicenseType('');
    setSelectedUsers(new Set());
    setSelectedGroups(new Set());
    setSelectedLicensePools(new Set());
    onClose();
  };

  const handleUserSelection = (userId: string, checked: boolean) => {
    const newSelected = new Set(selectedUsers);
    if (checked) {
      newSelected.add(userId);
    } else {
      newSelected.delete(userId);
    }
    setSelectedUsers(newSelected);
  };

  const handleGroupSelection = (groupName: string, checked: boolean) => {
    const newSelected = new Set(selectedGroups);
    if (checked) {
      newSelected.add(groupName);
    } else {
      newSelected.delete(groupName);
    }
    setSelectedGroups(newSelected);
  };

  const handleLicensePoolSelection = (poolName: string, checked: boolean) => {
    const newSelected = new Set(selectedLicensePools);
    if (checked) {
      newSelected.add(poolName);
    } else {
      newSelected.delete(poolName);
    }
    setSelectedLicensePools(newSelected);
  };

  const totalSelections = selectedUsers.size + selectedGroups.size + selectedLicensePools.size;
  const isFormValid = ruleName.trim() && selectedLicenseType && totalSelections > 0;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-[color:var(--color-foreground)]/50 flex items-center justify-center z-50">
      <div className="bg-[color:var(--color-card)] rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[color:var(--color-border-strong)]">
          <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-xl)] text-[color:var(--color-foreground)]">
            Create auto assignment rule
          </h2>
          <button 
            onClick={handleCancel}
            className="text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          {/* Rule Name */}
          <div className="space-y-2">
            <Label className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]">
              Rule name *
            </Label>
            <input
              type="text"
              value={ruleName}
              onChange={(e) => setRuleName(e.target.value)}
              placeholder="Enter a name for this rule"
              className="w-full px-3 py-2 border border-[color:var(--color-border-strong)] rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-base)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)]"
            />
          </div>

          {/* License Type */}
          <div className="space-y-2">
            <Label className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]">
              License type *
            </Label>
            <Select value={selectedLicenseType} onValueChange={setSelectedLicenseType}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select license type" />
              </SelectTrigger>
              <SelectContent>
                {licenseTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
              Users requesting this license type will be auto-assigned if they match the criteria below.
            </p>
          </div>

          {/* Selection Criteria */}
          <div className="space-y-4">
            <div>
              <Label className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]">
                Auto-assign to users from *
              </Label>
              <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] mt-1">
                Select groups, license pools, or individual users who should be auto-approved for {selectedLicenseType || 'this license type'} requests.
              </p>
            </div>

            {/* Tabs */}
            <div className="border-b border-[color:var(--color-border-strong)]">
              <nav className="flex gap-4">
                <button
                  onClick={() => setActiveTab('groups')}
                  className={`px-1 py-2 border-b-2 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] transition-colors ${
                    activeTab === 'groups' 
                      ? 'border-[color:var(--color-brand)] text-[color:var(--color-brand)]' 
                      : 'border-transparent text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)]'
                  }`}
                >
                  Groups ({selectedGroups.size})
                </button>
                <button
                  onClick={() => setActiveTab('pools')}
                  className={`px-1 py-2 border-b-2 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] transition-colors ${
                    activeTab === 'pools' 
                      ? 'border-[color:var(--color-brand)] text-[color:var(--color-brand)]' 
                      : 'border-transparent text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)]'
                  }`}
                >
                  License Pools ({selectedLicensePools.size})
                </button>
                <button
                  onClick={() => setActiveTab('users')}
                  className={`px-1 py-2 border-b-2 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] transition-colors ${
                    activeTab === 'users' 
                      ? 'border-[color:var(--color-brand)] text-[color:var(--color-brand)]' 
                      : 'border-transparent text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)]'
                  }`}
                >
                  Individual Users ({selectedUsers.size})
                </button>
              </nav>
            </div>

            {/* Tab Content */}
            <div className="space-y-3 max-h-60 overflow-y-auto">
              {activeTab === 'groups' && (
                <div className="space-y-3">
                  {mockGroups.map((group) => (
                    <div key={group.name} className="flex items-center gap-3 p-3 hover:bg-[color:var(--color-surface)] rounded-lg transition-colors">
                      <Checkbox
                        checked={selectedGroups.has(group.name)}
                        onCheckedChange={(checked) => handleGroupSelection(group.name, checked)}
                        className="data-[state=checked]:bg-[color:var(--color-brand)] data-[state=checked]:border-[color:var(--color-brand)]"
                      />
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-8 h-8 bg-[color:var(--color-brand)] rounded-full flex items-center justify-center">
                          <Building2 className="w-4 h-4 text-[color:var(--color-primary-foreground)]" />
                        </div>
                        <div className="flex-1">
                          <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                            {group.name}
                          </div>
                          <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)]">
                            {group.userCount} users
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'pools' && (
                <div className="space-y-3">
                  {mockLicensePools.map((pool) => (
                    <div key={pool.id} className="flex items-center gap-3 p-3 hover:bg-[color:var(--color-surface)] rounded-lg transition-colors">
                      <Checkbox
                        checked={selectedLicensePools.has(pool.name)}
                        onCheckedChange={(checked) => handleLicensePoolSelection(pool.name, checked)}
                        className="data-[state=checked]:bg-[color:var(--color-brand)] data-[state=checked]:border-[color:var(--color-brand)]"
                      />
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-8 h-8 bg-[color:var(--color-brand)] rounded-full flex items-center justify-center">
                          <Building2 className="w-4 h-4 text-[color:var(--color-primary-foreground)]" />
                        </div>
                        <div className="flex-1">
                          <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                            {pool.name}
                            {pool.isDefault && (
                              <span className="ml-2 px-2 py-0.5 bg-[color:var(--color-brand-muted)] text-[color:var(--color-brand)] rounded text-[length:var(--text-xs)] font-[family:var(--font-family-bold)]">
                                Default
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'users' && (
                <div className="space-y-3">
                  {users.map((user) => (
                    <div key={user.id} className="flex items-center gap-3 p-3 hover:bg-[color:var(--color-surface)] rounded-lg transition-colors">
                      <Checkbox
                        checked={selectedUsers.has(user.id)}
                        onCheckedChange={(checked) => handleUserSelection(user.id, checked)}
                        className="data-[state=checked]:bg-[color:var(--color-brand)] data-[state=checked]:border-[color:var(--color-brand)]"
                      />
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-8 h-8 bg-[color:var(--color-brand)] rounded-full flex items-center justify-center text-[color:var(--color-primary-foreground)] font-[family:var(--font-family-bold)] text-[length:var(--text-sm)]">
                          {user.avatar}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] truncate">
                            {user.name}
                          </div>
                          <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] truncate">
                            {user.email}
                          </div>
                          {user.department && (
                            <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-placeholder)] truncate">
                              {user.department}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                  {users.length === 0 && (
                    <div className="text-center py-4">
                      <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
                        No users available
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Summary */}
          {totalSelections > 0 && (
            <div className="bg-[color:var(--color-surface)] border border-[color:var(--color-border)] rounded-lg p-4">
              <h4 className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] mb-2">
                Rule Summary
              </h4>
              <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
                Users requesting <strong>{selectedLicenseType || '[License Type]'}</strong> licenses will be auto-approved if they are:
              </p>
              <ul className="mt-2 space-y-1">
                {selectedGroups.size > 0 && (
                  <li className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
                    • Part of {selectedGroups.size} selected group{selectedGroups.size > 1 ? 's' : ''}
                  </li>
                )}
                {selectedLicensePools.size > 0 && (
                  <li className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
                    • From {selectedLicensePools.size} selected license pool{selectedLicensePools.size > 1 ? 's' : ''}
                  </li>
                )}
                {selectedUsers.size > 0 && (
                  <li className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
                    • {selectedUsers.size} individually selected user{selectedUsers.size > 1 ? 's' : ''}
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-[color:var(--color-border-strong)]">
          <Button
            variant="outline"
            onClick={handleCancel}
            className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)]"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={!isFormValid}
            className="bg-[color:var(--color-brand)] hover:bg-[color:var(--color-brand-hover)] text-[color:var(--color-primary-foreground)] font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Create rule
          </Button>
        </div>
      </div>
    </div>
  );
}