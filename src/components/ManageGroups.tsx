import { useState, useEffect } from "react";
import { Search, ChevronDown, MoreVertical, Plus, Users, ChevronRight, Activity, BarChart3, Edit3, Trash2, Download, FileText, FolderPlus, X, ChevronLeft } from "lucide-react";
import { CreateGroupModal } from "./CreateGroupModal";
import { CreateSectionModal } from "./CreateSectionModal";
import { mockTeams, mockUsers } from "../data/mockTeams";

interface Group {
  id: string;
  name: string;
  userCount: number;
  section?: string;
}

interface Section {
  id: string;
  name: string;
  groups: Group[];
  isExpanded: boolean;
}

interface ManageGroupsProps {
  onGroupClick?: (groupName: string) => void;
  onUserClick?: (userId: string) => void;
}

// Icons for dropdown options
const ExportIcon = () => (
  <Download className="w-4 h-4" />
);

const MembershipLogIcon = () => (
  <FileText className="w-4 h-4" />
);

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

// Move To Section Modal Component
interface MoveToSectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  groupToMove: Group | null;
  availableSections: Section[];
  onMoveToSection: (groupId: string, sectionId: string | null) => void;
  onCreateNewSection: (sectionName: string, groupId: string) => void;
}

function MoveToSectionModal({ 
  isOpen, 
  onClose, 
  groupToMove, 
  availableSections, 
  onMoveToSection,
  onCreateNewSection 
}: MoveToSectionModalProps) {
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [newSectionName, setNewSectionName] = useState("");

  useEffect(() => {
    if (!isOpen) {
      setSelectedSectionId(null);
      setIsCreatingNew(false);
      setNewSectionName("");
    }
  }, [isOpen]);

  const handleMove = () => {
    if (!groupToMove) return;

    if (isCreatingNew && newSectionName.trim()) {
      onCreateNewSection(newSectionName.trim(), groupToMove.id);
    } else if (selectedSectionId) {
      onMoveToSection(groupToMove.id, selectedSectionId);
    }
    onClose();
  };

  if (!isOpen || !groupToMove) return null;

  return (
    <div className="fixed inset-0 bg-primary/75 flex items-center justify-center z-50">
      <div className="bg-[color:var(--color-card)] rounded-lg shadow-xl w-full max-w-[500px] mx-4">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[color:var(--color-border-strong)]">
          <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-xl)] text-[color:var(--color-foreground)] leading-[24px]">
            Move "{groupToMove.name}" to section
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-[color:var(--color-surface)] rounded transition-colors"
          >
            <X className="w-5 h-5 text-[color:var(--color-placeholder)]" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {!isCreatingNew ? (
            <>
              {/* Available Sections */}
              <div className="space-y-3">
                <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[19.2px]">
                  Select a section:
                </h3>
                <div className="space-y-2">
                  {availableSections.map((section) => (
                    <label
                      key={section.id}
                      className="flex items-center gap-3 p-3 border border-[color:var(--color-border-strong)] rounded-lg hover:bg-[color:var(--color-surface)] cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="section"
                        value={section.id}
                        checked={selectedSectionId === section.id}
                        onChange={(e) => setSelectedSectionId(e.target.value)}
                        className="w-4 h-4 text-[color:var(--color-brand)] border-[color:var(--color-border-strong)] focus:ring-[color:var(--color-brand)]"
                      />
                      <div>
                        <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.2px]">
                          {section.name}
                        </div>
                        <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] leading-[16.8px]">
                          {section.groups.length} group{section.groups.length !== 1 ? 's' : ''}
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Create New Section Option */}
              <div className="border-t border-[color:var(--color-border-strong)] pt-4">
                <button
                  onClick={() => setIsCreatingNew(true)}
                  className="flex items-center gap-2 text-[color:var(--color-brand)] font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[18.2px] hover:bg-[color:var(--color-surface)] p-2 rounded transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Create new section
                </button>
              </div>
            </>
          ) : (
            /* Create New Section Form */
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsCreatingNew(false)}
                  className="text-[color:var(--color-brand)] hover:bg-[color:var(--color-surface)] p-1 rounded transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[19.2px]">
                  Create new section
                </h3>
              </div>
              <div>
                <label className="block font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[18.2px] mb-2">
                  Section name
                </label>
                <input
                  type="text"
                  value={newSectionName}
                  onChange={(e) => setNewSectionName(e.target.value)}
                  className="w-full px-4 py-3 border border-[color:var(--color-border-strong)] rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[22.4px] focus:outline-none focus:border-[color:var(--color-brand)]"
                  placeholder="Enter section name"
                  autoFocus
                />
              </div>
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
            onClick={handleMove}
            disabled={!selectedSectionId && (!isCreatingNew || !newSectionName.trim())}
            className="px-6 py-2 bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] font-[family:var(--font-family-bold)] text-[length:var(--text-base)] leading-[19.2px] rounded hover:bg-[color:var(--color-brand-hover)] transition-colors disabled:bg-[color:var(--color-border-strong)] disabled:text-[color:var(--color-placeholder)] disabled:cursor-not-allowed"
          >
            {isCreatingNew ? "Create & Move" : "Move to Section"}
          </button>
        </div>
      </div>
    </div>
  );
}

