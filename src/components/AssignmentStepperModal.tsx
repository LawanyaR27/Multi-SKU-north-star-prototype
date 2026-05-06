import { useState, useMemo } from "react";
import { X, Search, FileCheck, Star, Calendar, ChevronDown, Users as UsersIcon, AlertTriangle, FileText, Trash2, ChevronLeft, ChevronRight } from "lucide-react";
import { ImageWithFallback } from './figma/ImageWithFallback';
import { mockTeams } from "../data/mockTeams";
import { toast } from "sonner@2.0.3";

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

interface Assessment {
  id: string;
  name: string;
  description: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  rating: number;
  ratingCount: number;
  accessTypes: string[];
  thumbnail: string;
}

interface AssignmentStepperModalProps {
  isOpen: boolean;
  onClose: () => void;
  users: User[];
  onAddAssignments?: (assignments: UserAssignment[]) => void;
}

interface UserAssignment {
  userId: string;
  assignmentId: string;
  assignmentType: 'Course' | 'Path' | 'Lab' | 'Assessment' | 'Badge';
  assignedDate: string;
  assignedBy: string;
}

// Mock assessment data
const mockAssessments: Assessment[] = [
  {
    id: 'assess-1',
    name: 'Python Programming Fundamentals Assessment',
    description: 'Test your knowledge of Python basics including variables, data types, control structures, and functions.',
    duration: '45 minutes',
    difficulty: 'Beginner',
    category: 'Programming',
    rating: 4.7,
    ratingCount: 892,
    accessTypes: ['Enterprise'],
    thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=225&fit=crop'
  },
  {
    id: 'assess-2',
    name: 'JavaScript ES6+ Features Assessment',
    description: 'Evaluate your understanding of modern JavaScript features including arrow functions, promises, and async/await.',
    duration: '30 minutes',
    difficulty: 'Intermediate',
    category: 'Programming',
    rating: 4.5,
    ratingCount: 654,
    accessTypes: ['Enterprise', 'AI Readiness'],
    thumbnail: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=225&fit=crop'
  },
  {
    id: 'assess-3',
    name: 'Data Science Analytics Assessment',
    description: 'Comprehensive test covering statistical analysis, data visualization, and machine learning concepts.',
    duration: '60 minutes',
    difficulty: 'Advanced',
    category: 'Data Science',
    rating: 4.8,
    ratingCount: 445,
    accessTypes: ['Enterprise'],
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=225&fit=crop'
  },
  {
    id: 'assess-4',
    name: 'AI and Machine Learning Basics Assessment',
    description: 'Test your knowledge of artificial intelligence concepts, algorithms, and practical applications.',
    duration: '40 minutes',
    difficulty: 'Intermediate',
    category: 'AI/ML',
    rating: 4.6,
    ratingCount: 723,
    accessTypes: ['AI Readiness', 'AI Growth'],
    thumbnail: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=225&fit=crop'
  },
  {
    id: 'assess-5',
    name: 'Cloud Computing AWS Assessment',
    description: 'Evaluate your understanding of AWS services, cloud architecture, and deployment strategies.',
    duration: '50 minutes',
    difficulty: 'Advanced',
    category: 'Cloud Computing',
    rating: 4.4,
    ratingCount: 567,
    accessTypes: ['Enterprise'],
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=225&fit=crop'
  },
  {
    id: 'assess-6',
    name: 'React Development Assessment',
    description: 'Test your React skills including components, hooks, state management, and performance optimization.',
    duration: '35 minutes',
    difficulty: 'Intermediate',
    category: 'Frontend Development',
    rating: 4.7,
    ratingCount: 834,
    accessTypes: ['Enterprise', 'AI Readiness', 'AI Growth'],
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=225&fit=crop'
  },
  {
    id: 'assess-7',
    name: 'Database Design and SQL Assessment',
    description: 'Comprehensive evaluation of database design principles, SQL queries, and optimization techniques.',
    duration: '45 minutes',
    difficulty: 'Advanced',
    category: 'Database',
    rating: 4.3,
    ratingCount: 456,
    accessTypes: ['Enterprise'],
    thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400&h=225&fit=crop'
  },
  {
    id: 'assess-8',
    name: 'Cybersecurity Fundamentals Assessment',
    description: 'Test your knowledge of security principles, threat analysis, and protection strategies.',
    duration: '40 minutes',
    difficulty: 'Beginner',
    category: 'Cybersecurity',
    rating: 4.5,
    ratingCount: 678,
    accessTypes: ['Enterprise'],
    thumbnail: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=225&fit=crop'
  },
  {
    id: 'assess-9',
    name: 'Project Management Methodologies Assessment',
    description: 'Evaluate your understanding of Agile, Scrum, and traditional project management approaches.',
    duration: '30 minutes',
    difficulty: 'Beginner',
    category: 'Project Management',
    rating: 4.2,
    ratingCount: 392,
    accessTypes: ['Enterprise'],
    thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=225&fit=crop'
  },
  {
    id: 'assess-10',
    name: 'Digital Marketing Strategy Assessment',
    description: 'Test your knowledge of SEO, social media marketing, content strategy, and analytics.',
    duration: '35 minutes',
    difficulty: 'Intermediate',
    category: 'Marketing',
    rating: 4.6,
    ratingCount: 521,
    accessTypes: ['Enterprise', 'AI Readiness'],
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=225&fit=crop'
  }
];

