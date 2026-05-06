import { useState, useEffect } from "react";
import { X, CheckboxIcon } from "lucide-react";

interface Group {
  id: string;
  name: string;
  userCount: number;
  section: string;
}

interface CreateSectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateSection: (sectionData: {
    name: string;
    selectedGroups: Group[];
  }) => void;
  availableGroups: Group[];
}

export function CreateSectionModal({ isOpen, onClose, onCreateSection, availableGroups }: CreateSectionModalProps) {
  const [sectionName, setSectionName] = useState("");
  const [selectedGroups, setSelectedGroups] = useState<string[]>([]);

  useEffect(() => {
    if (!isOpen) {
      // Reset form when modal closes
      setSectionName("");
      setSelectedGroups([]);
    }
  }, [isOpen]);

  const handleGroupToggle = (groupId: string) => {
    setSelectedGroups(prev => 
      prev.includes(groupId) 
        ? prev.filter(id => id !== groupId)
        : [...prev, groupId]
    );
  };

  const handleCreateSection = () => {
    if (sectionName.trim() && selectedGroups.length > 0) {
      const groupsToMove = availableGroups.filter(group => selectedGroups.includes(group.id));
      onCreateSection({
        name: sectionName.trim(),
        selectedGroups: groupsToMove
      });
      onClose();
    }
  };

  const remainingChars = 100 - sectionName.length;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-primary/75 flex items-center justify-center z-50">
      <div className="bg-[color:var(--color-card)] rounded-lg shadow-xl w-full max-w-[600px] mx-4 max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[color:var(--color-border-strong)]">
          <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-4xl)] text-[color:var(--color-foreground)] leading-[28.8px]">
            Create new section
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
          {/* Section Name */}
          <div className="space-y-2">
            <label className="block font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[19.2px]">
              Enter the name of the new section
            </label>
            <div className="relative">
              <input
                type="text"
                value={sectionName}
                onChange={(e) => setSectionName(e.target.value.slice(0, 100))}
                className="w-full px-4 py-3 border-2 border-[color:var(--color-brand)] rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[22.4px] focus:outline-none focus:border-[color:var(--color-brand)] pr-16"
                placeholder=""
              />
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2 font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-placeholder)] leading-[22.4px]">
                {remainingChars}
              </div>
            </div>
          </div>

          {/* Group Selection */}
          <div className="space-y-2">
            <label className="block font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[19.2px]">
              Select groups to include in this section
            </label>
            
            {availableGroups.length === 0 ? (
              <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-placeholder)] leading-[19.6px] py-4">
                No groups available to move to a new section.
              </p>
            ) : (
              <div className="space-y-2 max-h-64 overflow-y-auto border border-[color:var(--color-border-strong)] rounded-lg">
                {availableGroups.map((group) => (
                  <label
                    key={group.id}
                    className="flex items-center gap-3 p-4 hover:bg-[color:var(--color-surface)] transition-colors cursor-pointer border-b border-[color:var(--color-border-strong)] last:border-b-0"
                  >
                    <input
                      type="checkbox"
                      checked={selectedGroups.includes(group.id)}
                      onChange={() => handleGroupToggle(group.id)}
                      className="w-4 h-4 text-[color:var(--color-brand)] bg-[color:var(--color-card)] border-[color:var(--color-border-strong)] rounded focus:ring-[color:var(--color-brand)]"
                    />
                    <div className="flex-1">
                      <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[19.2px]">
                        {group.name}
                      </div>
                      <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-placeholder)] leading-[19.6px]">
                        {group.userCount} members • Currently in {group.section}
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            )}

            <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-placeholder)] leading-[19.6px] mt-2">
              Selected groups will be moved from their current sections to this new section.
            </p>
          </div>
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
            onClick={handleCreateSection}
            disabled={!sectionName.trim() || selectedGroups.length === 0}
            className="px-6 py-2 bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] font-[family:var(--font-family-bold)] text-[length:var(--text-base)] leading-[19.2px] rounded hover:bg-[color:var(--color-brand-hover)] transition-colors disabled:bg-[color:var(--color-border-strong)] disabled:text-[color:var(--color-placeholder)] disabled:cursor-not-allowed"
          >
            Create section
          </button>
        </div>
      </div>
    </div>
  );
}