import { useState, useMemo } from "react";
import { X, Search, FileCheck, Star, Calendar, ChevronDown, Users as UsersIcon, AlertTriangle, FileText, Trash2, ChevronLeft, ChevronRight, Link, Globe, Lock, Award, FlaskConical, Route, BookOpen } from "lucide-react";
import { ImageWithFallback } from './figma/ImageWithFallback';
import { mockTeams } from "../data/mockTeams";

interface User {
  id: string;
  name: string;
  email: string;
  licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null;
  avatar: string;
}

interface Group {
  id: string;
  name: string;
  memberCount: number;
  membersWithAccess: number;
  memberIds: string[];
}

interface ContentItem {
  id: string;
  name: string;
  description: string;
  duration?: string;
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  rating: number;
  ratingCount: number;
  accessTypes: string[];
  thumbnail: string;
  type: 'Course' | 'Path' | 'Lab' | 'Assessment' | 'Badge';
  url?: string;
}

interface UniversalAssignmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  users: User[];
  contentType: 'Course' | 'Path' | 'Lab' | 'Assessment' | 'Badge';
  onAddAssignments?: (assignments: UserAssignment[]) => void;
  onUpdateUserLicense?: (userId: string, licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null) => void;
  onBulkUpdateUserLicenses?: (userIds: string[], licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null) => void;
  showSuccessToast?: (title: string, description: string) => void;
}

interface UserAssignment {
  userId: string;
  assignmentId: string;
  assignmentType: 'Course' | 'Path' | 'Lab' | 'Assessment' | 'Badge';
  assignedDate: string;
  assignedBy: string;
}

interface UserWithoutAccess {
  user: User;
  reason: string;
}

// Mock content data for different types
const mockContent: Record<string, ContentItem[]> = {
  Course: [
    {
      id: 'course-1',
      name: 'Advanced React Development',
      description: 'Master advanced React concepts including hooks, context, performance optimization, and modern patterns.',
      duration: '8 hours',
      difficulty: 'Advanced',
      category: 'Development',
      rating: 4.8,
      ratingCount: 1234,
      accessTypes: ['Enterprise'],
      thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=225&fit=crop',
      type: 'Course',
      url: 'https://udemy.com/course/advanced-react-development'
    },
    {
      id: 'course-2',
      name: 'Machine Learning Fundamentals',
      description: 'Introduction to machine learning concepts, algorithms, and practical applications using Python.',
      duration: '12 hours',
      difficulty: 'Intermediate',
      category: 'AI/ML',
      rating: 4.7,
      ratingCount: 890,
      accessTypes: ['AI Readiness', 'AI Growth'],
      thumbnail: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=225&fit=crop',
      type: 'Course',
      url: 'https://udemy.com/course/machine-learning-fundamentals'
    }
  ],
  Path: [
    {
      id: 'path-1',
      name: 'Full Stack Developer Path',
      description: 'Complete learning path from frontend to backend development with modern technologies.',
      duration: '40 hours',
      category: 'Development',
      rating: 4.9,
      ratingCount: 567,
      accessTypes: ['Enterprise'],
      thumbnail: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=225&fit=crop',
      type: 'Path'
    }
  ],
  Lab: [
    {
      id: 'lab-1',
      name: 'AWS Cloud Deployment Lab',
      description: 'Hands-on experience deploying applications to AWS using various services and best practices.',
      duration: '2 hours',
      category: 'Cloud Computing',
      rating: 4.6,
      ratingCount: 423,
      accessTypes: ['Enterprise'],
      thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=225&fit=crop',
      type: 'Lab'
    }
  ],
  Assessment: [
    {
      id: 'assess-1',
      name: 'Python Programming Assessment',
      description: 'Test your knowledge of Python basics including variables, data types, and control structures.',
      duration: '45 minutes',
      difficulty: 'Beginner',
      category: 'Programming',
      rating: 4.7,
      ratingCount: 892,
      accessTypes: ['Enterprise'],
      thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=225&fit=crop',
      type: 'Assessment'
    }
  ],
  Badge: [
    {
      id: 'badge-1',
      name: 'AI Innovator Badge',
      description: 'Demonstrate expertise in AI concepts and practical applications.',
      category: 'AI/ML',
      rating: 4.8,
      ratingCount: 156,
      accessTypes: ['AI Readiness', 'AI Growth'],
      thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=225&fit=crop',
      type: 'Badge'
    }
  ]
};

