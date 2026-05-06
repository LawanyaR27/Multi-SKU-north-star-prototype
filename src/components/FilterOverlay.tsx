import svgPaths from "../imports/svg-7o5wkst0l5";
import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import CheckboxFilled from "../imports/CheckboxFilled-83-7074";

interface FilterOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onFiltersChange?: (filters: {
    userType: 'users' | 'groups';
    licenseType: 'all' | 'enterprise' | 'ai-readiness' | 'ai-growth';
    selectedSections: string[];
    selectedGroups: string[];
  }) => void;
}

interface Group {
  id: string;
  name: string;
}

interface Section {
  id: string;
  name: string;
  groups: Group[];
}

export function FilterOverlay({ isOpen, onClose, onFiltersChange }: FilterOverlayProps) {
  const [userType, setUserType] = useState<'users' | 'groups'>('users');
  const [licenseType, setLicenseType] = useState<'all' | 'enterprise' | 'ai-readiness' | 'ai-growth'>('all');
  const [expandedSections, setExpandedSections] = useState<string[]>([]);
  const [selectedSections, setSelectedSections] = useState<string[]>([]);
  const [selectedGroups, setSelectedGroups] = useState<string[]>([]);

  // Dummy data for sections and groups
  const sections: Section[] = [
    {
      id: 'engineering',
      name: 'Engineering',
      groups: [
        { id: 'frontend', name: 'Frontend Team' },
        { id: 'backend', name: 'Backend Team' },
        { id: 'devops', name: 'DevOps Team' },
        { id: 'mobile', name: 'Mobile Team' }
      ]
    },
    {
      id: 'it',
      name: 'IT',
      groups: [
        { id: 'infrastructure', name: 'Infrastructure' },
        { id: 'security', name: 'Security Team' },
        { id: 'support', name: 'IT Support' }
      ]
    },
    {
      id: 'public-speaking',
      name: 'Public speaking',
      groups: [
        { id: 'sales', name: 'Sales Team' },
        { id: 'marketing', name: 'Marketing Team' },
        { id: 'executives', name: 'Executive Team' },
        { id: 'hr', name: 'HR Team' },
        { id: 'training', name: 'Training Team' }
      ]
    }
  ];

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => 
      prev.includes(sectionId) 
        ? prev.filter(s => s !== sectionId)
        : [...prev, sectionId]
    );
  };

  const handleSectionCheckbox = (sectionId: string) => {
    const section = sections.find(s => s.id === sectionId);
    if (!section) return;

    const isSelected = selectedSections.includes(sectionId);
    const groupIds = section.groups.map(g => g.id);

    if (isSelected) {
      // Deselect section and all its groups
      setSelectedSections(prev => prev.filter(s => s !== sectionId));
      setSelectedGroups(prev => prev.filter(g => !groupIds.includes(g)));
    } else {
      // Select section and all its groups
      setSelectedSections(prev => [...prev, sectionId]);
      setSelectedGroups(prev => {
        const newGroups = [...prev];
        groupIds.forEach(groupId => {
          if (!newGroups.includes(groupId)) {
            newGroups.push(groupId);
          }
        });
        return newGroups;
      });
    }
  };

  const handleGroupCheckbox = (groupId: string, sectionId: string) => {
    const section = sections.find(s => s.id === sectionId);
    if (!section) return;

    const isSelected = selectedGroups.includes(groupId);
    const groupIds = section.groups.map(g => g.id);

    if (isSelected) {
      // Deselect group
      setSelectedGroups(prev => prev.filter(g => g !== groupId));
      // If this was the last selected group in section, deselect section too
      const remainingSelectedGroups = selectedGroups.filter(g => g !== groupId && groupIds.includes(g));
      if (remainingSelectedGroups.length === 0) {
        setSelectedSections(prev => prev.filter(s => s !== sectionId));
      }
    } else {
      // Select group
      setSelectedGroups(prev => [...prev, groupId]);
      // If all groups in section are now selected, select section too
      const selectedGroupsInSection = [...selectedGroups, groupId].filter(g => groupIds.includes(g));
      if (selectedGroupsInSection.length === groupIds.length) {
        setSelectedSections(prev => prev.includes(sectionId) ? prev : [...prev, sectionId]);
      }
    }
  };

  const clearFilters = () => {
    setLicenseType('all');
    handleUserTypeChange('users'); // This will handle clearing sections and groups
  };

  const notifyFiltersChange = (newLicenseType?: 'all' | 'enterprise' | 'ai-readiness' | 'ai-growth') => {
    if (onFiltersChange) {
      onFiltersChange({
        userType,
        licenseType: newLicenseType || licenseType,
        selectedSections,
        selectedGroups
      });
    }
  };

  const handleUserTypeChange = (newUserType: 'users' | 'groups') => {
    setUserType(newUserType);

    if (newUserType === 'users') {
      // When "All users" is selected, unselect all checkboxes under sections
      setSelectedSections([]);
      setSelectedGroups([]);
      setExpandedSections([]);
    } else if (newUserType === 'groups') {
      // When "All groups" is selected, select all groups under all sections
      const allSectionIds = sections.map(section => section.id);
      const allGroupIds = sections.flatMap(section => section.groups.map(group => group.id));
      
      setSelectedSections(allSectionIds);
      setSelectedGroups(allGroupIds);
      setExpandedSections(allSectionIds); // Also expand all sections to show selections
    }

    // Notify parent of filter changes
    if (onFiltersChange) {
      onFiltersChange({
        userType: newUserType,
        licenseType,
        selectedSections: newUserType === 'users' ? [] : sections.map(s => s.id),
        selectedGroups: newUserType === 'users' ? [] : sections.flatMap(s => s.groups.map(g => g.id))
      });
    }
  };

  const getResultsCount = () => {
    let count = 0;
    if (selectedSections.length > 0) count += selectedSections.length;
    if (selectedGroups.length > 0) count += selectedGroups.length;
    return count || 4; // Default to 4 if no filters selected
  };

  const hasActiveFilters = () => {
    return userType !== 'users' || 
           licenseType !== 'all' || 
           selectedSections.length > 0 || 
           selectedGroups.length > 0;
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-[color:var(--color-foreground)]/20 z-40" 
        onClick={onClose}
      />
      
      {/* Overlay Panel */}
      <div className="fixed left-0 top-0 h-full w-[280px] bg-[color:var(--color-card)] shadow-lg z-50 overflow-y-auto">
        <div className="p-4 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[color:var(--color-border-strong)] pb-4">
            <div>
              <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)]">Groups</h2>
              <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-brand)] mt-1">{getResultsCount()} results</p>
            </div>
            <button 
              onClick={clearFilters}
              className={`font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-brand)] transition-opacity ${
                hasActiveFilters() ? 'opacity-100 hover:opacity-80' : 'opacity-50 hover:opacity-100'
              }`}
            >
              Clear filters
            </button>
          </div>

          {/* User Type Selection - Radio Buttons */}
          <div className="space-y-3">
            <div 
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => handleUserTypeChange('users')}
            >
              <div className="relative size-5">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                  <circle cx="10" cy="10" r="8" stroke="var(--foreground)" strokeWidth="2" fill="var(--card)"/>
                  {userType === 'users' && <circle cx="10" cy="10" r="4" fill="var(--brand)"/>}
                </svg>
              </div>
              <label className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] cursor-pointer">
                All users
              </label>
            </div>

            <div 
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => handleUserTypeChange('groups')}
            >
              <div className="relative size-5">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                  <circle cx="10" cy="10" r="8" stroke="var(--foreground)" strokeWidth="2" fill="var(--card)"/>
                  {userType === 'groups' && <circle cx="10" cy="10" r="4" fill="var(--brand)"/>}
                </svg>
              </div>
              <label className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] cursor-pointer">
                All groups
              </label>
            </div>
          </div>

          {/* License Type Section - Radio Buttons */}
          <div className="space-y-3">
            <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]">
              License type
            </h3>
            
            <div className="space-y-3">
              <div 
                className="flex items-center gap-3 cursor-pointer"
                onClick={() => {
                  setLicenseType('all');
                  notifyFiltersChange('all');
                }}
              >
                <div className="relative size-5">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                    <circle cx="10" cy="10" r="8" stroke="var(--foreground)" strokeWidth="2" fill="var(--card)"/>
                    {licenseType === 'all' && <circle cx="10" cy="10" r="4" fill="var(--brand)"/>}
                  </svg>
                </div>
                <label className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] cursor-pointer">
                  All licenses
                </label>
              </div>
              
              <div 
                className="flex items-center gap-3 cursor-pointer"
                onClick={() => {
                  setLicenseType('enterprise');
                  notifyFiltersChange('enterprise');
                }}
              >
                <div className="relative size-5">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                    <circle cx="10" cy="10" r="8" stroke="var(--foreground)" strokeWidth="2" fill="var(--card)"/>
                    {licenseType === 'enterprise' && <circle cx="10" cy="10" r="4" fill="var(--brand)"/>}
                  </svg>
                </div>
                <label className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] cursor-pointer">
                  Enterprise
                </label>
              </div>
              
              <div 
                className="flex items-center gap-3 cursor-pointer"
                onClick={() => {
                  setLicenseType('ai-readiness');
                  notifyFiltersChange('ai-readiness');
                }}
              >
                <div className="relative size-5">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                    <circle cx="10" cy="10" r="8" stroke="var(--foreground)" strokeWidth="2" fill="var(--card)"/>
                    {licenseType === 'ai-readiness' && <circle cx="10" cy="10" r="4" fill="var(--brand)"/>}
                  </svg>
                </div>
                <label className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] cursor-pointer">
                  AI Readiness
                </label>
              </div>
              
              <div 
                className="flex items-center gap-3 cursor-pointer"
                onClick={() => {
                  setLicenseType('ai-growth');
                  notifyFiltersChange('ai-growth');
                }}
              >
                <div className="relative size-5">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                    <circle cx="10" cy="10" r="8" stroke="var(--foreground)" strokeWidth="2" fill="var(--card)"/>
                    {licenseType === 'ai-growth' && <circle cx="10" cy="10" r="4" fill="var(--brand)"/>}
                  </svg>
                </div>
                <label className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] cursor-pointer">
                  AI Growth
                </label>
              </div>
            </div>
          </div>

          {/* Sections */}
          <div className="space-y-4">
            <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]">
              Sections
            </h3>
            
            <div className="space-y-2">
              <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
                143 groups are not in a section.
              </p>
              <a 
                href="#" 
                className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-brand)] underline hover:no-underline inline-block"
              >
                Manage groups
              </a>
            </div>

            {/* Section Items */}
            <div className="space-y-1 border-t border-[color:var(--color-border-strong)] pt-4">
              {sections.map((section) => {
                const isExpanded = expandedSections.includes(section.id);
                const isSectionSelected = selectedSections.includes(section.id);
                const selectedGroupsInSection = selectedGroups.filter(g => 
                  section.groups.some(group => group.id === g)
                );
                const isIndeterminate = selectedGroupsInSection.length > 0 && selectedGroupsInSection.length < section.groups.length;

                return (
                  <div key={section.id} className="space-y-2">
                    {/* Parent Section */}
                    <div className="flex items-center justify-between p-3 rounded hover:bg-[color:var(--color-surface)] cursor-pointer border-t border-[color:var(--color-border-strong)] first:border-t-0">
                      <div className="flex items-center gap-3">
                        <div 
                          className="size-4 cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSectionCheckbox(section.id);
                          }}
                        >
                          {isSectionSelected ? (
                            <CheckboxFilled />
                          ) : isIndeterminate ? (
                            <div className="size-4 border-2 border-[color:var(--color-foreground)] rounded-sm flex items-center justify-center bg-[color:var(--color-card)]">
                              <div className="w-2 h-0.5 bg-[color:var(--color-brand)]"></div>
                            </div>
                          ) : (
                            <div className="size-4 border-2 border-[color:var(--color-foreground)] rounded-sm bg-[color:var(--color-card)]"></div>
                          )}
                        </div>
                        <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]">
                          {section.name}
                        </span>
                      </div>
                      <div 
                        className="size-5 cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleSection(section.id);
                        }}
                      >
                        {isExpanded ? (
                          <ChevronDown className="w-5 h-5 text-[color:var(--color-foreground)]" />
                        ) : (
                          <ChevronRight className="w-5 h-5 text-[color:var(--color-foreground)]" />
                        )}
                      </div>
                    </div>

                    {/* Child Groups */}
                    {isExpanded && (
                      <div className="ml-6 space-y-2">
                        {section.groups.map((group) => (
                          <div 
                            key={group.id}
                            className="flex items-center gap-3 p-2 rounded hover:bg-[color:var(--color-surface)] cursor-pointer"
                            onClick={() => handleGroupCheckbox(group.id, section.id)}
                          >
                            <div className="size-4">
                              {selectedGroups.includes(group.id) ? (
                                <CheckboxFilled />
                              ) : (
                                <div className="size-4 border-2 border-[color:var(--color-foreground)] rounded-sm bg-[color:var(--color-card)]"></div>
                              )}
                            </div>
                            <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                              {group.name}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}