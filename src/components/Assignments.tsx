import { useState } from "react";
import { Search, ChevronDown, Users, Send, Share2, MessageSquare, Folder, Route, Activity, Bell, FileCheck, Star } from "lucide-react";
import svgPaths from "../imports/svg-p11e6hazgh";
import { AccessIssuesModal } from "./AccessIssuesModal";
import { AssignCourseModal } from "./AssignCourseModal";
import { AssignmentStepperModal } from "./AssignmentStepperModal";
import { AddToLearningPathModal } from "./AddToLearningPathModal";


// More icon component from the Figma import
function MoreIcon() {
  return (
    <div className="relative shrink-0 size-5">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g>
          <path d={svgPaths.paee1080} fill="var(--placeholder)" />
        </g>
      </svg>
    </div>
  );
}

interface Assignment {
  id: string;
  name: string;
  type: 'Course' | 'Path' | 'Lab' | 'Assessment' | 'Badge';
  usersWithAccess: number;
  totalUsersAssigned: number;
  assignedDate: string;
  assignedBy: string;
  accessTypes: string[];
}

interface User {
  id: string;
  name: string;
  email: string;
  licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null;
  avatar: string;
}

interface UserAssignment {
  userId: string;
  assignmentId: string;
  assignmentType: 'Course' | 'Path' | 'Lab' | 'Assessment' | 'Badge';
  assignedDate: string;
  assignedBy: string;
}

interface AssignmentsProps {
  users?: User[];
  userAssignments?: UserAssignment[];
  onUpdateUserLicense?: (userId: string, licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null) => void;
  onBulkUpdateUserLicenses?: (userIds: string[], licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null) => void;
  onRemoveUsersFromAssignment?: (assignmentId: string, userIds: string[]) => void;
  onAssignLicensesToUsers?: (userIds: string[], licenseType: string, assignmentName?: string) => void;
  onNavigateToCourseDetail?: (courseId: string, courseName: string) => void;
  onAddAssignments?: (assignments: UserAssignment[]) => void;
  onUserClick?: (userId: string) => void;
  onOpenAssignmentModal?: (contentType: 'Course' | 'Path' | 'Lab' | 'Assessment' | 'Badge') => void;
}

