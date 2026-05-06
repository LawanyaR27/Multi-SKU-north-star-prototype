import { useState, useEffect } from "react";
import { X, User } from "lucide-react";
import { mockUsers } from "../data/mockTeams";

interface CreateGroupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateGroup: (groupData: {
    name: string;
    admins: any[];
    section?: string;
  }) => void;
  availableSections?: Array<{ id: string; name: string; }>;
}

interface SearchUser {
  id: string;
  name: string;
  email: string;
  licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null;
  avatar: string;
  department?: string;
}

export function CreateGroupModal({ isOpen, onClose, onCreateGroup, availableSections = [] }: CreateGroupModalProps) {
  const [groupName, setGroupName] = useState("");
  const [adminSearch, setAdminSearch] = useState("");
  const [searchResults, setSearchResults] = useState<SearchUser[]>([]);
  const [selectedAdmins, setSelectedAdmins] = useState<SearchUser[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [selectedSection, setSelectedSection] = useState("");

  // Convert mock users to search format
  const searchableUsers: SearchUser[] = mockUsers.map((user, index) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    licenseType: user.license,
    avatar: user.initials,
    department: user.department
  }));

  useEffect(() => {
    if (!isOpen) {
      // Reset form when modal closes
      setGroupName("");
      setAdminSearch("");
      setSearchResults([]);
      setSelectedAdmins([]);
      setShowResults(false);
      setSelectedSection("");
    }
  }, [isOpen]);

  useEffect(() => {
    if (adminSearch.trim().length > 0) {
      const filtered = searchableUsers.filter(user => 
        user.name.toLowerCase().includes(adminSearch.toLowerCase()) ||
        user.email.toLowerCase().includes(adminSearch.toLowerCase())
      ).slice(0, 10); // Limit to 10 results
      
      setSearchResults(filtered);
      setShowResults(true);
    } else {
      setSearchResults([]);
      setShowResults(false);
    }
  }, [adminSearch]);

  const handleSelectAdmin = (user: SearchUser) => {
    if (!selectedAdmins.find(admin => admin.id === user.id)) {
      setSelectedAdmins([...selectedAdmins, user]);
    }
    setAdminSearch("");
    setShowResults(false);
  };

  const handleRemoveAdmin = (userId: string) => {
    setSelectedAdmins(selectedAdmins.filter(admin => admin.id !== userId));
  };

  const handleCreateGroup = () => {
    if (groupName.trim()) {
      onCreateGroup({
        name: groupName.trim(),
        admins: selectedAdmins,
        section: selectedSection || undefined
      });
      onClose();
    }
  };

  const remainingChars = 100 - groupName.length;

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-primary/75 flex items-center justify-center z-50">
        <div className="bg-[color:var(--color-card)] rounded-lg shadow-xl w-full max-w-[600px] mx-4 max-h-[90vh] overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-[color:var(--color-border-strong)]">
            <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-4xl)] text-[color:var(--color-foreground)] leading-[28.8px]">
              Create new group
            </h2>
            <button
              onClick={onClose}
              className="p-1 hover:bg-[color:var(--color-surface)] rounded transition-colors"
            >
              <X className="w-5 h-5 text-[color:var(--color-placeholder)]" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6 max-h-[calc(90vh-140px)] overflow-y-auto">
            {/* Group Name */}
            <div className="space-y-2">
              <label className="block font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[19.2px]">
                Enter the name of the new group
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value.slice(0, 100))}
                  className="w-full px-4 py-3 border-2 border-[color:var(--color-brand)] rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[22.4px] focus:outline-none focus:border-[color:var(--color-brand)] pr-16"
                  placeholder=""
                />
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-placeholder)] leading-[22.4px]">
                  {remainingChars}
                </div>
              </div>
            </div>

            {/* Group Admins */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="block font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[19.2px]">
                  Add Group Admins
                </label>
                <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-placeholder)] leading-[19.6px]">
                  Optional
                </span>
              </div>
              
              <div className="relative">
                <input
                  type="text"
                  value={adminSearch}
                  onChange={(e) => setAdminSearch(e.target.value)}
                  className="w-full px-4 py-3 border border-[color:var(--color-border-strong)] rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[22.4px] focus:outline-none focus:border-[color:var(--color-brand)]"
                  placeholder="Enter name or email"
                />
              </div>

              {/* Selected Admins */}
              {selectedAdmins.length > 0 && (
                <div className="space-y-2 mt-4">
                  {selectedAdmins.map((admin) => (
                    <div
                      key={admin.id}
                      className="flex items-center justify-between p-3 bg-[color:var(--color-surface)] rounded-lg border border-[color:var(--color-border-strong)]"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-[color:var(--color-brand)] rounded-full flex items-center justify-center text-[color:var(--color-primary-foreground)] font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[18.2px] flex-shrink-0">
                          {admin.avatar}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.2px]">
                              {admin.name}
                            </div>
                            {admin.licenseType && (
                              <div className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-2 py-1 rounded text-[length:var(--text-xs)] font-[family:var(--font-family-bold)] leading-[14.4px] tracking-[0.2px] flex-shrink-0">
                                {admin.licenseType}
                              </div>
                            )}
                          </div>
                          <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] leading-[16.8px]">
                            {admin.email}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemoveAdmin(admin.id)}
                        className="p-1 hover:bg-[color:var(--color-accent)] rounded transition-colors"
                      >
                        <X className="w-4 h-4 text-[color:var(--color-placeholder)]" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-placeholder)] leading-[19.6px] mt-2">
                Add Group Admins to manage the group
              </p>
            </div>

            {/* Section Selection */}
            {availableSections.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[19.2px]">
                    Section
                  </label>
                  <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-placeholder)] leading-[19.6px]">
                    Optional
                  </span>
                </div>
                
                <select
                  value={selectedSection}
                  onChange={(e) => setSelectedSection(e.target.value)}
                  className="w-full px-4 py-3 border border-[color:var(--color-border-strong)] rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[22.4px] focus:outline-none focus:border-[color:var(--color-brand)] bg-[color:var(--color-card)]"
                >
                  <option value="">No section (ungrouped)</option>
                  {availableSections.map((section) => (
                    <option key={section.id} value={section.id}>
                      {section.name}
                    </option>
                  ))}
                </select>
                
                <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-placeholder)] leading-[19.6px]">
                  Choose a section to organize this group or leave ungrouped
                </p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 p-6 border-t border-[color:var(--color-border-strong)]">
            <button
              onClick={onClose}
              className="px-4 py-2 font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-brand)] leading-[19.2px] hover:bg-[color:var(--color-surface)] rounded transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleCreateGroup}
              disabled={!groupName.trim()}
              className="px-6 py-2 bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] font-[family:var(--font-family-bold)] text-[length:var(--text-base)] leading-[19.2px] rounded hover:bg-[color:var(--color-brand-hover)] transition-colors disabled:bg-[color:var(--color-muted)] disabled:text-[color:var(--color-placeholder)] disabled:cursor-not-allowed"
            >
              Create group
            </button>
          </div>
        </div>
      </div>

      {/* Search Results Dropdown - Rendered outside modal to prevent clipping */}
      {showResults && searchResults.length > 0 && (
        <div className="fixed inset-0 pointer-events-none z-[60]">
          <div className="flex items-center justify-center h-full">
            <div className="w-full max-w-[600px] mx-4 px-6 pointer-events-auto">
              <div className="relative">
                {/* Spacer to position dropdown below the input field */}
                <div className="h-[200px]" />
                <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-xl max-h-64 overflow-y-auto">
                  {searchResults.map((user) => (
                    <button
                      key={user.id}
                      onClick={() => handleSelectAdmin(user)}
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
                            <div className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-2 py-1 rounded text-[length:var(--text-xs)] font-[family:var(--font-family-bold)] leading-[14.4px] tracking-[0.2px] flex-shrink-0">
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
        </div>
      )}
    </>
  );
}