// Custom Success Toast Component
function CustomSuccessToast({ userCount, assessmentName }: { userCount: number; assessmentName: string }) {
  return (
    <div className="bg-[color:var(--color-card)] relative rounded-2xl w-full" data-name="toast-success">
      <div className="relative w-full">
        <div className="box-border content-stretch flex gap-4 items-start justify-start overflow-clip p-[16px] relative w-full">
          {/* Success Icon */}
          <div className="relative shrink-0 size-8" data-name="icon">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
              <g id="icon">
                <path d="M14.1077 18.8617L11.0103 15.764C10.8257 15.5796 10.5936 15.4851 10.314 15.4807C10.0347 15.4764 9.79833 15.5709 9.605 15.764C9.41189 15.9573 9.31533 16.1916 9.31533 16.4667C9.31533 16.7418 9.41189 16.976 9.605 17.1693L13.264 20.8283C13.5051 21.0692 13.7863 21.1897 14.1077 21.1897C14.429 21.1897 14.7102 21.0692 14.9513 20.8283L22.3693 13.4103C22.5538 13.2257 22.6482 12.9936 22.6527 12.714C22.6569 12.4347 22.5624 12.1983 22.3693 12.005C22.176 11.8119 21.9418 11.7153 21.6667 11.7153C21.3916 11.7153 21.1573 11.8119 20.964 12.005L14.1077 18.8617ZM16.0023 28.6667C14.2503 28.6667 12.6036 28.3342 11.062 27.6693C9.52044 27.0044 8.17955 26.1021 7.03933 24.9623C5.89911 23.8226 4.99633 22.4822 4.331 20.9413C3.66589 19.4004 3.33333 17.7541 3.33333 16.0023C3.33333 14.2503 3.66578 12.6036 4.33067 11.062C4.99556 9.52044 5.89789 8.17955 7.03767 7.03933C8.17744 5.89911 9.51778 4.99633 11.0587 4.331C12.5996 3.66589 14.2459 3.33333 15.9977 3.33333C17.7497 3.33333 19.3964 3.66578 20.938 4.33067C22.4796 4.99555 23.8204 5.89789 24.9607 7.03767C26.1009 8.17744 27.0037 9.51778 27.669 11.0587C28.3341 12.5996 28.6667 14.2459 28.6667 15.9977C28.6667 17.7497 28.3342 19.3964 27.6693 20.938C27.0044 22.4796 26.1021 23.8204 24.9623 24.9607C23.8226 26.1009 22.4822 27.0037 20.9413 27.669C19.4004 28.3341 17.7541 28.6667 16.0023 28.6667ZM16 26.6667C18.9778 26.6667 21.5 25.6333 23.5667 23.5667C25.6333 21.5 26.6667 18.9778 26.6667 16C26.6667 13.0222 25.6333 10.5 23.5667 8.43333C21.5 6.36667 18.9778 5.33333 16 5.33333C13.0222 5.33333 10.5 6.36667 8.43333 8.43333C6.36667 10.5 5.33333 13.0222 5.33333 16C5.33333 18.9778 6.36667 21.5 8.43333 23.5667C10.5 25.6333 13.0222 26.6667 16 26.6667Z" fill="var(--success-dark)" />
              </g>
            </svg>
          </div>
          
          {/* Content */}
          <div className="basis-0 content-stretch flex flex-col gap-2 grow items-start justify-end min-h-px min-w-px relative shrink-0" data-name="container">
            <div className="relative shrink-0 w-full" data-name="label+pagging">
              <div className="flex flex-row items-center relative size-full">
                <div className="box-border content-stretch flex gap-1 items-center justify-start pl-0 pr-8 py-0 relative w-full">
                  <div className="basis-0 font-[family:var(--font-family-bold)] grow leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[color:var(--color-foreground)] text-[length:var(--text-base)]">
                    <p className="leading-[1.2]">Assessment assigned successfully!</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="font-[family:var(--font-family-regular)] leading-[0] not-italic relative shrink-0 text-[color:var(--color-foreground)] text-[length:var(--text-sm)] w-full">
              <p className="leading-[1.4]">{userCount} user{userCount !== 1 ? 's have' : ' has'} been assigned to {assessmentName}</p>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[color:var(--color-success-dark)] border-solid inset-0 pointer-events-none rounded-2xl" style={{ boxShadow: 'var(--shadow-md)' }} />
    </div>
  );
}