export function Assignments({ 
  users = [], 
  userAssignments = [],
  onUpdateUserLicense,
  onBulkUpdateUserLicenses,
  onRemoveUsersFromAssignment,
  onAssignLicensesToUsers,
  onNavigateToCourseDetail,
  onAddAssignments,
  onUserClick,
  onOpenAssignmentModal
}: AssignmentsProps) {
  const [activeTab, setActiveTab] = useState<'Courses' | 'Learning paths' | 'Labs' | 'Assessments' | 'Badges'>('Courses');
  const [searchTerm, setSearchTerm] = useState('');
  const [assignedByFilter, setAssignedByFilter] = useState<'Assigned by me' | 'Assigned by all' | 'Sarah Johnson' | 'Michael Chen'>('Assigned by me');
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openFilterDropdown, setOpenFilterDropdown] = useState(false);
  
  // Course assignment modal state
  const [assignCourseModal, setAssignCourseModal] = useState<{
    isOpen: boolean;
    courseId: string;
    courseName: string;
    accessTypes: string[];
  }>({
    isOpen: false,
    courseId: '',
    courseName: '',
    accessTypes: []
  });

  // Assessment assignment modal state
  const [assignmentStepperModal, setAssignmentStepperModal] = useState(false);
  
  // Add to learning path modal state
  const [addToPathModal, setAddToPathModal] = useState<{
    isOpen: boolean;
    courseName: string;
    licenseType: string;
  }>({
    isOpen: false,
    courseName: '',
    licenseType: ''
  });
  
  const [accessIssuesModal, setAccessIssuesModal] = useState<{
    isOpen: boolean;
    assignmentId: string;
    assignmentName: string;
    requiredAccessTypes: string[];
    usersWithoutAccess: User[];
  }>({
    isOpen: false,
    assignmentId: '',
    assignmentName: '',
    requiredAccessTypes: [],
    usersWithoutAccess: []
  });

  // Generate mock data for different content types with access restrictions
  const mockCourses: Assignment[] = [
    { 
      id: '1', 
      name: 'Introduction to Python Programming', 
      type: 'Course', 
      usersWithAccess: 45, 
      totalUsersAssigned: 70, 
      assignedDate: 'Dec 15, 2024', 
      assignedBy: 'Me',
      accessTypes: ['Enterprise']
    },
    { 
      id: '2', 
      name: 'Advanced JavaScript Concepts', 
      type: 'Course', 
      usersWithAccess: 32, 
      totalUsersAssigned: 32, 
      assignedDate: 'Dec 12, 2024', 
      assignedBy: 'Me',
      accessTypes: ['Enterprise', 'AI Readiness']
    },
    { 
      id: '3', 
      name: 'Data Science Fundamentals', 
      type: 'Course', 
      usersWithAccess: 67, 
      totalUsersAssigned: 85, 
      assignedDate: 'Dec 10, 2024', 
      assignedBy: 'Me',
      accessTypes: ['Enterprise']
    },
    { 
      id: '4', 
      name: 'Machine Learning Basics', 
      type: 'Course', 
      usersWithAccess: 23, 
      totalUsersAssigned: 23, 
      assignedDate: 'Dec 8, 2024', 
      assignedBy: 'Me',
      accessTypes: ['AI Readiness', 'AI Growth']
    },
    { 
      id: '5', 
      name: 'Cloud Computing with AWS', 
      type: 'Course', 
      usersWithAccess: 56, 
      totalUsersAssigned: 78, 
      assignedDate: 'Dec 5, 2024', 
      assignedBy: 'Me',
      accessTypes: ['Enterprise']
    },
    { 
      id: '6', 
      name: 'React Development Mastery', 
      type: 'Course', 
      usersWithAccess: 89, 
      totalUsersAssigned: 89, 
      assignedDate: 'Dec 14, 2024', 
      assignedBy: 'Sarah Johnson',
      accessTypes: ['Enterprise', 'AI Readiness', 'AI Growth']
    },
    { 
      id: '7', 
      name: 'Database Design Principles', 
      type: 'Course', 
      usersWithAccess: 34, 
      totalUsersAssigned: 48, 
      assignedDate: 'Dec 11, 2024', 
      assignedBy: 'Michael Chen',
      accessTypes: ['Enterprise']
    },
    { 
      id: '8', 
      name: 'Cybersecurity Fundamentals', 
      type: 'Course', 
      usersWithAccess: 78, 
      totalUsersAssigned: 92, 
      assignedDate: 'Dec 9, 2024', 
      assignedBy: 'Sarah Johnson',
      accessTypes: ['Enterprise']
    },
    { 
      id: '9', 
      name: 'Project Management Essentials', 
      type: 'Course', 
      usersWithAccess: 41, 
      totalUsersAssigned: 55, 
      assignedDate: 'Dec 7, 2024', 
      assignedBy: 'Michael Chen',
      accessTypes: ['Enterprise']
    },
    { 
      id: '10', 
      name: 'Digital Marketing Strategy', 
      type: 'Course', 
      usersWithAccess: 52, 
      totalUsersAssigned: 52, 
      assignedDate: 'Dec 3, 2024', 
      assignedBy: 'Sarah Johnson',
      accessTypes: ['Enterprise', 'AI Readiness']
    },
  ];

  const mockPaths: Assignment[] = [
    { 
      id: 'p1', 
      name: 'Full Stack Developer Path', 
      type: 'Path', 
      usersWithAccess: 65, 
      totalUsersAssigned: 82, 
      assignedDate: 'Dec 14, 2024', 
      assignedBy: 'Me',
      accessTypes: ['Enterprise']
    },
    { 
      id: 'p2', 
      name: 'Data Scientist Career Path', 
      type: 'Path', 
      usersWithAccess: 43, 
      totalUsersAssigned: 58, 
      assignedDate: 'Dec 10, 2024', 
      assignedBy: 'Me',
      accessTypes: ['Enterprise']
    },
    { 
      id: 'p3', 
      name: 'DevOps Engineer Track', 
      type: 'Path', 
      usersWithAccess: 38, 
      totalUsersAssigned: 38, 
      assignedDate: 'Dec 8, 2024', 
      assignedBy: 'Sarah Johnson',
      accessTypes: ['Enterprise', 'AI Readiness']
    },
    { 
      id: 'p4', 
      name: 'UI/UX Designer Journey', 
      type: 'Path', 
      usersWithAccess: 29, 
      totalUsersAssigned: 41, 
      assignedDate: 'Dec 6, 2024', 
      assignedBy: 'Michael Chen',
      accessTypes: ['Enterprise']
    },
    { 
      id: 'p5', 
      name: 'AI/ML Specialist Path', 
      type: 'Path', 
      usersWithAccess: 71, 
      totalUsersAssigned: 71, 
      assignedDate: 'Dec 4, 2024', 
      assignedBy: 'Me',
      accessTypes: ['AI Readiness', 'AI Growth']
    },
  ];

  const mockLabs: Assignment[] = [
    { 
      id: 'l1', 
      name: 'AWS Cloud Labs', 
      type: 'Lab', 
      usersWithAccess: 25, 
      totalUsersAssigned: 34, 
      assignedDate: 'Dec 13, 2024', 
      assignedBy: 'Me',
      accessTypes: ['Enterprise']
    },
    { 
      id: 'l2', 
      name: 'Docker Container Lab', 
      type: 'Lab', 
      usersWithAccess: 18, 
      totalUsersAssigned: 18, 
      assignedDate: 'Dec 11, 2024', 
      assignedBy: 'Sarah Johnson',
      accessTypes: ['Enterprise']
    },
    { 
      id: 'l3', 
      name: 'Kubernetes Deployment Lab', 
      type: 'Lab', 
      usersWithAccess: 22, 
      totalUsersAssigned: 28, 
      assignedDate: 'Dec 9, 2024', 
      assignedBy: 'Me',
      accessTypes: ['Enterprise']
    },
    { 
      id: 'l4', 
      name: 'SQL Database Lab', 
      type: 'Lab', 
      usersWithAccess: 31, 
      totalUsersAssigned: 31, 
      assignedDate: 'Dec 7, 2024', 
      assignedBy: 'Michael Chen',
      accessTypes: ['Enterprise', 'AI Readiness']
    },
  ];

  const mockBadges: Assignment[] = [
    { 
      id: 'b1', 
      name: 'Python Fundamentals Badge', 
      type: 'Badge', 
      usersWithAccess: 156, 
      totalUsersAssigned: 178, 
      assignedDate: 'Dec 12, 2024', 
      assignedBy: 'Me',
      accessTypes: ['Enterprise']
    },
    { 
      id: 'b2', 
      name: 'JavaScript Expert Badge', 
      type: 'Badge', 
      usersWithAccess: 89, 
      totalUsersAssigned: 89, 
      assignedDate: 'Dec 10, 2024', 
      assignedBy: 'Sarah Johnson',
      accessTypes: ['Enterprise', 'AI Readiness']
    },
    { 
      id: 'b3', 
      name: 'Cloud Architecture Badge', 
      type: 'Badge', 
      usersWithAccess: 67, 
      totalUsersAssigned: 95, 
      assignedDate: 'Dec 8, 2024', 
      assignedBy: 'Me',
      accessTypes: ['Enterprise']
    },
    { 
      id: 'b4', 
      name: 'Data Analysis Badge', 
      type: 'Badge', 
      usersWithAccess: 123, 
      totalUsersAssigned: 156, 
      assignedDate: 'Dec 6, 2024', 
      assignedBy: 'Michael Chen',
      accessTypes: ['Enterprise']
    },
  ];

  const mockAssessments: Assignment[] = [
    { 
      id: 'assess-1', 
      name: 'Python Programming Fundamentals Assessment', 
      type: 'Assessment', 
      usersWithAccess: 0, 
      totalUsersAssigned: 0, 
      assignedDate: 'Dec 15, 2024', 
      assignedBy: 'Me',
      accessTypes: ['Enterprise']
    },
    { 
      id: 'assess-2', 
      name: 'JavaScript ES6+ Features Assessment', 
      type: 'Assessment', 
      usersWithAccess: 0, 
      totalUsersAssigned: 0, 
      assignedDate: 'Dec 12, 2024', 
      assignedBy: 'Me',
      accessTypes: ['Enterprise', 'AI Readiness']
    },
    { 
      id: 'assess-3', 
      name: 'Data Science Analytics Assessment', 
      type: 'Assessment', 
      usersWithAccess: 0, 
      totalUsersAssigned: 0, 
      assignedDate: 'Dec 10, 2024', 
      assignedBy: 'Me',
      accessTypes: ['Enterprise']
    },
    { 
      id: 'assess-4', 
      name: 'AI and Machine Learning Basics Assessment', 
      type: 'Assessment', 
      usersWithAccess: 0, 
      totalUsersAssigned: 0, 
      assignedDate: 'Dec 8, 2024', 
      assignedBy: 'Me',
      accessTypes: ['AI Readiness', 'AI Growth']
    },
    { 
      id: 'assess-5', 
      name: 'Cloud Computing AWS Assessment', 
      type: 'Assessment', 
      usersWithAccess: 0, 
      totalUsersAssigned: 0, 
      assignedDate: 'Dec 5, 2024', 
      assignedBy: 'Me',
      accessTypes: ['Enterprise']
    },
    { 
      id: 'assess-6', 
      name: 'React Development Assessment', 
      type: 'Assessment', 
      usersWithAccess: 0, 
      totalUsersAssigned: 0, 
      assignedDate: 'Dec 14, 2024', 
      assignedBy: 'Sarah Johnson',
      accessTypes: ['Enterprise', 'AI Readiness', 'AI Growth']
    },
    { 
      id: 'assess-7', 
      name: 'Database Design and SQL Assessment', 
      type: 'Assessment', 
      usersWithAccess: 0, 
      totalUsersAssigned: 0, 
      assignedDate: 'Dec 11, 2024', 
      assignedBy: 'Michael Chen',
      accessTypes: ['Enterprise']
    },
    { 
      id: 'assess-8', 
      name: 'Cybersecurity Fundamentals Assessment', 
      type: 'Assessment', 
      usersWithAccess: 0, 
      totalUsersAssigned: 0, 
      assignedDate: 'Dec 9, 2024', 
      assignedBy: 'Sarah Johnson',
      accessTypes: ['Enterprise']
    },
    { 
      id: 'assess-9', 
      name: 'Project Management Methodologies Assessment', 
      type: 'Assessment', 
      usersWithAccess: 0, 
      totalUsersAssigned: 0, 
      assignedDate: 'Dec 7, 2024', 
      assignedBy: 'Michael Chen',
      accessTypes: ['Enterprise']
    },
    { 
      id: 'assess-10', 
      name: 'Digital Marketing Strategy Assessment', 
      type: 'Assessment', 
      usersWithAccess: 0, 
      totalUsersAssigned: 0, 
      assignedDate: 'Dec 3, 2024', 
      assignedBy: 'Sarah Johnson',
      accessTypes: ['Enterprise', 'AI Readiness']
    },
  ];

  const filterOptions = [
    'Assigned by me',
    'Assigned by all', 
    'Sarah Johnson',
    'Michael Chen'
  ];

  // Get data based on active tab and update with real assignment counts
  const getCurrentData = () => {
    let baseData: Assignment[];
    switch (activeTab) {
      case 'Courses': baseData = mockCourses; break;
      case 'Learning paths': baseData = mockPaths; break;
      case 'Labs': baseData = mockLabs; break;
      case 'Assessments': baseData = mockAssessments; break;
      case 'Badges': baseData = mockBadges; break;
      default: baseData = [];
    }

    // Update assignment counts based on real user assignment data
    return baseData.map(assignment => {
      const assignedUsers = userAssignments.filter(ua => ua.assignmentId === assignment.id);
      const totalUsersAssigned = assignedUsers.length;
      
      // Count users with compatible licenses
      const usersWithAccess = assignedUsers.filter(ua => {
        const user = users.find(u => u.id === ua.userId);
        return user && user.licenseType && assignment.accessTypes.includes(user.licenseType);
      }).length;

      return {
        ...assignment,
        totalUsersAssigned,
        usersWithAccess
      };
    });
  };

  // Filter data based on current filters
  const filteredData = getCurrentData().filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesAssignedBy = assignedByFilter === 'Assigned by all' || 
                             (assignedByFilter === 'Assigned by me' && item.assignedBy === 'Me') ||
                             item.assignedBy === assignedByFilter;
    return matchesSearch && matchesAssignedBy;
  });

  const handleMoreClick = (itemId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    setOpenDropdown(openDropdown === itemId ? null : itemId);
  };

  const handleCourseNameClick = (courseId: string, courseName: string) => {
    if (onNavigateToCourseDetail) {
      onNavigateToCourseDetail(courseId, courseName);
    }
  };

  const handleAssignClick = (assignment: Assignment) => {
    setAssignCourseModal({
      isOpen: true,
      courseId: assignment.id,
      courseName: assignment.name,
      accessTypes: assignment.accessTypes
    });
    setOpenDropdown(null);
  };

  const handleAddAssessment = () => {
    if (onOpenAssignmentModal) {
      onOpenAssignmentModal('Assessment');
    }
  };

  const handleAddCourse = () => {
    if (onOpenAssignmentModal) {
      onOpenAssignmentModal('Course');
    }
  };

  const handleAddPath = () => {
    if (onOpenAssignmentModal) {
      onOpenAssignmentModal('Path');
    }
  };

  const handleAddLab = () => {
    if (onOpenAssignmentModal) {
      onOpenAssignmentModal('Lab');
    }
  };

  const handleAddBadge = () => {
    if (onOpenAssignmentModal) {
      onOpenAssignmentModal('Badge');
    }
  };

  // Helper function to get incompatible license types
  const getIncompatibleLicenseTypes = (requiredAccessTypes: string[]): ('Enterprise' | 'AI Readiness' | 'AI Growth' | null)[] => {
    const allLicenseTypes: ('Enterprise' | 'AI Readiness' | 'AI Growth' | null)[] = ['Enterprise', 'AI Readiness', 'AI Growth', null];
    return allLicenseTypes.filter(licenseType => 
      licenseType === null || !requiredAccessTypes.includes(licenseType)
    );
  };

  const handleAccessIssuesClick = (assignment: Assignment) => {
    // Get users assigned to this assignment
    const assignedUsers = userAssignments.filter(ua => ua.assignmentId === assignment.id);
    
    // Find users who don't have compatible licenses
    const usersWithoutAccess = assignedUsers
      .map(ua => users.find(u => u.id === ua.userId))
      .filter((user): user is NonNullable<typeof user> => 
        user !== undefined && 
        (!user.licenseType || !assignment.accessTypes.includes(user.licenseType))
      )
      .map(user => ({
        id: user.id,
        name: user.name,
        email: user.email,
        licenseType: user.licenseType,
        avatar: user.avatar || user.name.split(' ').map(n => n.charAt(0)).join('')
      }));

    // If we don't have enough real users, add some mock ones
    const missingCount = Math.max(0, (assignment.totalUsersAssigned - assignment.usersWithAccess) - usersWithoutAccess.length);
    
    if (missingCount > 0) {
      const incompatibleLicenseTypes = getIncompatibleLicenseTypes(assignment.accessTypes);
      const mockNames = [
        'John Doe', 'Jane Smith', 'Mike Johnson', 'Sarah Wilson', 'David Brown', 
        'Lisa Davis', 'Alex Chen', 'Maria Garcia', 'Robert Taylor', 'Emily Anderson'
      ];

      for (let i = 0; i < missingCount; i++) {
        const baseNameIndex = i % mockNames.length;
        const name = mockNames[baseNameIndex] + (i >= mockNames.length ? ` ${Math.floor(i / mockNames.length) + 1}` : '');
        const email = name.toLowerCase().replace(/\s+/g, '.') + '@company.com';
        
        const licenseIndex = i % incompatibleLicenseTypes.length;
        const assignedLicense = incompatibleLicenseTypes[licenseIndex];
        
        const initials = name.split(' ').map(n => n.charAt(0)).join('').substring(0, 2);
        
        usersWithoutAccess.push({
          id: `mock-user-${assignment.id}-${i}`,
          name,
          email,
          licenseType: assignedLicense,
          avatar: initials
        });
      }
    }

    setAccessIssuesModal({
      isOpen: true,
      assignmentId: assignment.id,
      assignmentName: assignment.name,
      requiredAccessTypes: assignment.accessTypes,
      usersWithoutAccess
    });
  };

  const handleRemoveUsersFromAssignment = (userIds: string[]) => {
    if (onRemoveUsersFromAssignment) {
      onRemoveUsersFromAssignment(accessIssuesModal.assignmentId, userIds);
    }
  };

  const handleAssignLicensesToUsers = (userIds: string[], licenseType: string) => {
    if (onAssignLicensesToUsers) {
      onAssignLicensesToUsers(userIds, licenseType, accessIssuesModal.assignmentName);
    }
  };

  const handleAddToLearningPath = (assignment: Assignment) => {
    // Determine the license type based on access types
    const licenseType = assignment.accessTypes.length > 0 ? assignment.accessTypes[0] : 'Enterprise';
    
    setAddToPathModal({
      isOpen: true,
      courseName: assignment.name,
      licenseType: licenseType
    });
    setOpenDropdown(null);
  };

  const handleCloseAddToPathModal = () => {
    setAddToPathModal({
      isOpen: false,
      courseName: '',
      licenseType: ''
    });
  };

  const tabs = ['Courses', 'Learning paths', 'Labs', 'Assessments', 'Badges'] as const;

  // Get the display text for the filter
  const getFilterDisplayText = () => {
    if (assignedByFilter === 'Assigned by me') {
      return 'Assigned by me';
    } else if (assignedByFilter === 'Assigned by all') {
      return 'Assigned by all';
    } else {
      return `Assigned by ${assignedByFilter}`;
    }
  };

  // Get license badge color - using blue consistently to match course detail
  const getLicenseBadgeColor = (licenseType: string) => {
    // Using blue color consistently for all license types
    return 'bg-[color:var(--color-info-light)] text-[color:var(--color-info)] border-[color:var(--color-info)]';
  };

  return (
    <div className="max-w-7xl ml-[24px] space-y-6 px-[24px] py-[21px]">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="font-[family:var(--font-family-bold)] text-[length:var(--text-2xl)] text-[color:var(--color-foreground)]">Assignments</h1>
        <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-lg)] text-[color:var(--color-muted-foreground)]">
          View learning that has been assigned to employees
        </p>
      </div>

      {/* Horizontal Tabs */}
      <div className="border-b border-[color:var(--color-border-strong)]">
        <nav className="flex gap-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-1 py-3 border-b-2 font-[family:var(--font-family-bold)] text-[length:var(--text-base)] transition-colors ${
                activeTab === tab 
                  ? 'border-[color:var(--color-brand)] text-[color:var(--color-brand)]' 
                  : 'border-transparent text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)]'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      {activeTab === 'Assessments' ? (
        <div className="space-y-4">
          {/* Filters and Search for assessments */}
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[color:var(--color-placeholder)]" />
              <input
                type="text"
                placeholder="Search assessments"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-[color:var(--color-border-strong)] rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-base)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)]"
              />
            </div>

            {/* Assigned By Filter */}
            <div className="relative">
              <button
                onClick={() => setOpenFilterDropdown(!openFilterDropdown)}
                className="flex items-center gap-2 px-4 py-2 border border-[color:var(--color-border-strong)] rounded-lg bg-[color:var(--color-card)] hover:bg-[color:var(--color-surface)] transition-colors font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]"
              >
                {getFilterDisplayText()}
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {openFilterDropdown && (
                <div className="absolute top-full right-0 mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-20 min-w-[200px]">
                  {filterOptions.map((option) => (
                    <button
                      key={option}
                      onClick={() => {
                        setAssignedByFilter(option as typeof assignedByFilter);
                        setOpenFilterDropdown(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] hover:bg-[color:var(--color-surface)] transition-colors ${
                        assignedByFilter === option ? 'text-[color:var(--color-brand)] bg-[color:var(--color-surface)]' : 'text-[color:var(--color-foreground)]'
                      }`}
                    >
                      {option === 'Assigned by me' || option === 'Assigned by all' ? option : `Assigned by ${option}`}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Primary CTA */}
            <button 
              onClick={handleAddAssessment}
              className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-6 py-3 rounded font-[family:var(--font-family-bold)] text-[length:var(--text-base)] hover:bg-[color:var(--color-brand-hover)] transition-colors"
            >
              Assign assessments
            </button>
          </div>

          {/* Assessments content */}
          {filteredData.length > 0 ? (
            /* Assessments Table */
            <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg overflow-hidden">
              {/* Table Header */}
              <div className="bg-[color:var(--color-surface)] border-b border-[color:var(--color-border-strong)] p-4">
                <div className="grid grid-cols-[2fr_1fr_1fr_1fr_40px] gap-4 items-center">
                  <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">Assessment name</div>
                  <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">Access type</div>
                  <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">Users assigned</div>
                  <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">Assigned date & by</div>
                  <div></div>
                </div>
              </div>

              {/* Table Body */}
              <div className="divide-y divide-[color:var(--color-border-strong)]">
                {filteredData.map((item) => (
                  <div key={item.id} className="p-4 hover:bg-[color:var(--color-surface)] transition-colors">
                    <div className="grid grid-cols-[2fr_1fr_1fr_1fr_40px] gap-4 items-center">
                      <div>
                        <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]">
                          {item.name}
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {item.accessTypes.map((accessType) => (
                          <span 
                            key={accessType}
                            className={`px-2 py-1 rounded-full text-[length:var(--text-xs)] font-[family:var(--font-family-bold)] border ${getLicenseBadgeColor(accessType)}`}
                          >
                            {accessType}
                          </span>
                        ))}
                      </div>
                      <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                        {item.usersWithAccess === item.totalUsersAssigned ? (
                          `${item.totalUsersAssigned} users`
                        ) : (
                          <>
                            <span className="text-[color:var(--color-foreground)]">{item.usersWithAccess}</span>
                            <span className="text-[color:var(--color-muted-foreground)]"> out of {item.totalUsersAssigned} users</span>
                          </>
                        )}
                        {item.usersWithAccess < item.totalUsersAssigned && (
                          <button
                            onClick={() => handleAccessIssuesClick(item)}
                            className="block text-[length:var(--text-xs)] text-[color:var(--color-warning-text)] mt-1 hover:text-[color:var(--color-warning-text-light)] transition-colors cursor-pointer underline"
                          >
                            {item.totalUsersAssigned - item.usersWithAccess} users lack access
                          </button>
                        )}
                      </div>
                      <div className="space-y-1">
                        <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                          {item.assignedDate}
                        </div>
                        <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)]">
                          by {item.assignedBy}
                        </div>
                      </div>
                      <div className="relative">
                        <button
                          onClick={(e) => handleMoreClick(item.id, e)}
                          className="p-1 hover:bg-[color:var(--color-surface)] rounded transition-colors"
                        >
                          <MoreIcon />
                        </button>
                        
                        {openDropdown === item.id && (
                          <div className="absolute top-full right-0 mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-20 min-w-[200px]">
                            <button
                              onClick={() => handleAssignClick(item)}
                              className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                            >
                              <Users className="w-4 h-4" />
                              Assign
                            </button>
                            <div className="border-t border-[color:var(--color-border-strong)]"></div>
                            <button
                              onClick={() => {
                                console.log('Recommend assessment:', item.name);
                                setOpenDropdown(null);
                              }}
                              className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                            >
                              <Send className="w-4 h-4" />
                              Recommend
                            </button>
                            <div className="border-t border-[color:var(--color-border-strong)]"></div>
                            <button
                              onClick={() => {
                                console.log('Share to Slack:', item.name);
                                setOpenDropdown(null);
                              }}
                              className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                            >
                              <Share2 className="w-4 h-4" />
                              Share to Slack
                            </button>
                            <button
                              onClick={() => {
                                console.log('Share to MS Teams:', item.name);
                                setOpenDropdown(null);
                              }}
                              className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                            >
                              <MessageSquare className="w-4 h-4" />
                              Share to MS Teams
                            </button>
                            <button
                              onClick={() => {
                                console.log('Share to Workplace:', item.name);
                                setOpenDropdown(null);
                              }}
                              className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                            >
                              <Share2 className="w-4 h-4" />
                              Share to Workplace
                            </button>
                            <div className="border-t border-[color:var(--color-border-strong)]"></div>
                            <button
                              onClick={() => {
                                console.log('Add to custom category:', item.name);
                                setOpenDropdown(null);
                              }}
                              className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                            >
                              <Folder className="w-4 h-4" />
                              Add to custom category
                            </button>
                            <button
                              onClick={() => handleAddToLearningPath(item)}
                              className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                            >
                              <Route className="w-4 h-4" />
                              Add to learning path
                            </button>
                            <div className="border-t border-[color:var(--color-border-strong)]"></div>
                            <button
                              onClick={() => {
                                console.log('View assessment activity:', item.name);
                                setOpenDropdown(null);
                              }}
                              className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                            >
                              <Activity className="w-4 h-4" />
                              View assessment activity
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)]">No assessments found</p>
            </div>
          )}
        </div>
      ) : (
        /* Other tabs content - Courses, Paths, Labs, Badges */
        <div className="space-y-4">
          {/* Filters and Search */}
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[color:var(--color-placeholder)]" />
              <input
                type="text"
                placeholder={`Search ${activeTab.toLowerCase()}`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-[color:var(--color-border-strong)] rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-base)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)]"
              />
            </div>

            {/* Assigned By Filter */}
            <div className="relative">
              <button
                onClick={() => setOpenFilterDropdown(!openFilterDropdown)}
                className="flex items-center gap-2 px-4 py-2 border border-[color:var(--color-border-strong)] rounded-lg bg-[color:var(--color-card)] hover:bg-[color:var(--color-surface)] transition-colors font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]"
              >
                {getFilterDisplayText()}
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {openFilterDropdown && (
                <div className="absolute top-full right-0 mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-20 min-w-[200px]">
                  {filterOptions.map((option) => (
                    <button
                      key={option}
                      onClick={() => {
                        setAssignedByFilter(option as typeof assignedByFilter);
                        setOpenFilterDropdown(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] hover:bg-[color:var(--color-surface)] transition-colors ${
                        assignedByFilter === option ? 'text-[color:var(--color-brand)] bg-[color:var(--color-surface)]' : 'text-[color:var(--color-foreground)]'
                      }`}
                    >
                      {option === 'Assigned by me' || option === 'Assigned by all' ? option : `Assigned by ${option}`}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Primary CTA */}
            <button 
              onClick={
                activeTab === 'Courses' ? handleAddCourse :
                activeTab === 'Paths' ? handleAddPath :
                activeTab === 'Labs' ? handleAddLab :
                activeTab === 'Badges' ? handleAddBadge :
                () => {}
              }
              className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-6 py-3 rounded font-[family:var(--font-family-bold)] text-[length:var(--text-base)] hover:bg-[color:var(--color-brand-hover)] transition-colors"
            >
              Assign {activeTab.toLowerCase()}
            </button>
          </div>

          {/* Content Table */}
          {filteredData.length > 0 ? (
            <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg overflow-hidden">
              {/* Table Header */}
              <div className="bg-[color:var(--color-surface)] border-b border-[color:var(--color-border-strong)] p-4">
                <div className="grid grid-cols-[2fr_1fr_1fr_1fr_40px] gap-4 items-center">
                  <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">{activeTab.slice(0, -1)} name</div>
                  <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">Access type</div>
                  <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">Users assigned</div>
                  <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">Assigned date & by</div>
                  <div></div>
                </div>
              </div>

              {/* Table Body */}
              <div className="divide-y divide-[color:var(--color-border-strong)]">
                {filteredData.map((item) => (
                  <div key={item.id} className="p-4 hover:bg-[color:var(--color-surface)] transition-colors">
                    <div className="grid grid-cols-[2fr_1fr_1fr_1fr_40px] gap-4 items-center">
                      <div>
                        <button
                          onClick={() => handleCourseNameClick(item.id, item.name)}
                          className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-brand)] hover:underline text-left"
                        >
                          {item.name}
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {item.accessTypes.map((accessType) => (
                          <span 
                            key={accessType}
                            className={`px-2 py-1 rounded-full text-[length:var(--text-xs)] font-[family:var(--font-family-bold)] border ${getLicenseBadgeColor(accessType)}`}
                          >
                            {accessType}
                          </span>
                        ))}
                      </div>
                      <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                        {item.usersWithAccess === item.totalUsersAssigned ? (
                          `${item.totalUsersAssigned} users`
                        ) : (
                          <>
                            <span className="text-[color:var(--color-foreground)]">{item.usersWithAccess}</span>
                            <span className="text-[color:var(--color-muted-foreground)]"> out of {item.totalUsersAssigned} users</span>
                          </>
                        )}
                        {item.usersWithAccess < item.totalUsersAssigned && (
                          <button
                            onClick={() => handleAccessIssuesClick(item)}
                            className="block text-[length:var(--text-xs)] text-[color:var(--color-warning-text)] mt-1 hover:text-[color:var(--color-warning-text-light)] transition-colors cursor-pointer underline"
                          >
                            {item.totalUsersAssigned - item.usersWithAccess} users lack access
                          </button>
                        )}
                      </div>
                      <div className="space-y-1">
                        <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                          {item.assignedDate}
                        </div>
                        <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)]">
                          by {item.assignedBy}
                        </div>
                      </div>
                      <div className="relative">
                        <button
                          onClick={(e) => handleMoreClick(item.id, e)}
                          className="p-1 hover:bg-[color:var(--color-surface)] rounded transition-colors"
                        >
                          <MoreIcon />
                        </button>
                        
                        {openDropdown === item.id && (
                          <div className="absolute top-full right-0 mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-20 min-w-[200px]">
                            <button
                              onClick={() => handleAssignClick(item)}
                              className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                            >
                              <Users className="w-4 h-4" />
                              Assign
                            </button>
                            <div className="border-t border-[color:var(--color-border-strong)]"></div>
                            <button
                              onClick={() => {
                                console.log('Recommend:', item.name);
                                setOpenDropdown(null);
                              }}
                              className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                            >
                              <Send className="w-4 h-4" />
                              Recommend
                            </button>
                            <div className="border-t border-[color:var(--color-border-strong)]"></div>
                            <button
                              onClick={() => {
                                console.log('Share to Slack:', item.name);
                                setOpenDropdown(null);
                              }}
                              className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                            >
                              <Share2 className="w-4 h-4" />
                              Share to Slack
                            </button>
                            <button
                              onClick={() => {
                                console.log('Share to MS Teams:', item.name);
                                setOpenDropdown(null);
                              }}
                              className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                            >
                              <MessageSquare className="w-4 h-4" />
                              Share to MS Teams
                            </button>
                            <button
                              onClick={() => {
                                console.log('Share to Workplace:', item.name);
                                setOpenDropdown(null);
                              }}
                              className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                            >
                              <Share2 className="w-4 h-4" />
                              Share to Workplace
                            </button>
                            <div className="border-t border-[color:var(--color-border-strong)]"></div>
                            <button
                              onClick={() => {
                                console.log('Add to custom category:', item.name);
                                setOpenDropdown(null);
                              }}
                              className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                            >
                              <Folder className="w-4 h-4" />
                              Add to custom category
                            </button>
                            <button
                              onClick={() => handleAddToLearningPath(item)}
                              className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                            >
                              <Route className="w-4 h-4" />
                              Add to learning path
                            </button>
                            <div className="border-t border-[color:var(--color-border-strong)]"></div>
                            <button
                              onClick={() => {
                                console.log('View course activity:', item.name);
                                setOpenDropdown(null);
                              }}
                              className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                            >
                              <Activity className="w-4 h-4" />
                              View course activity
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)]">No {activeTab.toLowerCase()} found</p>
            </div>
          )}
        </div>
      )}

      {/* Access Issues Modal */}
      <AccessIssuesModal
        isOpen={accessIssuesModal.isOpen}
        onClose={() => setAccessIssuesModal({ isOpen: false, assignmentId: '', assignmentName: '', requiredAccessTypes: [], usersWithoutAccess: [] })}
        assignmentName={accessIssuesModal.assignmentName}
        requiredAccessTypes={accessIssuesModal.requiredAccessTypes}
        usersWithoutAccess={accessIssuesModal.usersWithoutAccess}
        onRemoveUsers={handleRemoveUsersFromAssignment}
        onAssignLicenses={handleAssignLicensesToUsers}
      />

      {/* Assignment Stepper Modal */}
      <AssignmentStepperModal
        isOpen={assignmentStepperModal}
        onClose={() => setAssignmentStepperModal(false)}
        users={users}
        onAddAssignments={onAddAssignments}
      />

      {/* Course Assignment Modal */}
      <AssignCourseModal
        isOpen={assignCourseModal.isOpen}
        onClose={() => setAssignCourseModal({ isOpen: false, courseId: '', courseName: '', accessTypes: [] })}
        courseId={assignCourseModal.courseId}
        courseName={assignCourseModal.courseName}
        accessTypes={assignCourseModal.accessTypes}
        users={users}
      />

      {/* Add to Learning Path Modal */}
      <AddToLearningPathModal
        isOpen={addToPathModal.isOpen}
        onClose={handleCloseAddToPathModal}
        courseName={addToPathModal.courseName}
        licenseType={addToPathModal.licenseType}
      />
    </div>
  );
}