import { useState } from "react";
import { X, User, AlertTriangle, Check, Trash2 } from "lucide-react";

interface User {
  id: string;
  name: string;
  email: string;
  licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null;
  avatar: string;
}

interface AccessIssuesModalProps {
  isOpen: boolean;
  onClose: () => void;
  assignmentName: string;
  requiredAccessTypes: string[];
  usersWithoutAccess: User[];
  onRemoveUsers: (userIds: string[]) => void;
  onAssignLicenses: (userIds: string[], licenseType: string) => void;
}

export function AccessIssuesModal({
  isOpen,
  onClose,
  assignmentName,
  requiredAccessTypes,
  usersWithoutAccess,
  onRemoveUsers,
  onAssignLicenses
}: AccessIssuesModalProps) {
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [selectedLicenseType, setSelectedLicenseType] = useState<string>(requiredAccessTypes[0] || '');
  const [removedUsers, setRemovedUsers] = useState<string[]>([]);
  const [notifyLearners, setNotifyLearners] = useState<boolean>(true);

  if (!isOpen) return null;

  const handleSelectUser = (userId: string) => {
    // Don't allow selection of removed users
    if (removedUsers.includes(userId)) return;
    
    setSelectedUsers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const handleSelectAll = () => {
    const availableUsers = usersWithoutAccess.filter(user => !removedUsers.includes(user.id));
    
    if (selectedUsers.length === availableUsers.length) {
      setSelectedUsers([]);
    } else {
      setSelectedUsers(availableUsers.map(user => user.id));
    }
  };

  const handleRemoveUser = (userId: string) => {
    // Add user to removed users list for UI feedback
    setRemovedUsers(prev => [...prev, userId]);
    
    // Remove from selected users if they were selected
    setSelectedUsers(prev => prev.filter(id => id !== userId));
    
    // Call the parent handler to actually remove the user from assignment
    onRemoveUsers([userId]);
  };

  const handleSaveChanges = () => {
    // Only assign licenses to selected users who haven't been removed
    const usersToAssignLicenses = selectedUsers.filter(userId => !removedUsers.includes(userId));
    
    if (usersToAssignLicenses.length > 0 && selectedLicenseType) {
      onAssignLicenses(usersToAssignLicenses, selectedLicenseType);
    }
    
    // Clear selections and close modal
    setSelectedUsers([]);
    setRemovedUsers([]);
    onClose();
  };

  const getLicenseBadgeColor = (licenseType: string) => {
    switch (licenseType) {
      case 'Enterprise': return 'bg-[color:var(--color-info-light)] text-[color:var(--color-info)] border-[color:var(--color-info)]/30';
      case 'AI Readiness': return 'bg-[color:var(--color-brand-muted)] text-[color:var(--color-brand)] border-[color:var(--color-brand)]/30';
      case 'AI Growth': return 'bg-[color:var(--color-warning-light)] text-[color:var(--color-warning-text)] border-[color:var(--color-warning-border)]';
      default: return 'bg-[color:var(--color-muted)] text-[color:var(--color-foreground)] border-[color:var(--color-border-strong)]';
    }
  };

  // Filter out removed users from display
  const availableUsers = usersWithoutAccess.filter(user => !removedUsers.includes(user.id));
  const availableSelectedUsers = selectedUsers.filter(userId => !removedUsers.includes(userId));

  return (
    <div className="fixed inset-0 bg-[color:var(--color-foreground)]/75 flex items-center justify-center z-50">
      <div className="bg-[color:var(--color-card)] rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[color:var(--color-border-strong)]">
          <div>
            <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-xl)] text-[color:var(--color-foreground)] leading-[24px]">
              Resolve Access Issues
            </h2>
            <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)] leading-[22.4px] mt-1">
              {assignmentName}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[color:var(--color-surface)] rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-[color:var(--color-muted-foreground)]" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Warning */}
          <div className="bg-[color:var(--color-warning-light)] border-l-4 border-[color:var(--color-warning-text)] p-4 mb-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-[color:var(--color-warning-text)] mt-0.5" />
              <div>
                <p className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-warning-foreground)] leading-[19.6px]">
                  {availableUsers.length} user{availableUsers.length !== 1 ? 's' : ''} lack access
                  {removedUsers.length > 0 && (
                    <span className="ml-2 text-[length:var(--text-xs)]">
                      ({removedUsers.length} removed from assignment)
                    </span>
                  )}
                </p>
                <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-warning-foreground)] leading-[19.6px] mt-1">
                  This content requires one of these licenses: {requiredAccessTypes.join(', ')}
                </p>
              </div>
            </div>
          </div>

          {availableUsers.length > 0 && (
            <>
              {/* License Type Selection */}
              <div className="mb-6">
                <label className="block font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px] mb-2">
                  Select license type to assign:
                </label>
                <div className="flex flex-wrap gap-2">
                  {requiredAccessTypes.map((licenseType) => (
                    <button
                      key={licenseType}
                      onClick={() => setSelectedLicenseType(licenseType)}
                      className={`px-3 py-2 rounded-lg border font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] transition-colors ${
                        selectedLicenseType === licenseType
                          ? 'border-[color:var(--color-brand)] bg-[color:var(--color-brand)] text-[color:var(--color-destructive-foreground)]'
                          : `border-[color:var(--color-border-strong)] ${getLicenseBadgeColor(licenseType)} hover:border-[color:var(--color-brand)]`
                      }`}
                    >
                      {licenseType}
                    </button>
                  ))}
                </div>
              </div>

              {/* User Selection */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <label className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">
                    Select users to assign licenses or remove individually:
                  </label>
                  <button
                    onClick={handleSelectAll}
                    className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-brand)] hover:text-[color:var(--color-brand-hover)] transition-colors"
                  >
                    {availableSelectedUsers.length === availableUsers.length ? 'Deselect all' : 'Select all'}
                  </button>
                </div>

                <div className="max-h-64 overflow-y-auto border border-[color:var(--color-border-strong)] rounded-lg">
                  {availableUsers.map((user) => (
                    <div
                      key={user.id}
                      className="flex items-center gap-3 p-4 border-b border-[color:var(--color-border-strong)] last:border-b-0 hover:bg-[color:var(--color-surface)] transition-colors"
                    >
                      <div
                        className={`w-5 h-5 rounded border-2 flex items-center justify-center cursor-pointer transition-colors ${
                          selectedUsers.includes(user.id)
                            ? 'bg-[color:var(--color-brand)] border-[color:var(--color-brand)]'
                            : 'border-[color:var(--color-border-strong)] hover:border-[color:var(--color-brand)]'
                        }`}
                        onClick={() => handleSelectUser(user.id)}
                      >
                        {selectedUsers.includes(user.id) && (
                          <Check className="w-3 h-3 text-[color:var(--color-destructive-foreground)]" />
                        )}
                      </div>

                      <div className="w-8 h-8 rounded-full bg-[color:var(--color-brand)] flex items-center justify-center">
                        <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] text-[color:var(--color-destructive-foreground)]">
                          {user.avatar}
                        </span>
                      </div>

                      <div className="flex-1">
                        <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">
                          {user.name}
                        </div>
                        <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] leading-[16.8px]">
                          {user.email}
                        </div>
                      </div>

                      <div className="text-right mr-4">
                        <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] leading-[16.8px] mb-1">
                          Current license:
                        </div>
                        {user.licenseType ? (
                          <span className={`px-2 py-1 rounded-full text-[length:var(--text-2xs)] font-[family:var(--font-family-bold)] border ${getLicenseBadgeColor(user.licenseType)}`}>
                            {user.licenseType}
                          </span>
                        ) : (
                          <span className="px-2 py-1 rounded-full text-[length:var(--text-2xs)] font-[family:var(--font-family-bold)] bg-[color:var(--color-muted)] text-[color:var(--color-foreground)] border border-[color:var(--color-border-strong)]">
                            No license
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => handleRemoveUser(user.id)}
                        className="p-2 text-[color:var(--color-destructive)] hover:bg-[color:var(--color-destructive-light)] rounded-lg transition-colors"
                        title="Remove from assignment"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Notification Checkbox */}
                <div className="flex items-center gap-3 mt-4">
                  <div
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center cursor-pointer transition-colors ${
                      notifyLearners
                        ? 'bg-[color:var(--color-brand)] border-[color:var(--color-brand)]'
                        : 'border-[color:var(--color-border-strong)] hover:border-[color:var(--color-brand)]'
                    }`}
                    onClick={() => setNotifyLearners(!notifyLearners)}
                  >
                    {notifyLearners && (
                      <Check className="w-3 h-3 text-[color:var(--color-destructive-foreground)]" />
                    )}
                  </div>
                  <label
                    className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px] cursor-pointer"
                    onClick={() => setNotifyLearners(!notifyLearners)}
                  >
                    Notify these learners for license change
                  </label>
                </div>
              </div>
            </>
          )}

          {/* Show message when all users have been removed */}
          {availableUsers.length === 0 && removedUsers.length > 0 && (
            <div className="text-center py-8">
              <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)] leading-[22.4px]">
                All users have been removed from this assignment.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-[color:var(--color-border-strong)] bg-[color:var(--color-surface)]">
          <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px]">
            {availableSelectedUsers.length} of {availableUsers.length} users selected for license assignment
            {removedUsers.length > 0 && (
              <span className="block text-[length:var(--text-xs)] text-[color:var(--color-destructive)] mt-1">
                {removedUsers.length} user{removedUsers.length !== 1 ? 's' : ''} removed from assignment
              </span>
            )}
          </div>
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 border border-[color:var(--color-border-strong)] rounded-lg font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-card)] transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveChanges}
              disabled={availableSelectedUsers.length === 0 && removedUsers.length === 0}
              className={`px-4 py-2 rounded-lg font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] transition-colors ${
                availableSelectedUsers.length === 0 && removedUsers.length === 0
                  ? 'bg-[color:var(--color-muted)] text-[color:var(--color-placeholder)] cursor-not-allowed'
                  : 'bg-[color:var(--color-brand)] text-[color:var(--color-destructive-foreground)] hover:bg-[color:var(--color-brand-hover)]'
              }`}
            >
              Save changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}