export function AssignmentStepperModal({ isOpen, onClose, users, onAddAssignments }: AssignmentStepperModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedAssessment, setSelectedAssessment] = useState<Assessment | null>(null);
  
  // Step 1 state (Assessment Browser)
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedAccessType, setSelectedAccessType] = useState<string>('All');

  // Step 2 state (Assignment)
  const [assignmentSearchTerm, setAssignmentSearchTerm] = useState('');
  const [selectedUsers, setSelectedUsers] = useState<User[]>([]);
  const [selectedGroups, setSelectedGroups] = useState<Group[]>([]);
  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [message, setMessage] = useState('Hello,\n\nThis assessment will help evaluate your skills and knowledge.');
  const [dueDate, setDueDate] = useState<string>('Don\'t set a due date');
  const [openDueDateDropdown, setOpenDueDateDropdown] = useState(false);
  const [autoAssign, setAutoAssign] = useState(false);

  // Get unique categories and access types
  const categories = useMemo(() => {
    const cats = Array.from(new Set(mockAssessments.map(a => a.category)));
    return ['All', ...cats];
  }, []);

  const accessTypes = useMemo(() => {
    const types = Array.from(new Set(mockAssessments.flatMap(a => a.accessTypes)));
    return ['All', ...types];
  }, []);

  // Filter assessments based on search and filters (Step 1)
  const filteredAssessments = useMemo(() => {
    return mockAssessments.filter(assessment => {
      const matchesSearch = assessment.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           assessment.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           assessment.category.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory === 'All' || assessment.category === selectedCategory;
      const matchesAccessType = selectedAccessType === 'All' || assessment.accessTypes.includes(selectedAccessType);
      
      return matchesSearch && matchesCategory && matchesAccessType;
    });
  }, [searchTerm, selectedCategory, selectedAccessType]);

  // Convert mock teams to groups with access calculations (Step 2)
  const availableGroups = useMemo(() => {
    if (!selectedAssessment) return [];
    
    return mockTeams.map(team => {
      const membersWithAccess = team.memberIds.filter(memberId => {
        const user = users.find(u => u.id === memberId);
        return user && user.licenseType && selectedAssessment.accessTypes.includes(user.licenseType);
      }).length;

      return {
        id: team.id,
        name: team.name,
        memberCount: team.memberIds.length,
        membersWithAccess,
        memberIds: team.memberIds
      };
    });
  }, [users, selectedAssessment]);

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

  // Calculate total users to be assigned (Step 2)
  const totalUsersToAssign = useMemo(() => {
    const individualUsers = selectedUsers.length;
    const groupUsers = selectedGroups.reduce((total, group) => total + group.memberCount, 0);
    const csvUsers = csvFile ? 1 : 0;
    
    return individualUsers + groupUsers + csvUsers;
  }, [selectedUsers, selectedGroups, csvFile]);

  // Helper functions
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
  const handleSelectAssessment = (assessment: Assessment) => {
    setSelectedAssessment(assessment);
    setCurrentStep(2);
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

  const handleAssign = () => {
    if (!selectedAssessment) return;

    // Collect all user IDs to be assigned
    const allUserIds: string[] = [];
    
    // Add individually selected users
    selectedUsers.forEach(user => {
      allUserIds.push(user.id);
    });
    
    // Add users from selected groups
    selectedGroups.forEach(group => {
      allUserIds.push(...group.memberIds);
    });
    
    // Create assignment records
    const newAssignments: UserAssignment[] = allUserIds.map(userId => ({
      userId,
      assignmentId: selectedAssessment.id,
      assignmentType: 'Assessment' as const,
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

    console.log('Assigning assessment:', {
      assessmentId: selectedAssessment.id,
      assessmentName: selectedAssessment.name,
      selectedUsers,
      selectedGroups,
      csvFile,
      message,
      dueDate,
      autoAssign,
      newAssignments
    });
    
    // Show success toast
    toast.custom((t) => (
      <CustomSuccessToast 
        userCount={totalUsersToAssign} 
        assessmentName={selectedAssessment.name}
      />
    ), {
      duration: 4000,
    });
    
    handleCancel();
  };

  const handleCancel = () => {
    // Reset all state
    setCurrentStep(1);
    setSelectedAssessment(null);
    setSearchTerm('');
    setSelectedCategory('All');
    setSelectedAccessType('All');
    setAssignmentSearchTerm('');
    setSelectedUsers([]);
    setSelectedGroups([]);
    setCsvFile(null);
    setMessage('Hello,\n\nThis assessment will help evaluate your skills and knowledge.');
    setDueDate('Don\'t set a due date');
    setAutoAssign(false);
    onClose();
  };

  // Check if any selected groups have partial access
  const hasPartialAccessGroups = selectedGroups.some(group => 
    group.membersWithAccess < group.memberCount
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-[color:var(--color-foreground)]/75 flex items-center justify-center z-50">
      <div className="bg-[color:var(--color-card)] rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto m-4">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[color:var(--color-border-strong)]">
          <div className="flex items-center gap-4">
            <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)]">
              {currentStep === 1 ? 'Browse assessments' : 'Assign assessment'}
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
            </div>
          </div>
          
          <button
            onClick={onClose}
            className="p-1 hover:bg-[color:var(--color-surface)] rounded transition-colors"
          >
            <X className="w-5 h-5 text-[color:var(--color-muted-foreground)]" />
          </button>
        </div>

        {/* Step 1: Assessment Browser */}
        {currentStep === 1 && (
          <>
            {/* Search and Filters */}
            <div className="p-6 border-b border-[color:var(--color-border-strong)]">
              <div className="space-y-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[color:var(--color-placeholder)]" />
                  <input
                    type="text"
                    placeholder="Search assessments by name, category, or description"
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
              </div>
            </div>

            {/* Assessment List */}
            <div className="p-6">
              <div className="space-y-4">
                {filteredAssessments.length > 0 ? (
                  <>
                    <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] mb-4">
                      Showing {filteredAssessments.length} assessment{filteredAssessments.length !== 1 ? 's' : ''}
                    </div>
                    
                    {filteredAssessments.map((assessment) => (
                      <div key={assessment.id} className="border border-[color:var(--color-border-strong)] rounded-lg p-4 hover:bg-[color:var(--color-surface)] transition-colors">
                        <div className="flex gap-4">
                          {/* Thumbnail */}
                          <div className="w-32 h-20 rounded-lg overflow-hidden flex-shrink-0">
                            <ImageWithFallback
                              src={assessment.thumbnail}
                              alt={assessment.name}
                              className="w-full h-full object-cover"
                            />
                          </div>

                          {/* Content */}
                          <div className="flex-1 space-y-2">
                            <div className="flex items-start justify-between">
                              <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]">
                                {assessment.name}
                              </h3>
                              <button
                                onClick={() => handleSelectAssessment(assessment)}
                                className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-4 py-2 rounded font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] hover:bg-[color:var(--color-brand-hover)] transition-colors flex items-center gap-2"
                              >
                                <FileCheck className="w-4 h-4" />
                                Select
                              </button>
                            </div>

                            <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] line-clamp-2">
                              {assessment.description}
                            </p>

                            <div className="flex items-center gap-4">
                              <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 text-[color:var(--color-warning)] fill-current" />
                                <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                                  {assessment.rating}
                                </span>
                                <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)]">
                                  ({assessment.ratingCount.toLocaleString()})
                                </span>
                              </div>

                              <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
                                {assessment.duration}
                              </span>
                            </div>

                            <div className="flex flex-wrap gap-1">
                              {assessment.accessTypes.map((accessType) => (
                                <span 
                                  key={accessType}
                                  className={`px-2 py-1 rounded-full text-[length:var(--text-xs)] font-[family:var(--font-family-bold)] border ${getLicenseBadgeColor()}`}
                                >
                                  {accessType}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </>
                ) : (
                  <div className="text-center py-12">
                    <FileCheck className="w-12 h-12 text-[color:var(--color-placeholder)] mx-auto mb-4" />
                    <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)] mb-2">
                      No assessments found
                    </h3>
                    <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)]">
                      Try adjusting your search or filters to find assessments.
                    </p>
                  </div>
                )}
              </div>
            </div>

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
        {currentStep === 2 && selectedAssessment && (
          <>
            {/* Content */}
            <div className="p-6 space-y-6 max-h-[calc(90vh-200px)] overflow-y-auto">
              {/* Selected Assessment Preview */}
              <div className="border border-[color:var(--color-border-strong)] rounded-lg p-4 bg-[color:var(--color-surface)]">
                <div className="flex items-start gap-3">
                  <div className="w-16 h-10 rounded overflow-hidden flex-shrink-0">
                    <ImageWithFallback 
                      src={selectedAssessment.thumbnail} 
                      alt="Assessment preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-brand)] mb-1 flex items-center gap-2">
                      <FileCheck className="w-4 h-4" />
                      {selectedAssessment.name}
                    </div>
                    <div className="flex items-center gap-4 text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)]">
                      <span>{selectedAssessment.duration}</span>
                      <span className={`px-2 py-1 rounded-full border ${getDifficultyColor(selectedAssessment.difficulty)}`}>
                        {selectedAssessment.difficulty}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={handleBackToStep1}
                    className="text-[color:var(--color-brand)] text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] underline hover:no-underline"
                  >
                    Change assessment
                  </button>
                </div>
              </div>

              {/* Search Users or Groups */}
              <div>
                <label className="block font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] mb-3">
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
                        {filteredUsers.slice(0, 5).map((user) => (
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
                              <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                                {user.name}
                              </div>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)]">{user.email}</span>
                                {user.licenseType && (
                                  <span className={`px-2 py-0.5 rounded text-[length:var(--text-2xs)] font-[family:var(--font-family-bold)] border ${getLicenseBadgeColor()}`}>
                                    {user.licenseType}
                                  </span>
                                )}
                              </div>
                            </div>
                          </button>
                        ))}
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
                        Automatically assign assessment when users are added to this group.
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
                <label className="block font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] mb-3">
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
                <label className="block font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] mb-3">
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
                <label className="block font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] mb-1">
                  Do you want to set a due date?
                </label>
                <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] mb-3">
                  Let people know if you expect them to complete this assessment within a particular timeframe.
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
                        onClick={() => { setDueDate('Don\'t set a due date'); setOpenDueDateDropdown(false); }}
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

              {/* Warning for partial access groups */}
              {hasPartialAccessGroups && (
                <div className="flex items-start gap-3 p-4 bg-[color:var(--color-warning-light)] border border-[color:var(--color-warning-border)] rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-[color:var(--color-warning-text)] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-warning-text-light)] mb-1">
                      Some users lack required licenses
                    </div>
                    <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-warning-foreground)]">
                      Some members in the selected groups don't have the required licenses ({selectedAssessment.accessTypes.join(', ')}) to access this assessment. They will receive the assignment but won't be able to access the content until their licenses are updated.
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
                <button
                  onClick={handleAssign}
                  disabled={totalUsersToAssign === 0}
                  className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-4 py-2 rounded font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] hover:bg-[color:var(--color-brand-hover)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Assign to {totalUsersToAssign} user{totalUsersToAssign !== 1 ? 's' : ''}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}