export function UniversalAssignmentModal({ 
  isOpen, 
  onClose, 
  users, 
  contentType, 
  onAddAssignments,
  onUpdateUserLicense,
  onBulkUpdateUserLicenses,
  showSuccessToast
}: UniversalAssignmentModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedContent, setSelectedContent] = useState<ContentItem | null>(null);
  const [urlInput, setUrlInput] = useState('');
  const [isUrlMode, setIsUrlMode] = useState(false);
  
  // Step 1 state (Content Browser)
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedAccessType, setSelectedAccessType] = useState<string>('All');

  // Step 2 state (Assignment)
  const [assignmentSearchTerm, setAssignmentSearchTerm] = useState('');
  const [selectedUsers, setSelectedUsers] = useState<User[]>([]);
  const [selectedGroups, setSelectedGroups] = useState<Group[]>([]);
  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [message, setMessage] = useState('Hello,\n\nThis content has been assigned to you.');
  const [dueDate, setDueDate] = useState<string>("Don't set a due date");
  const [openDueDateDropdown, setOpenDueDateDropdown] = useState(false);
  const [autoAssign, setAutoAssign] = useState(false);

  // Step 3 state (License Issues)
  const [usersWithoutAccess, setUsersWithoutAccess] = useState<UserWithoutAccess[]>([]);
  const [usersToRemove, setUsersToRemove] = useState<string[]>([]);
  const [usersToChangeLicense, setUsersToChangeLicense] = useState<{ userId: string; newLicense: string }[]>([]);

  // Get content items for current type
  const contentItems = mockContent[contentType] || [];

  // Get unique categories and access types
  const categories = useMemo(() => {
    const cats = Array.from(new Set(contentItems.map(item => item.category)));
    return ['All', ...cats];
  }, [contentItems]);

  const accessTypes = useMemo(() => {
    const types = Array.from(new Set(contentItems.flatMap(item => item.accessTypes)));
    return ['All', ...types];
  }, [contentItems]);

  // Filter content based on search and filters (Step 1)
  const filteredContent = useMemo(() => {
    return contentItems.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.category.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesAccessType = selectedAccessType === 'All' || item.accessTypes.includes(selectedAccessType);
      
      return matchesSearch && matchesCategory && matchesAccessType;
    });
  }, [searchTerm, selectedCategory, selectedAccessType, contentItems]);

  // Convert mock teams to groups with access calculations (Step 2)
  const availableGroups = useMemo(() => {
    if (!selectedContent) return [];
    
    return mockTeams.map(team => {
      const membersWithAccess = team.memberIds.filter(memberId => {
        const user = users.find(u => u.id === memberId);
        return user && user.licenseType && selectedContent.accessTypes.includes(user.licenseType);
      }).length;

      return {
        id: team.id,
        name: team.name,
        memberCount: team.memberIds.length,
        membersWithAccess,
        memberIds: team.memberIds
      };
    });
  }, [users, selectedContent]);

  // Filter users and groups based on search (Step 2)
  const filteredUsers = useMemo(() => {
    return users.filter(user => 
      user.name.toLowerCase().includes(assignmentSearchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(assignmentSearchTerm.toLowerCase())
    );
  }, [users, assignmentSearchTerm]);

  const filteredGroups = useMemo(() => {
    return availableGroups.filter(group =>
      group.name.toLowerCase().includes(assignmentSearchTerm.toLowerCase())
    );
  }, [availableGroups, assignmentSearchTerm]);

  // Calculate total users to be assigned and identify license issues
  const assignmentAnalysis = useMemo(() => {
    if (!selectedContent) return { totalUsers: 0, usersWithoutAccess: [] };

    const allUserIds = new Set<string>();
    const problemUsers: UserWithoutAccess[] = [];

    // Add individually selected users
    selectedUsers.forEach(user => {
      allUserIds.add(user.id);
      if (!user.licenseType || !selectedContent.accessTypes.includes(user.licenseType)) {
        problemUsers.push({
          user,
          reason: user.licenseType 
            ? `Has ${user.licenseType} license, needs ${selectedContent.accessTypes.join(' or ')}`
            : 'No license assigned'
        });
      }
    });

    // Add users from selected groups
    selectedGroups.forEach(group => {
      group.memberIds.forEach(memberId => {
        const user = users.find(u => u.id === memberId);
        if (user) {
          allUserIds.add(user.id);
          if (!user.licenseType || !selectedContent.accessTypes.includes(user.licenseType)) {
            // Only add if not already in the list
            if (!problemUsers.some(p => p.user.id === user.id)) {
              problemUsers.push({
                user,
                reason: user.licenseType 
                  ? `Has ${user.licenseType} license, needs ${selectedContent.accessTypes.join(' or ')}`
                  : 'No license assigned'
              });
            }
          }
        }
      });
    });

    return {
      totalUsers: allUserIds.size + (csvFile ? 1 : 0),
      usersWithoutAccess: problemUsers
    };
  }, [selectedUsers, selectedGroups, csvFile, users, selectedContent]);

  // Helper functions
  const getContentTypeIcon = () => {
    switch (contentType) {
      case 'Course': return <BookOpen className="w-4 h-4" />;
      case 'Path': return <Route className="w-4 h-4" />;
      case 'Lab': return <FlaskConical className="w-4 h-4" />;
      case 'Assessment': return <FileCheck className="w-4 h-4" />;
      case 'Badge': return <Award className="w-4 h-4" />;
      default: return <BookOpen className="w-4 h-4" />;
    }
  };

  const getLicenseBadgeColor = () => {
    return 'bg-[color:var(--color-info-light)] text-[color:var(--color-info)] border-[color:var(--color-info)]';
  };

  const getDifficultyColor = (difficulty: 'Beginner' | 'Intermediate' | 'Advanced') => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-[color:var(--color-info-light)] text-[color:var(--color-info)] border-[color:var(--color-info)]';
      case 'Intermediate':
        return 'bg-[color:var(--color-warning-light)] text-[color:var(--color-warning-text)] border-[color:var(--color-warning-border)]';
      case 'Advanced':
        return 'bg-[color:var(--color-destructive-light)] text-[color:var(--color-destructive)] border-[color:var(--color-destructive)]';
      default:
        return 'bg-[color:var(--color-surface)] text-[color:var(--color-muted-foreground)] border-[color:var(--color-border-strong)]';
    }
  };

  // Event handlers
  const handleSelectContent = (content: ContentItem) => {
    setSelectedContent(content);
    setCurrentStep(2);
  };

  const handleUrlSubmit = () => {
    if (!urlInput.trim()) return;

    // Create content item from URL
    const contentFromUrl: ContentItem = {
      id: `url-${Date.now()}`,
      name: extractNameFromUrl(urlInput),
      description: `Content imported from URL: ${urlInput}`,
      category: 'Imported',
      rating: 0,
      ratingCount: 0,
      accessTypes: ['Enterprise', 'AI Readiness', 'AI Growth'], // Default to all
      thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=225&fit=crop',
      type: contentType,
      url: urlInput
    };

    setSelectedContent(contentFromUrl);
    setCurrentStep(2);
  };

  const extractNameFromUrl = (url: string): string => {
    try {
      const urlObj = new URL(url);
      const pathParts = urlObj.pathname.split('/').filter(Boolean);
      const lastPart = pathParts[pathParts.length - 1] || 'Imported Content';
      return lastPart.split('-').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
      ).join(' ');
    } catch {
      return 'Imported Content';
    }
  };

  const handleBackToStep1 = () => {
    setCurrentStep(1);
  };

  const handleUserSelect = (user: User) => {
    if (selectedUsers.find(u => u.id === user.id)) {
      setSelectedUsers(prev => prev.filter(u => u.id !== user.id));
    } else {
      setSelectedUsers(prev => [...prev, user]);
    }
  };

  const handleGroupSelect = (group: Group) => {
    if (selectedGroups.find(g => g.id === group.id)) {
      setSelectedGroups(prev => prev.filter(g => g.id !== group.id));
    } else {
      setSelectedGroups(prev => [...prev, group]);
    }
  };

  const handleRemoveUser = (userId: string) => {
    setSelectedUsers(prev => prev.filter(u => u.id !== userId));
  };

  const handleRemoveGroup = (groupId: string) => {
    setSelectedGroups(prev => prev.filter(g => g.id !== groupId));
  };

  const handleFileSelect = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.csv';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        setCsvFile(file);
      }
    };
    input.click();
  };

  const handleRemoveFile = () => {
    setCsvFile(null);
  };

  const handleProceedToLicenseResolution = () => {
    setUsersWithoutAccess(assignmentAnalysis.usersWithoutAccess);
    setCurrentStep(3);
  };

  const handleSkipLicenseResolution = () => {
    handleFinalAssign();
  };

  const handleToggleUserForRemoval = (userId: string) => {
    setUsersToRemove(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const handleChangeLicenseForUser = (userId: string, newLicense: string) => {
    setUsersToChangeLicense(prev => {
      const existing = prev.find(item => item.userId === userId);
      if (existing) {
        return prev.map(item => 
          item.userId === userId ? { ...item, newLicense } : item
        );
      } else {
        return [...prev, { userId, newLicense }];
      }
    });
  };

  const handleResolveLicenseIssues = () => {
    // Update licenses for users who need them changed
    usersToChangeLicense.forEach(({ userId, newLicense }) => {
      if (onUpdateUserLicense) {
        onUpdateUserLicense(userId, newLicense as any);
      }
    });

    // Remove users who are marked for removal
    setSelectedUsers(prev => prev.filter(user => !usersToRemove.includes(user.id)));
    
    // Filter groups to remove users marked for removal
    const updatedGroups = selectedGroups.map(group => ({
      ...group,
      memberIds: group.memberIds.filter(id => !usersToRemove.includes(id)),
      memberCount: group.memberIds.filter(id => !usersToRemove.includes(id)).length
    })).filter(group => group.memberCount > 0);
    
    setSelectedGroups(updatedGroups);

    // Proceed to final assignment
    handleFinalAssign();
  };

  const handleFinalAssign = () => {
    if (!selectedContent) return;

    // Collect all user IDs to be assigned (excluding removed users)
    const allUserIds: string[] = [];
    
    // Add individually selected users (excluding removed ones)
    selectedUsers.forEach(user => {
      if (!usersToRemove.includes(user.id)) {
        allUserIds.push(user.id);
      }
    });
    
    // Add users from selected groups (excluding removed ones)
    selectedGroups.forEach(group => {
      group.memberIds.forEach(id => {
        if (!usersToRemove.includes(id)) {
          allUserIds.push(id);
        }
      });
    });
    
    // Create assignment records
    const newAssignments: UserAssignment[] = allUserIds.map(userId => ({
      userId,
      assignmentId: selectedContent.id,
      assignmentType: contentType,
      assignedDate: new Date().toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric' 
      }),
      assignedBy: 'Me'
    }));
    
    // Call the callback to add assignments to global state
    if (onAddAssignments && newAssignments.length > 0) {
      onAddAssignments(newAssignments);
    }

    // Show success toast in bottom left
    if (showSuccessToast) {
      showSuccessToast(
        `${contentType} assigned successfully`,
        `${allUserIds.length} user${allUserIds.length !== 1 ? 's have' : ' has'} been assigned to "${selectedContent.name}".`
      );
    }
    
    handleCancel();
  };

  const handleAssign = () => {
    if (assignmentAnalysis.usersWithoutAccess.length > 0) {
      handleProceedToLicenseResolution();
    } else {
      handleFinalAssign();
    }
  };

  const handleCancel = () => {
    // Reset all state
    setCurrentStep(1);
    setSelectedContent(null);
    setUrlInput('');
    setIsUrlMode(false);
    setSearchTerm('');
    setSelectedCategory('All');
    setSelectedAccessType('All');
    setAssignmentSearchTerm('');
    setSelectedUsers([]);
    setSelectedGroups([]);
    setCsvFile(null);
    setMessage('Hello,\n\nThis content has been assigned to you.');
    setDueDate("Don't set a due date");
    setAutoAssign(false);
    setUsersWithoutAccess([]);
    setUsersToRemove([]);
    setUsersToChangeLicense([]);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-[color:var(--color-foreground)]/50 flex items-center justify-center z-50">
      <div className="bg-[color:var(--color-card)] rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto m-4">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[color:var(--color-border-strong)]">
          <div className="flex items-center gap-4">
            <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)] leading-[21.6px]">
              {currentStep === 1 ? `Browse ${contentType.toLowerCase()}s` : 
               currentStep === 2 ? `Assign ${contentType.toLowerCase()}` :
               'Resolve access issues'}
            </h2>
            
            {/* Step Indicator */}
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[length:var(--text-xs)] font-[family:var(--font-family-bold)] ${
                currentStep >= 1 ? 'bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)]' : 'bg-[color:var(--color-surface)] text-[color:var(--color-muted-foreground)]'
              }`}>
                1
              </div>
              <div className={`w-4 h-0.5 ${currentStep >= 2 ? 'bg-[color:var(--color-brand)]' : 'bg-[color:var(--color-border-strong)]'}`}></div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[length:var(--text-xs)] font-[family:var(--font-family-bold)] ${
                currentStep >= 2 ? 'bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)]' : 'bg-[color:var(--color-surface)] text-[color:var(--color-muted-foreground)]'
              }`}>
                2
              </div>
              {assignmentAnalysis.usersWithoutAccess.length > 0 && (
                <>
                  <div className={`w-4 h-0.5 ${currentStep >= 3 ? 'bg-[color:var(--color-brand)]' : 'bg-[color:var(--color-border-strong)]'}`}></div>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[length:var(--text-xs)] font-[family:var(--font-family-bold)] ${
                    currentStep >= 3 ? 'bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)]' : 'bg-[color:var(--color-surface)] text-[color:var(--color-muted-foreground)]'
                  }`}>
                    3
                  </div>
                </>
              )}
            </div>
          </div>
          
          <button
            onClick={onClose}
            className="p-1 hover:bg-[color:var(--color-surface)] rounded transition-colors"
          >
            <X className="w-5 h-5 text-[color:var(--color-muted-foreground)]" />
          </button>
        </div>

        {/* Step 1: Content Browser */}
        {currentStep === 1 && (
          <>
            {/* Search and Filters */}
            <div className="p-6 border-b border-[color:var(--color-border-strong)]">
              <div className="space-y-4">
                {/* URL Input Toggle */}
                <div className="flex items-center gap-4 mb-4">
                  <button
                    onClick={() => setIsUrlMode(false)}
                    className={`px-4 py-2 rounded-lg font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] transition-colors ${
                      !isUrlMode 
                        ? 'bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)]' 
                        : 'bg-[color:var(--color-surface)] text-[color:var(--color-muted-foreground)] hover:bg-[color:var(--color-accent)]'
                    }`}
                  >
                    Browse Content
                  </button>
                  <button
                    onClick={() => setIsUrlMode(true)}
                    className={`px-4 py-2 rounded-lg font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] transition-colors flex items-center gap-2 ${
                      isUrlMode 
                        ? 'bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)]' 
                        : 'bg-[color:var(--color-surface)] text-[color:var(--color-muted-foreground)] hover:bg-[color:var(--color-accent)]'
                    }`}
                  >
                    <Link className="w-4 h-4" />
                    Paste URL
                  </button>
                </div>

                {isUrlMode ? (
                  /* URL Input Mode */
                  <div className="space-y-4">
                    <div>
                      <label className="block font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] mb-2">
                        Paste {contentType} URL
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="url"
                          placeholder={`Enter ${contentType.toLowerCase()} URL here...`}
                          value={urlInput}
                          onChange={(e) => setUrlInput(e.target.value)}
                          className="flex-1 px-3 py-2 border border-[color:var(--color-border-strong)] rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-base)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)]"
                        />
                        <button
                          onClick={handleUrlSubmit}
                          disabled={!urlInput.trim()}
                          className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-4 py-2 rounded-lg font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] hover:bg-[color:var(--color-brand-hover)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          Add
                        </button>
                      </div>
                    </div>

                    {/* Preview if URL is entered */}
                    {urlInput.trim() && (
                      <div className="border border-[color:var(--color-border-strong)] rounded-lg p-4 bg-[color:var(--color-surface)]">
                        <div className="flex gap-4">
                          <div className="w-32 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-[color:var(--color-accent)]">
                            <ImageWithFallback
                              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=225&fit=crop"
                              alt="URL preview"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] mb-1">
                              {extractNameFromUrl(urlInput)}
                            </h3>
                            <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] mb-2">
                              Content from: {urlInput}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  /* Browse Mode */
                  <>
                    {/* Search */}
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[color:var(--color-placeholder)]" />
                      <input
                        type="text"
                        placeholder={`Search ${contentType.toLowerCase()}s by name, category, or description`}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-[color:var(--color-border-strong)] rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-base)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)]"
                      />
                    </div>

                    {/* Filters */}
                    <div className="flex gap-4">
                      <div className="flex-1">
                        <label className="block font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] mb-2">
                          Category
                        </label>
                        <select
                          value={selectedCategory}
                          onChange={(e) => setSelectedCategory(e.target.value)}
                          className="w-full px-3 py-2 border border-[color:var(--color-border-strong)] rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)]"
                        >
                          {categories.map((category) => (
                            <option key={category} value={category}>
                              {category}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex-1">
                        <label className="block font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] mb-2">
                          Access Type
                        </label>
                        <select
                          value={selectedAccessType}
                          onChange={(e) => setSelectedAccessType(e.target.value)}
                          className="w-full px-3 py-2 border border-[color:var(--color-border-strong)] rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)]"
                        >
                          {accessTypes.map((accessType) => (
                            <option key={accessType} value={accessType}>
                              {accessType}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {!isUrlMode && (
              /* Content List */
              <div className="p-6">
                <div className="space-y-4">
                  {filteredContent.length > 0 ? (
                    <>
                      <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] mb-4">
                        Showing {filteredContent.length} {contentType.toLowerCase()}{filteredContent.length !== 1 ? 's' : ''}
                      </div>
                      
                      {filteredContent.map((item) => (
                        <div key={item.id} className="border border-[color:var(--color-border-strong)] rounded-lg p-4 hover:bg-[color:var(--color-surface)] transition-colors">
                          <div className="flex gap-4">
                            {/* Thumbnail */}
                            <div className="w-32 h-20 rounded-lg overflow-hidden flex-shrink-0">
                              <ImageWithFallback
                                src={item.thumbnail}
                                alt={item.name}
                                className="w-full h-full object-cover"
                              />
                            </div>

                            {/* Content */}
                            <div className="flex-1 space-y-2">
                              <div className="flex items-start justify-between">
                                <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[19.2px]">
                                  {item.name}
                                </h3>
                                <button
                                  onClick={() => handleSelectContent(item)}
                                  className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-4 py-2 rounded font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] hover:bg-[color:var(--color-brand-hover)] transition-colors flex items-center gap-2"
                                >
                                  {getContentTypeIcon()}
                                  Select
                                </button>
                              </div>

                              <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px] line-clamp-2">
                                {item.description}
                              </p>

                              <div className="flex items-center gap-4">
                                {item.rating > 0 && (
                                  <div className="flex items-center gap-1">
                                    <Star className="w-4 h-4 text-[color:var(--color-warning)] fill-current" />
                                    <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                                      {item.rating}
                                    </span>
                                    <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)]">
                                      ({item.ratingCount.toLocaleString()})
                                    </span>
                                  </div>
                                )}

                                {item.duration && (
                                  <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
                                    {item.duration}
                                  </span>
                                )}
                              </div>

                              <div className="flex flex-wrap gap-1">
                                {item.accessTypes.map((accessType) => (
                                  <span 
                                    key={accessType}
                                    className={`px-2 py-1 rounded-full text-[length:var(--text-xs)] font-[family:var(--font-family-bold)] border ${getLicenseBadgeColor()}`}
                                  >
                                    {accessType}
                                  </span>
                                ))}
                                {item.difficulty && (
                                  <span className={`px-2 py-1 rounded-full text-[length:var(--text-xs)] font-[family:var(--font-family-bold)] border ${getDifficultyColor(item.difficulty)}`}>
                                    {item.difficulty}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </>
                  ) : (
                    <div className="text-center py-12">
                      <div className="w-12 h-12 text-[color:var(--color-placeholder)] mx-auto mb-4 flex items-center justify-center">
                        {getContentTypeIcon()}
                      </div>
                      <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)] mb-2">
                        No {contentType.toLowerCase()}s found
                      </h3>
                      <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)]">
                        Try adjusting your search or filters to find {contentType.toLowerCase()}s.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Footer for Step 1 */}
            <div className="flex items-center justify-end gap-3 p-6 border-t border-[color:var(--color-border-strong)]">
              <button
                onClick={handleCancel}
                className="px-4 py-2 text-[color:var(--color-brand)] hover:bg-[color:var(--color-surface)] transition-colors font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] rounded"
              >
                Cancel
              </button>
            </div>
          </>
        )}

        {/* Step 2: Assignment Configuration */}
        {currentStep === 2 && selectedContent && (
          <>
            {/* Content */}
            <div className="p-6 space-y-6 max-h-[calc(90vh-200px)] overflow-y-auto">
              {/* Selected Content Preview */}
              <div className="border border-[color:var(--color-border-strong)] rounded-lg p-4 bg-[color:var(--color-surface)]">
                <div className="flex items-start gap-3">
                  <div className="w-16 h-10 rounded overflow-hidden flex-shrink-0">
                    <ImageWithFallback 
                      src={selectedContent.thumbnail} 
                      alt="Content preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-brand)] mb-1 flex items-center gap-2">
                      {getContentTypeIcon()}
                      {selectedContent.name}
                    </div>
                    <div className="flex items-center gap-4 text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)]">
                      {selectedContent.duration && <span>{selectedContent.duration}</span>}
                      {selectedContent.difficulty && (
                        <span className={`px-2 py-1 rounded-full border ${getDifficultyColor(selectedContent.difficulty)}`}>
                          {selectedContent.difficulty}
                        </span>
                      )}
                      {selectedContent.url && (
                        <span className="flex items-center gap-1">
                          <Link className="w-3 h-3" />
                          URL Import
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={handleBackToStep1}
                    className="text-[color:var(--color-brand)] text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] underline hover:no-underline"
                  >
                    Change {contentType.toLowerCase()}
                  </button>
                </div>
              </div>

              {/* Search Users or Groups */}
              <div>
                <label className="block font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px] mb-3">
                  Search users or groups
                </label>
                
                {/* Selected Items Display */}
                {(selectedUsers.length > 0 || selectedGroups.length > 0) && (
                  <div className="border border-[color:var(--color-border-strong)] rounded-lg p-3 mb-3 max-h-32 overflow-y-auto">
                    {/* Selected Users */}
                    {selectedUsers.length > 0 && (
                      <div className="mb-3">
                        <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] mb-2">Users</div>
                        <div className="flex flex-wrap gap-2">
                          {selectedUsers.map((user) => (
                            <div key={user.id} className="flex items-center gap-2 bg-[color:var(--color-surface)] rounded px-3 py-1">
                              <div className="w-6 h-6 rounded-full bg-[color:var(--color-brand)] flex items-center justify-center">
                                <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-2xs)] text-[color:var(--color-primary-foreground)]">
                                  {user.avatar}
                                </span>
                              </div>
                              <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                                {user.name}
                              </span>
                              {/* Show warning if user lacks license */}
                              {(!user.licenseType || !selectedContent.accessTypes.includes(user.licenseType)) && (
                                <AlertTriangle className="w-3 h-3 text-[color:var(--color-warning-text)]" />
                              )}
                              <button
                                onClick={() => handleRemoveUser(user.id)}
                                className="text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)]"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Selected Groups */}
                    {selectedGroups.length > 0 && (
                      <div>
                        <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] mb-2">Groups</div>
                        <div className="flex flex-wrap gap-2">
                          {selectedGroups.map((group) => (
                            <div key={group.id} className="flex items-center gap-2 bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] rounded px-3 py-1">
                              <UsersIcon className="w-4 h-4" />
                              <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)]">
                                {group.name} ({group.memberCount})
                              </span>
                              {group.membersWithAccess < group.memberCount && (
                                <AlertTriangle className="w-3 h-3 text-[color:var(--color-warning-border)]" />
                              )}
                              <button
                                onClick={() => handleRemoveGroup(group.id)}
                                className="text-[color:var(--color-primary-foreground)] hover:opacity-80"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <input
                  type="text"
                  placeholder="Enter name, email or group"
                  value={assignmentSearchTerm}
                  onChange={(e) => setAssignmentSearchTerm(e.target.value)}
                  className="w-full px-3 py-2 border border-[color:var(--color-border-strong)] rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-base)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)]"
                />

                {/* Search Results */}
                {assignmentSearchTerm && (
                  <div className="mt-2 border border-[color:var(--color-border-strong)] rounded-lg max-h-48 overflow-y-auto">
                    {/* Users Results */}
                    {filteredUsers.length > 0 && (
                      <div className="p-3 border-b border-[color:var(--color-border-strong)]">
                        <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] mb-2">Users</div>
                        {filteredUsers.slice(0, 5).map((user) => {
                          const hasAccess = user.licenseType && selectedContent.accessTypes.includes(user.licenseType);
                          return (
                            <button
                              key={user.id}
                              onClick={() => handleUserSelect(user)}
                              className="w-full flex items-center gap-3 p-2 hover:bg-[color:var(--color-surface)] rounded transition-colors"
                            >
                              <div className="w-8 h-8 rounded-full bg-[color:var(--color-brand)] flex items-center justify-center">
                                <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] text-[color:var(--color-primary-foreground)]">
                                  {user.avatar}
                                </span>
                              </div>
                              <div className="flex-1 text-left">
                                <div className="flex items-center gap-2">
                                  <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                                    {user.name}
                                  </span>
                                  {!hasAccess && (
                                    <AlertTriangle className="w-4 h-4 text-[color:var(--color-destructive)]" />
                                  )}
                                </div>
                                <div className="flex items-center gap-2 mt-1">
                                  <span className="text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)]">{user.email}</span>
                                  {user.licenseType && (
                                    <span className={`px-2 py-0.5 rounded text-[length:var(--text-2xs)] font-[family:var(--font-family-bold)] border ${
                                      hasAccess ? getLicenseBadgeColor() : 'bg-[color:var(--color-destructive-light)] text-[color:var(--color-destructive)] border-[color:var(--color-destructive)]'
                                    }`}>
                                      {user.licenseType}
                                    </span>
                                  )}
                                  {!user.licenseType && (
                                    <span className="px-2 py-0.5 rounded text-[length:var(--text-2xs)] font-[family:var(--font-family-bold)] bg-[color:var(--color-destructive-light)] text-[color:var(--color-destructive)] border border-[color:var(--color-destructive)]">
                                      No License
                                    </span>
                                  )}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Groups Results */}
                    {filteredGroups.length > 0 && (
                      <div className="p-3">
                        <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] mb-2">Groups</div>
                        {filteredGroups.slice(0, 5).map((group) => (
                          <button
                            key={group.id}
                            onClick={() => handleGroupSelect(group)}
                            className="w-full flex items-center gap-3 p-2 hover:bg-[color:var(--color-surface)] rounded transition-colors"
                          >
                            <div className="w-8 h-8 rounded-full bg-[color:var(--color-brand)] flex items-center justify-center">
                              <UsersIcon className="w-4 h-4 text-[color:var(--color-primary-foreground)]" />
                            </div>
                            <div className="flex-1 text-left">
                              <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                                {group.name} ({group.memberCount})
                              </div>
                              {group.membersWithAccess < group.memberCount && (
                                <div className="flex items-center gap-1 mt-1">
                                  <AlertTriangle className="w-3 h-3 text-[color:var(--color-warning-text)]" />
                                  <span className="text-[length:var(--text-2xs)] text-[color:var(--color-warning-text)]">
                                    {group.memberCount - group.membersWithAccess} members lack required licenses
                                  </span>
                                </div>
                              )}
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Auto-assign checkbox for groups */}
                {selectedGroups.length > 0 && (
                  <div className="mt-3">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={autoAssign}
                        onChange={(e) => setAutoAssign(e.target.checked)}
                        className="w-4 h-4 text-[color:var(--color-brand)] border-[color:var(--color-border-strong)] rounded focus:ring-[color:var(--color-brand)]"
                      />
                      <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                        Automatically assign {contentType.toLowerCase()} when users are added to this group.
                      </span>
                    </label>
                    <button className="text-[color:var(--color-brand)] text-[length:var(--text-xs)] font-[family:var(--font-family-regular)] underline hover:no-underline">
                      Learn more
                    </button>
                  </div>
                )}
              </div>

              {/* CSV Upload */}
              <div>
                <label className="block font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px] mb-3">
                  Or choose your CSV file:
                </label>
                
                <div className="border border-[color:var(--color-border-strong)] rounded-lg p-4 flex items-center justify-between">
                  {csvFile ? (
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-[color:var(--color-muted-foreground)]" />
                      <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                        {csvFile.name}
                      </span>
                      <button
                        onClick={handleRemoveFile}
                        className="text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-destructive)]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-placeholder)]">
                      No file selected
                    </span>
                  )}
                  
                  <button
                    onClick={handleFileSelect}
                    className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-4 py-2 rounded font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] hover:bg-[color:var(--color-brand-hover)] transition-colors"
                  >
                    Select file
                  </button>
                </div>
                
                <button className="text-[color:var(--color-brand)] text-[length:var(--text-xs)] font-[family:var(--font-family-regular)] underline hover:no-underline mt-2">
                  Learn how to assign to users using the CSV import
                </button>
              </div>

              {/* Write a Message */}
              <div>
                <label className="block font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px] mb-3">
                  Write a message
                </label>
                
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-[color:var(--color-border-strong)] rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)] resize-none"
                />
              </div>

              {/* Due Date */}
              <div>
                <label className="block font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px] mb-1">
                  Do you want to set a due date?
                </label>
                <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] mb-3">
                  Let people know if you expect them to complete this {contentType.toLowerCase()} within a particular timeframe.
                </p>
                
                <div className="relative">
                  <button
                    onClick={() => setOpenDueDateDropdown(!openDueDateDropdown)}
                    className="w-full flex items-center justify-between px-3 py-2 border border-[color:var(--color-border-strong)] rounded-lg bg-[color:var(--color-card)] hover:bg-[color:var(--color-surface)] transition-colors font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]"
                  >
                    {dueDate}
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  
                  {openDueDateDropdown && (
                    <div className="absolute top-full left-0 mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-20 w-full">
                      <button 
                        onClick={() => { setDueDate("Don't set a due date"); setOpenDueDateDropdown(false); }}
                        className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors"
                      >
                        Don't set a due date
                      </button>
                      <button 
                        onClick={() => { setDueDate('Choose from calendar'); setOpenDueDateDropdown(false); }}
                        className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                      >
                        <Calendar className="w-4 h-4" />
                        Choose from calendar
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Warning for license issues */}
              {assignmentAnalysis.usersWithoutAccess.length > 0 && (
                <div className="flex items-start gap-3 p-4 bg-[color:var(--color-warning-light)] border border-[color:var(--color-warning-border)] rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-[color:var(--color-warning-text)] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-warning-text-light)] mb-1">
                      {assignmentAnalysis.usersWithoutAccess.length} user{assignmentAnalysis.usersWithoutAccess.length !== 1 ? 's' : ''} lack required licenses
                    </div>
                    <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-warning-foreground)]">
                      Some users don't have the required licenses ({selectedContent.accessTypes.join(', ')}) to access this {contentType.toLowerCase()}. You can resolve this in the next step.
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer for Step 2 */}
            <div className="flex items-center justify-between gap-3 p-6 border-t border-[color:var(--color-border-strong)]">
              <button
                onClick={handleBackToStep1}
                className="flex items-center gap-2 px-4 py-2 text-[color:var(--color-brand)] hover:bg-[color:var(--color-surface)] transition-colors font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] rounded"
              >
                <ChevronLeft className="w-4 h-4" />
                Back
              </button>
              
              <div className="flex items-center gap-3">
                <button
                  onClick={handleCancel}
                  className="px-4 py-2 text-[color:var(--color-brand)] hover:bg-[color:var(--color-surface)] transition-colors font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] rounded"
                >
                  Cancel
                </button>
                
                {assignmentAnalysis.usersWithoutAccess.length > 0 ? (
                  <div className="flex gap-2">
                    <button
                      onClick={handleSkipLicenseResolution}
                      className="px-4 py-2 border border-[color:var(--color-brand)] text-[color:var(--color-brand)] rounded font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] hover:bg-[color:var(--color-surface)] transition-colors"
                    >
                      Skip & Assign
                    </button>
                    <button
                      onClick={handleProceedToLicenseResolution}
                      className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-4 py-2 rounded font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] hover:bg-[color:var(--color-brand-hover)] transition-colors"
                    >
                      Resolve Issues
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={handleAssign}
                    disabled={assignmentAnalysis.totalUsers === 0}
                    className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-4 py-2 rounded font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] hover:bg-[color:var(--color-brand-hover)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Assign to {assignmentAnalysis.totalUsers} user{assignmentAnalysis.totalUsers !== 1 ? 's' : ''}
                  </button>
                )}
              </div>
            </div>
          </>
        )}

        {/* Step 3: License Resolution */}
        {currentStep === 3 && (
          <>
            <div className="p-6 space-y-6 max-h-[calc(90vh-200px)] overflow-y-auto">
              <div className="flex items-start gap-3 p-4 bg-[color:var(--color-warning-light)] border border-[color:var(--color-warning-border)] rounded-lg">
                <AlertTriangle className="w-5 h-5 text-[color:var(--color-warning-text)] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-warning-text-light)] mb-1">
                    License Issues Need Resolution
                  </div>
                  <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-warning-foreground)]">
                    The following users don't have the required licenses to access "{selectedContent?.name}". 
                    You must either change their license or remove them from the assignment.
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]">
                  Users Without Access ({usersWithoutAccess.length})
                </h3>
                
                {usersWithoutAccess.map((item) => (
                  <div key={item.user.id} className="border border-[color:var(--color-border-strong)] rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[color:var(--color-brand)] flex items-center justify-center">
                          <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-primary-foreground)]">
                            {item.user.avatar}
                          </span>
                        </div>
                        <div>
                          <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]">
                            {item.user.name}
                          </div>
                          <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
                            {item.user.email}
                          </div>
                          <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-destructive)]">
                            {item.reason}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <input
                          type="radio"
                          id={`remove-${item.user.id}`}
                          name={`action-${item.user.id}`}
                          checked={usersToRemove.includes(item.user.id)}
                          onChange={() => handleToggleUserForRemoval(item.user.id)}
                          className="w-4 h-4 text-[color:var(--color-destructive)] focus:ring-[color:var(--color-destructive)]"
                        />
                        <label 
                          htmlFor={`remove-${item.user.id}`}
                          className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]"
                        >
                          Remove from assignment
                        </label>
                      </div>

                      <div className="flex items-center gap-2">
                        <input
                          type="radio"
                          id={`change-${item.user.id}`}
                          name={`action-${item.user.id}`}
                          checked={!usersToRemove.includes(item.user.id)}
                          onChange={() => {
                            setUsersToRemove(prev => prev.filter(id => id !== item.user.id));
                          }}
                          className="w-4 h-4 text-[color:var(--color-brand)] focus:ring-[color:var(--color-brand)]"
                        />
                        <label 
                          htmlFor={`change-${item.user.id}`}
                          className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]"
                        >
                          Change license to:
                        </label>
                        
                        <select
                          value={usersToChangeLicense.find(u => u.userId === item.user.id)?.newLicense || selectedContent?.accessTypes[0] || 'Enterprise'}
                          onChange={(e) => handleChangeLicenseForUser(item.user.id, e.target.value)}
                          disabled={usersToRemove.includes(item.user.id)}
                          className="px-3 py-1 border border-[color:var(--color-border-strong)] rounded font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)] disabled:opacity-50"
                        >
                          {selectedContent?.accessTypes.map((license) => (
                            <option key={license} value={license}>
                              {license}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer for Step 3 */}
            <div className="flex items-center justify-between gap-3 p-6 border-t border-[color:var(--color-border-strong)]">
              <button
                onClick={() => setCurrentStep(2)}
                className="flex items-center gap-2 px-4 py-2 text-[color:var(--color-brand)] hover:bg-[color:var(--color-surface)] transition-colors font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] rounded"
              >
                <ChevronLeft className="w-4 h-4" />
                Back
              </button>
              
              <div className="flex items-center gap-3">
                <button
                  onClick={handleCancel}
                  className="px-4 py-2 text-[color:var(--color-brand)] hover:bg-[color:var(--color-surface)] transition-colors font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] rounded"
                >
                  Cancel
                </button>
                <button
                  onClick={handleResolveLicenseIssues}
                  className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-4 py-2 rounded font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] hover:bg-[color:var(--color-brand-hover)] transition-colors"
                >
                  Complete Assignment
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}