export function ManageGroups({ onGroupClick, onUserClick }: ManageGroupsProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isCreateGroupModalOpen, setIsCreateGroupModalOpen] = useState(false);
  const [isCreateSectionModalOpen, setIsCreateSectionModalOpen] = useState(false);
  const [isMoveToSectionModalOpen, setIsMoveToSectionModalOpen] = useState(false);
  const [groupToMove, setGroupToMove] = useState<Group | null>(null);
  const [sections, setSections] = useState<Section[]>([]);
  const [ungroupedGroups, setUngroupedGroups] = useState<Group[]>([]);

  // Initialize sections with groups from mock data
  useEffect(() => {
    const initialSections: Section[] = [
      {
        id: 'departments',
        name: 'Departments',
        isExpanded: true,
        groups: mockTeams.slice(0, 6).map(team => ({
          id: team.id,
          name: team.name,
          userCount: team.memberIds.length
        }))
      },
      {
        id: 'teams',
        name: 'Teams',
        isExpanded: false,
        groups: mockTeams.slice(6, 12).map(team => ({
          id: team.id,
          name: team.name,
          userCount: team.memberIds.length
        }))
      },
      {
        id: 'projects',
        name: 'Projects',
        isExpanded: false,
        groups: mockTeams.slice(12, 16).map(team => ({
          id: team.id,
          name: team.name,
          userCount: team.memberIds.length
        }))
      }
    ];
    setSections(initialSections);

    // Set some groups as ungrouped (not part of any section)
    const initialUngroupedGroups: Group[] = mockTeams.slice(16).map(team => ({
      id: team.id,
      name: team.name,
      userCount: team.memberIds.length
    }));
    setUngroupedGroups(initialUngroupedGroups);
  }, []);

  const filteredSections = sections.map(section => ({
    ...section,
    groups: section.groups.filter(group =>
      group.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(section => section.groups.length > 0);

  const filteredUngroupedGroups = ungroupedGroups.filter(group =>
    group.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDropdownClick = (dropdownId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    setOpenDropdown(openDropdown === dropdownId ? null : dropdownId);
  };

  const handleSectionToggle = (sectionId: string) => {
    setSections(prev => prev.map(section => 
      section.id === sectionId 
        ? { ...section, isExpanded: !section.isExpanded }
        : section
    ));
  };

  const handleGroupClick = (groupName: string) => {
    if (onGroupClick) {
      onGroupClick(groupName);
    }
  };

  const handleCreateGroup = (groupData: { name: string; admins: any[]; section?: string }) => {
    const newGroup: Group = {
      id: `group-${Date.now()}`,
      name: groupData.name,
      userCount: 0
    };
    
    if (groupData.section) {
      // Add to the specified section
      setSections(prev => prev.map(section => 
        section.id === groupData.section || section.name === groupData.section
          ? { ...section, groups: [...section.groups, newGroup] }
          : section
      ));
    } else {
      // Add to ungrouped if no section specified
      setUngroupedGroups(prev => [...prev, newGroup]);
    }
  };

  const handleCreateSection = (sectionData: { name: string; selectedGroups: Group[] }) => {
    const newSection: Section = {
      id: `section-${Date.now()}`,
      name: sectionData.name,
      isExpanded: true,
      groups: sectionData.selectedGroups
    };
    
    // Remove selected groups from their current sections
    setSections(prev => prev.map(section => ({
      ...section,
      groups: section.groups.filter(group => 
        !sectionData.selectedGroups.some(selectedGroup => selectedGroup.id === group.id)
      )
    })));
    
    // Add the new section
    setSections(prev => [...prev, newSection]);
  };

  const handleMoveToSectionClick = (group: Group) => {
    setGroupToMove(group);
    setIsMoveToSectionModalOpen(true);
    setOpenDropdown(null);
  };

  const handleMoveToSection = (groupId: string, sectionId: string) => {
    // Find the group in ungrouped groups
    const group = ungroupedGroups.find(g => g.id === groupId);
    if (!group) return;

    // Remove from ungrouped
    setUngroupedGroups(prev => prev.filter(g => g.id !== groupId));

    // Add to the specified section
    setSections(prev => prev.map(section => 
      section.id === sectionId
        ? { ...section, groups: [...section.groups, group] }
        : section
    ));
  };

  const handleCreateNewSectionWithGroup = (sectionName: string, groupId: string) => {
    // Find the group in ungrouped groups
    const group = ungroupedGroups.find(g => g.id === groupId);
    if (!group) return;

    // Remove from ungrouped
    setUngroupedGroups(prev => prev.filter(g => g.id !== groupId));

    // Create new section with the group
    const newSection: Section = {
      id: `section-${Date.now()}`,
      name: sectionName,
      isExpanded: true,
      groups: [group]
    };

    setSections(prev => [...prev, newSection]);
  };

  const getTotalGroups = () => {
    return sections.reduce((total, section) => total + section.groups.length, 0) + ungroupedGroups.length;
  };

  const getFilteredTotalGroups = () => {
    return filteredSections.reduce((total, section) => total + section.groups.length, 0) + filteredUngroupedGroups.length;
  };

  // Get available groups that can be moved to a new section (excluding groups already in sections)
  const getAvailableGroups = () => {
    const allGroups = sections.flatMap(section => 
      section.groups.map(group => ({
        ...group,
        section: section.name
      }))
    );
    return allGroups;
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setOpenDropdown(null);
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <div className="max-w-7xl ml-[16px] mr-auto space-y-6 px-[24px] py-[21px]">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="font-[family:var(--font-family-bold)] text-[length:var(--text-2xl)] text-[color:var(--color-foreground)] leading-[38.4px]">
          Manage groups
        </h1>
        <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-lg)] text-[color:var(--color-muted-foreground)] leading-[25.2px]">
          Organize learners into teams, learning programs and projects using groups.{" "}
          <a href="#" className="text-[color:var(--color-brand)] underline hover:no-underline">Learn more</a>
        </p>
      </div>

      {/* Search and Actions */}
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[color:var(--color-placeholder)]" />
          <input
            type="text"
            placeholder="Search by section name or groups"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-[color:var(--color-border-strong)] rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-base)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)]"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsCreateGroupModalOpen(true)}
            className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-3 py-[8.5px] rounded flex items-center gap-1 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[18.2px] hover:bg-[color:var(--color-brand-hover)] transition-colors"
          >
            <Plus className="w-4 h-4" />
            Create group
          </button>
          <button
            onClick={() => setIsCreateSectionModalOpen(true)}
            className="border border-[color:var(--color-brand)] text-[color:var(--color-brand)] px-3 py-[8.5px] rounded flex items-center gap-1 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[18.2px] hover:bg-[color:var(--color-brand-light)] transition-colors"
          >
            <Plus className="w-4 h-4" />
            Create section
          </button>
        </div>
      </div>

      {/* Sections and Groups */}
      <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg overflow-hidden">
        {(filteredSections.length > 0 || filteredUngroupedGroups.length > 0) ? (
          <div className="divide-y divide-[color:var(--color-border-strong)]">
            {/* Ungrouped Groups */}
            {filteredUngroupedGroups.length > 0 && (
              <div className="bg-[color:var(--color-card)]">
                <div className="p-4 bg-[color:var(--color-surface)] border-b border-[color:var(--color-border-strong)]">
                  <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[19.2px]">
                    Ungrouped ({filteredUngroupedGroups.length})
                  </h3>
                </div>
                <div className="bg-[color:var(--color-card)]">
                  {filteredUngroupedGroups.map((group, index) => (
                    <div key={group.id}>
                      <div
                        onClick={() => handleGroupClick(group.name)}
                        className="flex items-center justify-between p-4 pl-12 hover:bg-[color:var(--color-surface)] transition-colors cursor-pointer group bg-[color:var(--color-card)]"
                      >
                        <div className="flex items-center gap-3 flex-1">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-brand)] leading-[18.2px] hover:underline transition-colors cursor-pointer">
                                {group.name}
                              </h4>
                              <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[18.2px]">
                                ({group.userCount})
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="relative" onClick={(e) => e.stopPropagation()}>
                          <div
                            onClick={(e) => handleDropdownClick(`ungrouped-${group.id}`, e)}
                            className="p-1 hover:bg-[color:var(--color-muted)] rounded transition-colors cursor-pointer"
                          >
                            <MoreVertical className="w-4 h-4 text-[color:var(--color-placeholder)]" />
                          </div>
                          {openDropdown === `ungrouped-${group.id}` && (
                            <div className="absolute top-full right-0 mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-20 min-w-[180px]">
                              <button 
                                onClick={() => handleMoveToSectionClick(group)}
                                className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                              >
                                <FolderPlus className="w-4 h-4" />
                                Move to section
                              </button>
                              <button className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2">
                                <ExportIcon />
                                Export this group
                              </button>
                              <button className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2">
                                <MembershipLogIcon />
                                Group membership log
                              </button>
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
                                Edit group name
                              </button>
                              <button className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-destructive)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2">
                                <DeleteIcon />
                                Delete group
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                      {index < filteredUngroupedGroups.length - 1 && (
                        <div className="border-b border-[color:var(--color-border-strong)] ml-12"></div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Sections */}
            {filteredSections.map((section) => (
              <div key={section.id} className="bg-[color:var(--color-card)]">
                {/* Section Header */}
                <button
                  onClick={() => handleSectionToggle(section.id)}
                  className="w-full flex items-center justify-between p-4 bg-[color:var(--color-surface)] hover:bg-[color:var(--color-muted)] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <ChevronRight 
                      className={`w-4 h-4 text-[color:var(--color-placeholder)] transition-transform ${
                        section.isExpanded ? 'rotate-90' : ''
                      }`} 
                    />
                    <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[19.2px]">
                      {section.name}
                    </h3>
                  </div>
                  
                  <div className="relative" onClick={(e) => e.stopPropagation()}>
                    <div
                      onClick={(e) => handleDropdownClick(`section-${section.id}`, e)}
                      className="p-1 hover:bg-[color:var(--color-border-strong)] rounded transition-colors cursor-pointer"
                    >
                      <MoreVertical className="w-5 h-5 text-[color:var(--color-placeholder)]" />
                    </div>
                    {openDropdown === `section-${section.id}` && (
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
                </button>

                {/* Groups */}
                {section.isExpanded && (
                  <div className="bg-[color:var(--color-card)]">
                    {section.groups.map((group, index) => (
                      <div key={group.id}>
                        <div
                          onClick={() => handleGroupClick(group.name)}
                          className="flex items-center justify-between p-4 pl-12 hover:bg-[color:var(--color-surface)] transition-colors cursor-pointer group bg-[color:var(--color-card)]"
                        >
                          <div className="flex items-center gap-3 flex-1">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-brand)] leading-[18.2px] hover:underline transition-colors cursor-pointer">
                                  {group.name}
                                </h4>
                                <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[18.2px]">
                                  ({group.userCount})
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="relative" onClick={(e) => e.stopPropagation()}>
                            <div
                              onClick={(e) => handleDropdownClick(`group-${group.id}`, e)}
                              className="p-1 hover:bg-[color:var(--color-muted)] rounded transition-colors cursor-pointer"
                            >
                              <MoreVertical className="w-4 h-4 text-[color:var(--color-placeholder)]" />
                            </div>
                            {openDropdown === `group-${group.id}` && (
                              <div className="absolute top-full right-0 mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-20 min-w-[180px]">
                                <button className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2">
                                  <ExportIcon />
                                  Export this group
                                </button>
                                <button className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2">
                                  <MembershipLogIcon />
                                  Group membership log
                                </button>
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
                                  Edit group name
                                </button>
                                <button className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-destructive)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2">
                                  <DeleteIcon />
                                  Delete group
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                        {index < section.groups.length - 1 && (
                          <div className="border-b border-[color:var(--color-border-strong)] ml-12"></div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-12">
            <Users className="w-12 h-12 text-[color:var(--color-placeholder)] mx-auto mb-4" />
            <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[21.6px] mb-2">
              No groups found
            </h3>
            <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)] leading-[22.4px]">
              {searchTerm 
                ? "Try adjusting your search terms or create a new group."
                : "Create your first group to get started with organizing your users."
              }
            </p>
          </div>
        )}
      </div>

      {/* Results count */}
      {(filteredSections.length > 0 || filteredUngroupedGroups.length > 0) && (
        <div className="text-[color:var(--color-muted-foreground)] font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] leading-[19.6px]">
          Showing {getFilteredTotalGroups()} of {getTotalGroups()} groups
        </div>
      )}

      {/* Create Group Modal */}
      <CreateGroupModal
        isOpen={isCreateGroupModalOpen}
        onClose={() => setIsCreateGroupModalOpen(false)}
        onCreateGroup={handleCreateGroup}
        availableSections={sections
          .filter(section => section.groups.length > 0) // Only show sections that have groups
          .map(section => ({ id: section.id, name: section.name }))
        }
      />

      {/* Create Section Modal */}
      <CreateSectionModal
        isOpen={isCreateSectionModalOpen}
        onClose={() => setIsCreateSectionModalOpen(false)}
        onCreateSection={handleCreateSection}
        availableGroups={getAvailableGroups()}
      />

      {/* Move To Section Modal */}
      <MoveToSectionModal
        isOpen={isMoveToSectionModalOpen}
        onClose={() => setIsMoveToSectionModalOpen(false)}
        groupToMove={groupToMove}
        availableSections={sections}
        onMoveToSection={handleMoveToSection}
        onCreateNewSection={handleCreateNewSectionWithGroup}
      />
    </div>
  );
}