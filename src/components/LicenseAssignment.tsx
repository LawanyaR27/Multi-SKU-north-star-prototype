import { useState } from "react";
import { Settings, Users, Shield, ChevronDown, Check, Plus } from "lucide-react";

interface LicenseAssignmentProps {
  onUpdateAssignmentRules?: (rules: any) => void;
}

interface AutoAssignRule {
  id: string;
  name: string;
  enabled: boolean;
  licenseGroup: string;
  targetGroups: ('groups' | 'license-pools')[];
  selectedGroups: string[];
  selectedLicensePools: string[];
  conditions: {
    userFromSpecificGroup: boolean;
  };
}

interface EmailAlertSettings {
  enabled: boolean;
  recipients: 'all' | 'specific';
  selectedUsers: string[];
  selectedGroups: string[];
  selectedLicensePools: string[];
}

// Mock data for groups and license pools
const mockGroups = [
  'Engineering',
  'Marketing',
  'Sales',
  'Design',
  'Product',
  'HR',
  'Finance',
  'Operations'
];

const mockLicensePools = [
  'Default license pool',
  'Marketing',
  'Engineering Team',
  'Sales Department'
];

const mockLicenseTypes = [
  'Enterprise',
  'AI Readiness',
  'AI Growth'
];

// Mock users for email alert selection
const mockUsers = [
  { id: '1', name: 'John Smith', email: 'john.smith@company.com' },
  { id: '2', name: 'Sarah Johnson', email: 'sarah.johnson@company.com' },
  { id: '3', name: 'Mike Davis', email: 'mike.davis@company.com' },
  { id: '4', name: 'Lisa Wilson', email: 'lisa.wilson@company.com' },
];

