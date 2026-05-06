import { X, AlertTriangle } from "lucide-react";

interface User {
  id: string;
  name: string;
  email: string;
  licenseType: string;
  avatar: string;
  licensePool: string;
}

interface LicenseAssignmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  licenseType: string;
  licensePoolName: string;
  selectedUsers: User[];
  onRemoveUser: (userId: string) => void;
  onAssignLicenses: (userIds: string[], licenseType: string) => void;
  onShowToast: (title: string, description: string) => void;
}

export function LicenseAssignmentModal({ 
  isOpen, 
  onClose, 
  licenseType, 
  licensePoolName,
  selectedUsers,
  onRemoveUser,
  onAssignLicenses,
  onShowToast
}: LicenseAssignmentModalProps) {
  if (!isOpen) return null;

  // Check if any selected users are from amazontest license pool
  const amazontestUsers = selectedUsers.filter(user => user.licensePool === 'amazontest');
  const hasAmazontestUsers = amazontestUsers.length > 0;

  const handleAssign = () => {
    // Get user IDs of users that can be assigned (not from amazontest)
    const assignableUserIds = selectedUsers
      .filter(user => user.licensePool !== 'amazontest')
      .map(user => user.id);
    
    if (assignableUserIds.length > 0) {
      // Call the assignment function
      onAssignLicenses(assignableUserIds, licenseType);
      
      // Show success toast
      onShowToast(
        `Users assigned to ${licenseType} licenses`,
        `${assignableUserIds.length} user${assignableUserIds.length === 1 ? '' : 's'} ${assignableUserIds.length === 1 ? 'has' : 'have'} been successfully assigned ${licenseType} license${assignableUserIds.length === 1 ? '' : 's'}.`
      );
      
      // Close modal
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50">
      {/* Background overlay with 75% opacity */}
      <div 
        className="absolute inset-0 bg-[color:var(--color-foreground)]/75"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="bg-[color:var(--color-card)] rounded-lg shadow-xl w-full max-w-md relative">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-[color:var(--color-border-strong)]">
            <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)]">
              Assign {licenseType} licenses
            </h2>
            <button
              onClick={onClose}
              className="p-1 hover:bg-[color:var(--color-surface)] rounded transition-colors"
            >
              <X className="w-5 h-5 text-[color:var(--color-placeholder)]" />
            </button>
          </div>

          {/* Warning Section */}
          <div className="p-6">
            {hasAmazontestUsers && (
              <div className="bg-[color:var(--color-warning-light)] border border-[color:var(--color-warning-border)] rounded-lg p-4 mb-6">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-[color:var(--color-warning-text)] flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-warning-foreground)] mb-1">
                      Not enough {licenseType} licenses in the "amazontest" license pool.
                    </h3>
                    <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-warning-foreground)]">
                      Remove users from the list to continue. You can go to the <span className="underline cursor-pointer">License pools</span> page to edit the number of {licenseType.toLowerCase()} licenses in the license pool.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Selected Users Count */}
            <div className="mb-4">
              <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                {selectedUsers.length} users selected
              </span>
            </div>

            {/* Users List */}
            <div className="space-y-3 mb-6 max-h-60 overflow-y-auto">
              {selectedUsers.map((user) => (
                <div key={user.id} className="flex items-center justify-between p-3 border border-[color:var(--color-border-strong)] rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[color:var(--color-foreground)] rounded-full flex items-center justify-center">
                      <span className="text-[color:var(--color-background)] font-[family:var(--font-family-bold)] text-[length:var(--text-xs)]">
                        {user.avatar}
                      </span>
                    </div>
                    <div>
                      <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                        {user.name}
                      </div>
                      <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-placeholder)]">
                        {user.email}
                      </div>
                      {user.licensePool === 'amazontest' && (
                        <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-2xs)] text-[color:var(--color-warning-text)] mt-1">
                          Not enough {licenseType} licenses in the "amazontest" license pool.
                        </div>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => onRemoveUser(user.id)}
                    className="p-1 hover:bg-[color:var(--color-surface)] rounded transition-colors"
                  >
                    <X className="w-4 h-4 text-[color:var(--color-placeholder)]" />
                  </button>
                </div>
              ))}
            </div>

            {/* Footer Text */}
            <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-placeholder)] mb-6">
              The users will be sent an email informing them that they have been upgraded to a {licenseType} license.
            </p>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={onClose}
                className="px-4 py-2 border border-[color:var(--color-border-strong)] text-[color:var(--color-foreground)] rounded font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] hover:bg-[color:var(--color-surface)] transition-colors text-left"
              >
                Cancel
              </button>
              <button
                onClick={handleAssign}
                disabled={hasAmazontestUsers}
                className={`px-4 py-2 rounded font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] transition-colors text-left ${
                  hasAmazontestUsers 
                    ? 'bg-[color:var(--color-muted)] text-[color:var(--color-placeholder)] cursor-not-allowed' 
                    : 'bg-[color:var(--color-brand)] text-[color:var(--color-background)] hover:bg-[color:var(--color-brand-hover)]'
                }`}
              >
                Assign
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}