export function LicenseAssignment({ onUpdateAssignmentRules }: LicenseAssignmentProps) {
  const [assignmentMode, setAssignmentMode] = useState<'auto' | 'manual' | null>(null);
  const [emailAlerts, setEmailAlerts] = useState<EmailAlertSettings>({
    enabled: false,
    recipients: 'all',
    selectedUsers: [],
    selectedGroups: [],
    selectedLicensePools: []
  });
  
  const [autoAssignRules, setAutoAssignRules] = useState<AutoAssignRule[]>([
    {
      id: 'rule-1',
      name: 'Enterprise Auto-Assignment',
      enabled: true,
      licenseGroup: 'Enterprise',
      targetGroups: ['license-pools'],
      selectedGroups: [],
      selectedLicensePools: ['Marketing'],
      conditions: {
        userFromSpecificGroup: true
      }
    }
  ]);
  
  const [showNewRuleForm, setShowNewRuleForm] = useState(false);
  const [newRule, setNewRule] = useState<Partial<AutoAssignRule>>({
    name: '',
    enabled: true,
    licenseGroup: '',
    targetGroups: [],
    selectedGroups: [],
    selectedLicensePools: [],
    conditions: {
      userFromSpecificGroup: false
    }
  });

  const handleCreateRule = () => {
    if (newRule.name && newRule.licenseGroup && newRule.targetGroups && newRule.targetGroups.length > 0) {
      const rule: AutoAssignRule = {
        id: `rule-${Date.now()}`,
        name: newRule.name,
        enabled: newRule.enabled || true,
        licenseGroup: newRule.licenseGroup,
        targetGroups: newRule.targetGroups || [],
        selectedGroups: newRule.selectedGroups || [],
        selectedLicensePools: newRule.selectedLicensePools || [],
        conditions: {
          userFromSpecificGroup: true
        }
      };
      
      setAutoAssignRules(prev => [...prev, rule]);
      setNewRule({
        name: '',
        enabled: true,
        licenseGroup: '',
        targetGroups: [],
        selectedGroups: [],
        selectedLicensePools: [],
        conditions: {
          userFromSpecificGroup: false
        }
      });
      setShowNewRuleForm(false);
    }
  };

  const handleToggleRule = (ruleId: string) => {
    setAutoAssignRules(prev => prev.map(rule => 
      rule.id === ruleId ? { ...rule, enabled: !rule.enabled } : rule
    ));
  };

  const handleDeleteRule = (ruleId: string) => {
    setAutoAssignRules(prev => prev.filter(rule => rule.id !== ruleId));
  };

  const handleSelectMode = (mode: 'auto' | 'manual') => {
    if (assignmentMode === mode) {
      setAssignmentMode(null); // Collapse if already selected
    } else {
      setAssignmentMode(mode);
    }
  };

  const handleEmailAlertUpdate = (field: string, value: any) => {
    setEmailAlerts(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAddEmailRecipient = (type: 'users' | 'groups' | 'licensePools', value: string) => {
    const field = type === 'users' ? 'selectedUsers' : 
                  type === 'groups' ? 'selectedGroups' : 'selectedLicensePools';
    
    if (!emailAlerts[field].includes(value)) {
      setEmailAlerts(prev => ({
        ...prev,
        [field]: [...prev[field], value]
      }));
    }
  };

  const handleRemoveEmailRecipient = (type: 'users' | 'groups' | 'licensePools', value: string) => {
    const field = type === 'users' ? 'selectedUsers' : 
                  type === 'groups' ? 'selectedGroups' : 'selectedLicensePools';
    
    setEmailAlerts(prev => ({
      ...prev,
      [field]: prev[field].filter(item => item !== value)
    }));
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="space-y-2">
        <h3 className="text-[length:var(--text-xl)] text-[color:var(--color-foreground)] leading-[24px] font-[family:var(--font-family-medium)]">
          License assignment method
        </h3>
        <p className="text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)] leading-[22.4px] font-[family:var(--font-family-regular)]">
          Choose how license requests should be handled when learners request access to content.
        </p>
      </div>

      {/* Assignment Method Cards */}
      <div className="space-y-4">
        {/* Manual Assignment Card */}
        <div className={`border border-border rounded-lg transition-all duration-200 ${
          assignmentMode === 'manual' ? 'bg-accent/50' : 'bg-card hover:bg-accent/20'
        }`}>
          <button
            onClick={() => handleSelectMode('manual')}
            className="w-full p-4 text-left"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-3">
                <input
                  type="radio"
                  checked={assignmentMode === 'manual'}
                  onChange={() => {}}
                  className="mt-1"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Settings className="w-5 h-5 text-[color:var(--color-brand)]" />
                    <span className="text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[19.2px] font-[family:var(--font-family-medium)]">
                      Manual assignment
                    </span>
                  </div>
                  <p className="text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px] mt-1 font-[family:var(--font-family-regular)]">
                    All license requests will be reviewed manually by administrators before approval.
                  </p>
                </div>
              </div>
              <ChevronDown className={`w-5 h-5 text-[color:var(--color-muted-foreground)] transition-transform duration-200 ${
                assignmentMode === 'manual' ? 'rotate-180' : ''
              }`} />
            </div>
          </button>

          {/* Manual Assignment Expanded Content */}
          {assignmentMode === 'manual' && (
            <div className="px-4 pb-4 space-y-4 border-t border-border mt-4 pt-4">
              <div className="bg-[color:var(--color-surface)] rounded-lg p-4">
                <div className="flex items-center gap-3">
                   <Users className="w-6 h-6 text-[color:var(--color-brand)]" />
                  <div>
                    <h4 className="text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[19.2px] font-[family:var(--font-family-medium)]">
                      Manual review enabled
                    </h4>
                    <p className="text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px] font-[family:var(--font-family-regular)]">
                      All license requests will appear in the License requests section for manual review and approval.
                    </p>
                  </div>
                </div>
              </div>

              {/* Email Alert Settings */}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="email-alerts"
                    checked={emailAlerts.enabled}
                    onChange={(e) => handleEmailAlertUpdate('enabled', e.target.checked)}
                    className="mt-1 rounded"
                  />
                  <div className="flex-1">
                    <label htmlFor="email-alerts" className="block text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[19.2px] font-[family:var(--font-family-medium)] cursor-pointer">
                      Enable email alerts
                    </label>
                    <p className="text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px] mt-1 font-[family:var(--font-family-regular)]">
                      Receive email notifications whenever a new license request is submitted by a learner.
                    </p>
                  </div>
                </div>

                {/* Email Recipients Configuration */}
                {emailAlerts.enabled && (
                  <div className="ml-6 space-y-4 border-l-2 border-[color:var(--color-brand)] pl-4">
                    <div className="space-y-3">
                      <h5 className="text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px] font-[family:var(--font-family-medium)]">
                        Who should receive email alerts?
                      </h5>
                      
                      <div className="space-y-2">
                        <label className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="recipients"
                            value="all"
                            checked={emailAlerts.recipients === 'all'}
                            onChange={(e) => handleEmailAlertUpdate('recipients', e.target.value)}
                            className="rounded"
                          />
                          <span className="text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px] font-[family:var(--font-family-regular)]">All administrators</span>
                        </label>
                        
                        <label className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="recipients"
                            value="specific"
                            checked={emailAlerts.recipients === 'specific'}
                            onChange={(e) => handleEmailAlertUpdate('recipients', e.target.value)}
                            className="rounded"
                          />
                          <span className="text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px] font-[family:var(--font-family-regular)]">Specific users, groups, or license pools</span>
                        </label>
                      </div>

                      {/* Specific Recipients Selection */}
                      {emailAlerts.recipients === 'specific' && (
                        <div className="space-y-4 ml-4">
                          {/* Users Selection */}
                          <div className="space-y-2">
                            <label className="block text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] leading-[16.8px] font-[family:var(--font-family-medium)]">
                              Select Users
                            </label>
                            <select
                              value=""
                              onChange={(e) => {
                                if (e.target.value) {
                                  handleAddEmailRecipient('users', e.target.value);
                                  e.target.value = '';
                                }
                              }}
                              className="w-full px-3 py-2 border border-border rounded-lg text-[length:var(--text-base)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)] bg-input-background font-[family:var(--font-family-regular)]"
                            >
                              <option value="">Select users</option>
                              {mockUsers
                                .filter(user => !emailAlerts.selectedUsers.includes(user.id))
                                .map(user => (
                                  <option key={user.id} value={user.id}>{user.name}</option>
                                ))}
                            </select>

                            {/* Selected users as chips */}
                            {emailAlerts.selectedUsers.length > 0 && (
                              <div className="flex flex-wrap gap-2">
                                {emailAlerts.selectedUsers.map(userId => {
                                  const user = mockUsers.find(u => u.id === userId);
                                  return user ? (
                                    <div
                                      key={userId}
                                      className="bg-accent border border-border rounded-lg px-3 py-1 flex items-center gap-2"
                                    >
                                      <span className="text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px] font-[family:var(--font-family-regular)]">
                                        {user.name}
                                      </span>
                                      <button
                                        onClick={() => handleRemoveEmailRecipient('users', userId)}
                                        className="text-[color:var(--color-placeholder)] hover:text-[color:var(--color-foreground)] transition-colors"
                                      >
                                        ×
                                      </button>
                                    </div>
                                  ) : null;
                                })}
                              </div>
                            )}
                          </div>

                          {/* Groups Selection */}
                          <div className="space-y-2">
                            <label className="block text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] leading-[16.8px] font-[family:var(--font-family-medium)]">
                              Select Groups
                            </label>
                            <select
                              value=""
                              onChange={(e) => {
                                if (e.target.value) {
                                  handleAddEmailRecipient('groups', e.target.value);
                                  e.target.value = '';
                                }
                              }}
                              className="w-full px-3 py-2 border border-border rounded-lg text-[length:var(--text-base)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)] bg-input-background font-[family:var(--font-family-regular)]"
                            >
                              <option value="">Select groups</option>
                              {mockGroups
                                .filter(group => !emailAlerts.selectedGroups.includes(group))
                                .map(group => (
                                  <option key={group} value={group}>{group}</option>
                                ))}
                            </select>

                            {/* Selected groups as chips */}
                            {emailAlerts.selectedGroups.length > 0 && (
                              <div className="flex flex-wrap gap-2">
                                {emailAlerts.selectedGroups.map(group => (
                                  <div
                                    key={group}
                                    className="bg-accent border border-border rounded-lg px-3 py-1 flex items-center gap-2"
                                  >
                                    <span className="text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px] font-[family:var(--font-family-regular)]">
                                      {group}
                                    </span>
                                    <button
                                      onClick={() => handleRemoveEmailRecipient('groups', group)}
                                      className="text-[color:var(--color-placeholder)] hover:text-[color:var(--color-foreground)] transition-colors"
                                    >
                                      ×
                                    </button>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>

                          {/* License Pools Selection */}
                          <div className="space-y-2">
                            <label className="block text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] leading-[16.8px] font-[family:var(--font-family-medium)]">
                              Select License Pools
                            </label>
                            <select
                              value=""
                              onChange={(e) => {
                                if (e.target.value) {
                                  handleAddEmailRecipient('licensePools', e.target.value);
                                  e.target.value = '';
                                }
                              }}
                              className="w-full px-3 py-2 border border-border rounded-lg text-[length:var(--text-base)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)] bg-input-background font-[family:var(--font-family-regular)]"
                            >
                              <option value="">Select license pools</option>
                              {mockLicensePools
                                .filter(pool => !emailAlerts.selectedLicensePools.includes(pool))
                                .map(pool => (
                                  <option key={pool} value={pool}>{pool}</option>
                                ))}
                            </select>

                            {/* Selected license pools as chips */}
                            {emailAlerts.selectedLicensePools.length > 0 && (
                              <div className="flex flex-wrap gap-2">
                                {emailAlerts.selectedLicensePools.map(pool => (
                                  <div
                                    key={pool}
                                    className="bg-accent border border-border rounded-lg px-3 py-1 flex items-center gap-2"
                                  >
                                    <span className="text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px] font-[family:var(--font-family-regular)]">
                                      {pool}
                                    </span>
                                    <button
                                      onClick={() => handleRemoveEmailRecipient('licensePools', pool)}
                                      className="text-[color:var(--color-placeholder)] hover:text-[color:var(--color-foreground)] transition-colors"
                                    >
                                      ×
                                    </button>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Auto Assignment Card */}
        <div className={`border border-border rounded-lg transition-all duration-200 ${
          assignmentMode === 'auto' ? 'bg-accent/50' : 'bg-card hover:bg-accent/20'
        }`}>
          <button
            onClick={() => handleSelectMode('auto')}
            className="w-full p-4 text-left"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-start gap-3">
                <input
                  type="radio"
                  checked={assignmentMode === 'auto'}
                  onChange={() => {}}
                  className="mt-1"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-[color:var(--color-brand)]" />
                    <span className="text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[19.2px] font-[family:var(--font-family-medium)]">
                      Auto assignment
                    </span>
                  </div>
                  <p className="text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px] mt-1 font-[family:var(--font-family-regular)]">
                    Set up rules to automatically assign licenses based on user groups and license pools.
                  </p>
                </div>
              </div>
              <ChevronDown className={`w-5 h-5 text-[color:var(--color-muted-foreground)] transition-transform duration-200 ${
                assignmentMode === 'auto' ? 'rotate-180' : ''
              }`} />
            </div>
          </button>

          {/* Auto Assignment Expanded Content */}
          {assignmentMode === 'auto' && (
            <div className="px-4 pb-4 space-y-4 border-t border-border mt-4 pt-4">
              <div className="flex items-center justify-between">
                <h4 className="text-[length:var(--text-xl)] text-[color:var(--color-foreground)] leading-[21.6px] font-[family:var(--font-family-medium)]">
                  Auto-assignment rules
                </h4>
                <button
                  onClick={() => setShowNewRuleForm(true)}
                  className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-4 py-2 rounded-lg text-[length:var(--text-sm)] font-[family:var(--font-family-medium)] leading-[18.2px] hover:bg-[color:var(--color-brand-hover)] transition-colors flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Create rule
                </button>
              </div>

              {/* Existing Rules */}
              {autoAssignRules.length > 0 && (
                <div className="space-y-3">
                  {autoAssignRules.map((rule) => (
                    <div key={rule.id} className="border border-border rounded-lg p-4 bg-card">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={rule.enabled}
                            onChange={() => handleToggleRule(rule.id)}
                            className="rounded"
                          />
                          <div>
                            <div className="text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[19.2px] font-[family:var(--font-family-medium)]">
                              {rule.name}
                            </div>
                            <div className="text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px] font-[family:var(--font-family-regular)]">
                              Users requesting <span className="font-[family:var(--font-family-medium)] text-[color:var(--color-brand)]">{rule.licenseGroup}</span> licenses
                              {rule.conditions.userFromSpecificGroup && ((rule.selectedGroups && rule.selectedGroups.length > 0) || (rule.selectedLicensePools && rule.selectedLicensePools.length > 0)) && (
                                <span>
                                  {rule.selectedGroups && rule.selectedGroups.length > 0 && (
                                    <span> from groups: {rule.selectedGroups.join(', ')}</span>
                                  )}
                                  {rule.selectedGroups && rule.selectedGroups.length > 0 && rule.selectedLicensePools && rule.selectedLicensePools.length > 0 && <span> and</span>}
                                  {rule.selectedLicensePools && rule.selectedLicensePools.length > 0 && (
                                    <span> from license pools: {rule.selectedLicensePools.join(', ')}</span>
                                  )}
                                </span>
                              )}
                              {' '}will be auto-assigned
                              {!rule.conditions.userFromSpecificGroup && ' to all eligible users'}
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => handleDeleteRule(rule.id)}
                          className="text-destructive hover:text-destructive/80 text-[length:var(--text-sm)] leading-[19.6px] font-[family:var(--font-family-regular)]"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* New Rule Form */}
              {showNewRuleForm && (
                <div className="border border-border rounded-lg p-6 bg-accent/20">
                  <h5 className="text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[19.2px] font-[family:var(--font-family-medium)] mb-4">
                    Create new auto-assignment rule
                  </h5>
                  
                  <div className="space-y-6">
                    {/* Step 1: Rule Name */}
                    <div>
                      <label className="block text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px] font-[family:var(--font-family-medium)] mb-2">
                        1. Rule name
                      </label>
                      <input
                        type="text"
                        value={newRule.name || ''}
                        onChange={(e) => setNewRule(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="Enter rule name"
                        className="w-full px-3 py-2 border border-border rounded-lg text-[length:var(--text-base)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)] bg-input-background font-[family:var(--font-family-regular)]"
                      />
                    </div>

                    {/* Step 2: License Type Selection */}
                    <div>
                      <label className="block text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px] font-[family:var(--font-family-medium)] mb-2">
                        2. When user requests this license type
                      </label>
                      <select
                        value={newRule.licenseGroup || ''}
                        onChange={(e) => setNewRule(prev => ({ ...prev, licenseGroup: e.target.value }))}
                        className="w-full px-3 py-2 border border-border rounded-lg text-[length:var(--text-base)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)] bg-input-background font-[family:var(--font-family-regular)]"
                      >
                        <option value="">Select license type</option>
                        {mockLicenseTypes.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>

                    {/* Step 3: Select groups or license pools */}
                    <div>
                      <label className="block text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px] font-[family:var(--font-family-medium)] mb-3">
                        3. Only to users from specific groups or license pools
                      </label>
                      
                      <div className="space-y-4">
                        {/* Choose Groups and/or License Pools */}
                        <div className="flex gap-4">
                          <label className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={newRule.targetGroups?.includes('groups') || false}
                              onChange={(e) => {
                                const targetGroups = newRule.targetGroups || [];
                                if (e.target.checked) {
                                  setNewRule(prev => ({ 
                                    ...prev, 
                                    targetGroups: [...targetGroups, 'groups'],
                                    conditions: { userFromSpecificGroup: true }
                                  }));
                                } else {
                                  setNewRule(prev => ({
                                    ...prev,
                                    targetGroups: targetGroups.filter(t => t !== 'groups'),
                                    selectedGroups: []
                                  }));
                                }
                              }}
                              className="rounded"
                            />
                            <span className="text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px] font-[family:var(--font-family-regular)]">Groups</span>
                          </label>
                          <label className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={newRule.targetGroups?.includes('license-pools') || false}
                              onChange={(e) => {
                                const targetGroups = newRule.targetGroups || [];
                                if (e.target.checked) {
                                  setNewRule(prev => ({ 
                                    ...prev, 
                                    targetGroups: [...targetGroups, 'license-pools'],
                                    conditions: { userFromSpecificGroup: true }
                                  }));
                                } else {
                                  setNewRule(prev => ({
                                    ...prev,
                                    targetGroups: targetGroups.filter(t => t !== 'license-pools'),
                                    selectedLicensePools: []
                                  }));
                                }
                              }}
                              className="rounded"
                            />
                            <span className="text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px] font-[family:var(--font-family-regular)]">License pools</span>
                          </label>
                        </div>

                        {/* Groups Selection */}
                        {newRule.targetGroups?.includes('groups') && (
                          <div className="space-y-2">
                            <label className="block text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] leading-[16.8px] font-[family:var(--font-family-medium)]">
                              Select Groups
                            </label>
                            <div className="space-y-3">
                              <select
                                value=""
                                onChange={(e) => {
                                  if (e.target.value && !newRule.selectedGroups?.includes(e.target.value)) {
                                    setNewRule(prev => ({ 
                                      ...prev, 
                                      selectedGroups: [...(prev.selectedGroups || []), e.target.value]
                                    }));
                                  }
                                }}
                                className="w-full px-3 py-2 border border-border rounded-lg text-[length:var(--text-base)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)] bg-input-background font-[family:var(--font-family-regular)]"
                              >
                                <option value="">Select groups</option>
                                {mockGroups
                                  .filter(item => !newRule.selectedGroups?.includes(item))
                                  .map(item => (
                                    <option key={item} value={item}>{item}</option>
                                  ))}
                              </select>

                              {/* Selected groups as chips */}
                              {newRule.selectedGroups && newRule.selectedGroups.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                  {newRule.selectedGroups.map(group => (
                                    <div
                                      key={group}
                                      className="bg-accent border border-border rounded-lg px-3 py-1 flex items-center gap-2"
                                    >
                                      <span className="text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px] font-[family:var(--font-family-regular)]">
                                        {group}
                                      </span>
                                      <button
                                        onClick={() => {
                                          setNewRule(prev => ({
                                            ...prev,
                                            selectedGroups: prev.selectedGroups?.filter(g => g !== group) || []
                                          }));
                                        }}
                                        className="text-[color:var(--color-placeholder)] hover:text-[color:var(--color-foreground)] transition-colors"
                                      >
                                        ×
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        )}

                        {/* License Pools Selection */}
                        {newRule.targetGroups?.includes('license-pools') && (
                          <div className="space-y-2">
                            <label className="block text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] leading-[16.8px] font-[family:var(--font-family-medium)]">
                              Select License Pools
                            </label>
                            <div className="space-y-3">
                              <select
                                value=""
                                onChange={(e) => {
                                  if (e.target.value && !newRule.selectedLicensePools?.includes(e.target.value)) {
                                    setNewRule(prev => ({ 
                                      ...prev, 
                                      selectedLicensePools: [...(prev.selectedLicensePools || []), e.target.value]
                                    }));
                                  }
                                }}
                                className="w-full px-3 py-2 border border-border rounded-lg text-[length:var(--text-base)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)] bg-input-background font-[family:var(--font-family-regular)]"
                              >
                                <option value="">Select license pools</option>
                                {mockLicensePools
                                  .filter(item => !newRule.selectedLicensePools?.includes(item))
                                  .map(item => (
                                    <option key={item} value={item}>{item}</option>
                                  ))}
                              </select>

                              {/* Selected license pools as chips */}
                              {newRule.selectedLicensePools && newRule.selectedLicensePools.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                  {newRule.selectedLicensePools.map(pool => (
                                    <div
                                      key={pool}
                                      className="bg-accent border border-border rounded-lg px-3 py-1 flex items-center gap-2"
                                    >
                                      <span className="text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px] font-[family:var(--font-family-regular)]">
                                        {pool}
                                      </span>
                                      <button
                                        onClick={() => {
                                          setNewRule(prev => ({
                                            ...prev,
                                            selectedLicensePools: prev.selectedLicensePools?.filter(p => p !== pool) || []
                                          }));
                                        }}
                                        className="text-[color:var(--color-placeholder)] hover:text-[color:var(--color-foreground)] transition-colors"
                                      >
                                        ×
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-3 pt-4">
                      <button
                        onClick={handleCreateRule}
                        disabled={!newRule.name || !newRule.licenseGroup || !newRule.targetGroups?.length || ((!newRule.selectedGroups?.length || 0) + (!newRule.selectedLicensePools?.length || 0)) === 0}
                        className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-4 py-2 rounded-lg text-[length:var(--text-sm)] font-[family:var(--font-family-medium)] leading-[18.2px] hover:bg-[color:var(--color-brand-hover)] transition-colors disabled:bg-muted-foreground disabled:cursor-not-allowed"
                      >
                        Create rule
                      </button>
                      <button
                        onClick={() => setShowNewRuleForm(false)}
                        className="border border-border text-[color:var(--color-foreground)] px-4 py-2 rounded-lg text-[length:var(--text-sm)] font-[family:var(--font-family-medium)] leading-[18.2px] hover:bg-accent transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}