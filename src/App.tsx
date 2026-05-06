import svgPaths from "./imports/svg-8wj6at26tu";
import { ManageUsers } from "./components/ManageUsers";
import { ManageGroups } from "./components/ManageGroups";
import { GroupDetail } from "./components/GroupDetail";
import { UserAdoptionFunnel } from "./components/UserAdoptionFunnel";
import { LicensePools } from "./components/LicensePools";
import { LicenseRequests } from "./components/LicenseRequests";
import { LicenseRequestsPage } from "./components/LicenseRequestsPage";
import { LicenseAssignment } from "./components/LicenseAssignment";
import { Assignments } from "./components/Assignments";
import { CourseDetail } from "./components/CourseDetail";
import { AutoAssignRulesPage } from "./components/AutoAssignRulesPage";
import { ManageAutoAssignmentPage } from "./components/ManageAutoAssignmentPage";
import { AllCourses } from "./components/AllCourses";
import { CustomCourses, CustomCourse } from "./components/CustomCourses";
import { CreateCourse } from "./components/CreateCourse";
import { ImportedCourses } from "./components/ImportedCourses";
import { AllAssessment } from "./components/AllAssessment";
import { AllLearningPaths } from "./components/AllLearningPaths";
import { AddContentToLearningPath } from "./components/AddContentToLearningPath";
import { UserDetail } from "./components/UserDetail";
import { Overview } from "./components/Overview";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { LicenseCard } from "./components/LicenseCard";
import { LicenseCardWithAddOns } from "./components/LicenseCardWithAddOns";
import { OfferingCard } from "./components/OfferingCard";
import { InviteUsersModal } from "./components/InviteUsersModal";
import { UniversalAssignmentModal } from "./components/UniversalAssignmentModal";
import GenericRibbon from "./imports/GenericRibbon-67-138";
import { BarChart3, HelpCircle, Users, ExternalLink } from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import { mockUsers, mockTeams, User as MockUser } from "./data/mockTeams";
import { toast } from "sonner@2.0.3";
import { Toaster } from "./components/ui/sonner";
import { ToastManager, ToastData } from "./components/ToastManager";
import { BottomLeftToast } from "./components/BottomLeftToast";
import { AddOnType, INITIAL_ADDON_INVENTORY, AddOnInventory, hasOverage, getAddOnStatus, getRemainingSeats, getTotalAddOnSeats } from "./data/licenseAddOnsConfig";
import { BillingPage } from "./components/BillingPage";
import { StakeholderContextPanel } from "./components/StakeholderContextPanel";
import { type ScenarioState, type PageKey, DEFAULT_SCENARIO, getScenarioData } from "./data/scenarioData";
import { RolesPermissions } from "./components/RolesPermissions";

// License Management System - Stats Card Component (clean number display per Figma)
function StatsCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg px-[24px] py-[16px] flex-1">
      <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-2xl)] text-[color:var(--color-foreground)] leading-[1.2] mb-[4px]">{value}</div>
      <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[1.4]">{label}</div>
    </div>
  );
}

// Other License Card Component
function OtherLicenseCard({ title, description, learnMoreLink, isTopPick = false }: { title: string; description: string; learnMoreLink?: string; isTopPick?: boolean }) {
  return (
    <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border)] rounded-lg p-6 flex items-center justify-between relative overflow-visible mt-[16px] mr-[0px] mb-[14px] ml-[0px]">
      {isTopPick && (
        <div className="absolute -top-[12px] left-6 z-10">
          <GenericRibbon />
        </div>
      )}
      
      <div className="flex-1 space-y-4 pr-6">
        <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)] leading-[21.6px] mt-2">{title}</h3>
        
        <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)] leading-[22.4px]">
          {description}{" "}
          {learnMoreLink && (
            <a href={learnMoreLink} className="text-[color:var(--color-brand)] underline hover:no-underline">
              Learn More
            </a>
          )}
        </div>
      </div>
      
      <div className="flex-shrink-0">
        <button className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-4 py-2 rounded font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[18.2px] hover:bg-[color:var(--color-brand-hover)] transition-colors text-left justify-start flex items-center">
          Purchase licenses
        </button>
      </div>
    </div>
  );
}

// User interface for the global state
interface User {
  id: string;
  name: string;
  email: string;
  status: 'Active' | 'Inactive';
  groups: string[];
  joinedDate: string;
  licensePool: string;
  licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null;
  addOns: AddOnType[];
  avatar: string;
  hasGroupAdmin?: boolean;
  isAdmin?: boolean;
  department?: string;
}

// Assignment interface for tracking user-assignment relationships
interface UserAssignment {
  userId: string;
  assignmentId: string;
  assignmentType: 'Course' | 'Path' | 'Lab' | 'Assessment' | 'Badge';
  assignedDate: string;
  assignedBy: string;
}

// Imported Course interface
interface ImportedCourse {
  id: string;
  title: string;
  thumbnail: string;
  enrollments: number;
  licensesRemaining: number | 'Unlimited';
  isFree: boolean;
  importedDate: string;
  url: string;
  categories: string[];
}



// License Pool interfaces
interface LicenseType {
  id: string;
  name: string;
  used: number;
  total: number;
  color: string;
  warningThreshold: number;
}

interface LicensePool {
  id: string;
  name: string;
  isDefault: boolean;
  licenseTypes: LicenseType[];
  totalGroups: number;
  lastUpdated: string;
  status: 'healthy' | 'warning' | 'critical';
}

export default function App() {
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [currentView, setCurrentView] = useState<'overview' | 'licenses' | 'users' | 'user-detail' | 'user-adoption-funnel' | 'manage-groups' | 'group-detail' | 'license-requests' | 'assignments' | 'course-detail' | 'auto-assign-rules' | 'manage-auto-assignment' | 'all-courses' | 'custom-courses' | 'create-course' | 'imported-courses' | 'all-learning-paths' | 'all-assessment' | 'add-content-to-learning-path' | 'billing' | 'roles-permissions'>('overview');
  const [currentTab, setCurrentTab] = useState<'overview' | 'pools' | 'license-assignment'>('overview');
  const [userFilter, setUserFilter] = useState<'Enterprise' | 'AI Readiness' | 'AI Growth' | 'All'>('All');
  const [selectedGroupName, setSelectedGroupName] = useState<string>('');
  const [selectedCourseId, setSelectedCourseId] = useState<string>('');
  const [selectedCourseName, setSelectedCourseName] = useState<string>('');
  const [selectedUserId, setSelectedUserId] = useState<string>('');
  const [courseDetailOrigin, setCourseDetailOrigin] = useState<'assignments' | 'all-courses' | 'custom-courses'>('assignments');
  const [learningPathData, setLearningPathData] = useState<{
    name: string;
    description: string;
    privacyType: 'public' | 'private';
  } | null>(null);

  // Toast state for custom success toasts
  const [toasts, setToasts] = useState<ToastData[]>([]);

  // Universal Assignment Modal state
  const [universalAssignmentModal, setUniversalAssignmentModal] = useState<{
    isOpen: boolean;
    contentType: 'Course' | 'Path' | 'Lab' | 'Assessment' | 'Badge';
  }>({
    isOpen: false,
    contentType: 'Course'
  });

  // Bottom Left Toast state (for assignment modal success messages)
  const [bottomLeftToast, setBottomLeftToast] = useState<{
    isVisible: boolean;
    title: string;
    description: string;
  }>({
    isVisible: false,
    title: '',
    description: ''
  });

  // Stakeholder context scenario state
  const [scenario, setScenario] = useState<ScenarioState>(DEFAULT_SCENARIO);
  const scenarioData = useMemo(() => getScenarioData(scenario), [scenario]);

  // Determine if current view supports stakeholder context panel
  const stakeholderPageKey: PageKey | null = useMemo(() => {
    if (currentView === 'overview') return 'overview';
    if (currentView === 'licenses' && currentTab === 'pools') return 'license-pools';
    if (currentView === 'licenses') return 'licenses';
    if (currentView === 'roles-permissions') return 'roles-permissions';
    return null;
  }, [currentView, currentTab]);

  // Add-on inventory state
  const [addOnInventory, setAddOnInventory] = useState<AddOnInventory[]>(INITIAL_ADDON_INVENTORY);

  // Global license pools state
  const [licensePools, setLicensePools] = useState<LicensePool[]>([
    {
      id: 'default',
      name: 'Default license pool',
      isDefault: true,
      licenseTypes: [
        { id: 'enterprise', name: 'Enterprise', used: 0, total: 1000, color: 'bg-[color:var(--color-success)]', warningThreshold: 90 },
        { id: 'ai-readiness', name: 'AI Readiness', used: 0, total: 1000, color: 'bg-[color:var(--color-brand)]', warningThreshold: 90 },
        { id: 'ai-growth', name: 'AI Growth', used: 0, total: 1000, color: 'bg-[color:var(--color-warning)]', warningThreshold: 90 },
      ],
      totalGroups: 60,
      lastUpdated: 'Just now',
      status: 'healthy'
    },
    {
      id: 'marketing',
      name: 'Marketing',
      isDefault: false,
      licenseTypes: [
        { id: 'enterprise-license', name: 'Enterprise license', used: 52, total: 80, color: 'bg-[color:var(--color-success)]', warningThreshold: 90 },
        { id: 'ai-readiness', name: 'AI Readiness', used: 52, total: 80, color: 'bg-[color:var(--color-brand)]', warningThreshold: 90 },
      ],
      totalGroups: 240,
      lastUpdated: '2 days ago',
      status: 'healthy'
    }
  ]);

  // Global user state - simplified initialization
  // Add-ons are no longer individually assigned to users — they are available to ALL base license holders
  const [users, setUsers] = useState<User[]>(() => {
    return mockUsers.map((user, index) => {
      // Find teams this user belongs to
      const userTeams = mockTeams.filter(team => team.memberIds.includes(user.id));
      const groups = userTeams.length > 0 ? userTeams.map(team => team.name) : ['General'];
      
      // Fix Pro license → Enterprise
      const licenseType = user.license === 'Pro' ? 'Enterprise' : user.license;
      
      return {
        id: user.id,
        name: user.name,
        email: user.email,
        status: 'Active' as const,
        groups,
        joinedDate: `${index % 12 + 1}/${(index % 28) + 1}/2024`,
        licensePool: 'Default license pool',
        licenseType: licenseType as 'Enterprise' | 'AI Readiness' | 'AI Growth' | null,
        addOns: [] as AddOnType[], // Add-ons are org-level, not per-user
        avatar: user.initials.charAt(0),
        hasGroupAdmin: index % 5 === 0,
        isAdmin: index === 0,
        department: user.department
      };
    });
  });

  // Imported courses state - simplified initialization
  const [importedCourses, setImportedCourses] = useState<ImportedCourse[]>([
    {
      id: 'imported-1',
      title: 'Woodworking & Carpentry Masterclass',
      thumbnail: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&h=225&fit=crop',
      enrollments: 0,
      licensesRemaining: 0,
      isFree: false,
      importedDate: 'July 30, 2025',
      url: 'https://www.udemy.com/course/woodworking-carpentry-masterclass/',
      categories: ['Design Onboarding']
    },
    {
      id: 'imported-2', 
      title: 'Data Science Bootcamp 2025',
      thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=225&fit=crop',
      enrollments: 25,
      licensesRemaining: 'Unlimited',
      isFree: true,
      importedDate: 'July 30, 2025',
      url: 'https://www.udemy.com/course/data-science-bootcamp/',
      categories: ['Data Science']
    }
  ]);

  // Custom courses state - simplified initialization
  const [customCourses, setCustomCourses] = useState<CustomCourse[]>([
    {
      id: 'custom-1',
      name: 'B2B Skills to Succeed',
      thumbnail: 'https://images.unsplash.com/photo-1560472355-a9a8905d8620?w=400&h=225&fit=crop',
      status: 'Live',
      addedDate: 'May 9, 2025',
      instructor: 'Martin Bachwerk',
      enrollments: 2,
      category: 'Business',
      duration: '3.5 hours',
      description: 'Learn essential B2B sales and marketing skills.'
    },
    {
      id: 'custom-2',
      name: 'Advanced Leadership Strategies',
      thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=225&fit=crop',
      status: 'Pending',
      addedDate: 'January 15, 2025',
      instructor: 'Sarah Johnson',
      enrollments: 0,
      category: 'Leadership',
      duration: '6 hours',
      description: 'Develop advanced leadership skills for modern workplace challenges.'
    }
  ]);

  // User assignments state - simplified initialization
  const [userAssignments, setUserAssignments] = useState<UserAssignment[]>([]);

  // Initialize user assignments after component mounts
  useEffect(() => {
    if (userAssignments.length === 0 && users.length > 0) {
      const assignments: UserAssignment[] = [];
      const assignmentIds = ['1', '3', '5', '7', '8', '9'];
      
      // Create a few sample assignments
      users.slice(0, 5).forEach((user, index) => {
        const assignmentId = assignmentIds[index % assignmentIds.length];
        assignments.push({
          userId: user.id,
          assignmentId,
          assignmentType: 'Course',
          assignedDate: 'Dec 15, 2024',
          assignedBy: 'Me'
        });
      });
      
      setUserAssignments(assignments);
    }
  }, [users, userAssignments.length]);

  // Fixed license statistics based on provided data
  const licenseStats = useMemo(() => {
    const stats = {
      Enterprise: { assigned: 600, total: 1000, available: 400 },
      'AI Readiness': { assigned: 600, total: 1000, available: 400 },
      'AI Growth': { assigned: 600, total: 1000, available: 400 }
    };

    // Calculate add-on counts for each license type
    const addOnCountsByLicense: { [key: string]: number } = {
      'Enterprise': 0,
      'AI Readiness': 0,
      'AI Growth': 0
    };
    
    users.forEach(user => {
      if (user.licenseType && user.addOns.length > 0) {
        if (addOnCountsByLicense[user.licenseType] !== undefined) {
          addOnCountsByLicense[user.licenseType] += user.addOns.length;
        }
      }
    });

    const totalAssigned = 600 + 600 + 600; // 1800
    const totalLicenses = 3000;
    const averageUtilization = Math.round((totalAssigned / totalLicenses) * 100); // 60%

    return {
      stats,
      addOnCountsByLicense,
      totalAssigned,
      totalLicenses,
      averageUtilization
    };
  }, [users]);

  // Scenario-driven license stats (used when stakeholder panel is active)
  const effectiveLicenseStats = useMemo(() => {
    if (!stakeholderPageKey) return licenseStats;
    const sd = scenarioData.licenseStats;
    const totalAssigned = sd.Enterprise.assigned + sd['AI Readiness'].assigned + sd['AI Growth'].assigned;
    const totalLicenses = sd.Enterprise.total + sd['AI Readiness'].total + sd['AI Growth'].total;
    return {
      stats: sd,
      addOnCountsByLicense: licenseStats.addOnCountsByLicense,
      totalAssigned,
      totalLicenses,
      averageUtilization: totalLicenses > 0 ? Math.round((totalAssigned / totalLicenses) * 100) : 0,
    };
  }, [stakeholderPageKey, scenarioData, licenseStats]);

  // Scenario-driven add-on inventory
  const effectiveAddOnInventory = useMemo(() => {
    if (!stakeholderPageKey) return addOnInventory;
    return scenarioData.addOnInventory.map(item => ({
      type: item.type as AddOnType,
      purchased: item.purchased,
      activated: item.activated,
      forLicense: item.forLicense,
    }));
  }, [stakeholderPageKey, scenarioData, addOnInventory]);

  // Helper function to show custom success toast
  const showSuccessToast = (title: string, description: string) => {
    const newToast: ToastData = {
      id: `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      title,
      description,
      type: 'success'
    };
    
    setToasts(prev => [...prev, newToast]);
  };

  // Helper function to show bottom-left toast for assignment modal
  const showBottomLeftToast = (title: string, description: string) => {
    setBottomLeftToast({
      isVisible: true,
      title,
      description
    });
  };

  // Helper function to close bottom-left toast
  const closeBottomLeftToast = () => {
    setBottomLeftToast({
      isVisible: false,
      title: '',
      description: ''
    });
  };

  // Helper function to close a specific toast
  const closeToast = (toastId: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== toastId));
  };

  // Handler to update user licenses
  // Add-ons are no longer assigned per-user — admin only assigns base license
  const handleUpdateUserLicense = (
    userId: string, 
    licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null
  ) => {
    const user = users.find(u => u.id === userId);
    
    setUsers(prevUsers => 
      prevUsers.map(user => 
        user.id === userId ? { ...user, licenseType, addOns: [] } : user
      )
    );
    
    // Show success toast for license assignment
    if (user && licenseType) {
      showSuccessToast(
        'License assigned successfully',
        `${user.name} has been assigned a ${licenseType} license and can now access all available add-ons.`
      );
    } else if (user && !licenseType) {
      showSuccessToast(
        'License removed successfully',
        `${user.name}'s license has been removed.`
      );
    }
    
    // Update license pool usage
    setTimeout(() => updateLicensePoolUsage(), 0);
  };

  // Handler to update user license pool
  const handleUpdateUserLicensePool = (userId: string, newLicensePool: string) => {
    const user = users.find(u => u.id === userId);
    
    setUsers(prevUsers => 
      prevUsers.map(user => 
        user.id === userId ? { ...user, licensePool: newLicensePool } : user
      )
    );
    
    // Show success toast for license pool change
    if (user) {
      showSuccessToast(
        'License pool changed successfully',
        `${user.name} has been moved to ${newLicensePool}.`
      );
    }
    
    // Update license pool usage
    setTimeout(() => updateLicensePoolUsage(), 0);
  };

  // Handler to update multiple users' licenses
  // Add-ons are no longer assigned per-user — admin only assigns base license
  const handleBulkUpdateUserLicenses = (
    userIds: string[], 
    licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null
  ) => {
    setUsers(prevUsers => 
      prevUsers.map(user => 
        userIds.includes(user.id) ? { ...user, licenseType, addOns: [] } : user
      )
    );
    
    // Show success toast for bulk license assignment
    const userCount = userIds.length;
    if (licenseType) {
      showSuccessToast(
        'Licenses assigned successfully',
        `${userCount} user${userCount > 1 ? 's have' : ' has'} been assigned ${licenseType} license${userCount > 1 ? 's' : ''} and can now access all available add-ons.`
      );
    }
    
    // Update license pool usage
    setTimeout(() => updateLicensePoolUsage(), 0);
  };

  // Handler to remove users from assignment with success feedback
  const handleRemoveUsersFromAssignment = (assignmentId: string, userIds: string[]) => {
    // Remove users from assignments
    setUserAssignments(prev => 
      prev.filter(assignment => 
        !(assignment.assignmentId === assignmentId && userIds.includes(assignment.userId))
      )
    );
    
    // Show custom success toast
    const userCount = userIds.length;
    showSuccessToast(
      'Users removed from assignment',
      `${userCount} user${userCount > 1 ? 's have' : ' has'} been removed from this assignment.`
    );
    
    console.log(`Removing users ${userIds.join(', ')} from assignment ${assignmentId}`);
  };

  // Handler to add new assignments
  const handleAddAssignments = (assignments: UserAssignment[]) => {
    setUserAssignments(prev => [...prev, ...assignments]);
    
    // Show success toast for adding assignments
    const assignmentCount = assignments.length;
    const userCount = new Set(assignments.map(a => a.userId)).size;
    showSuccessToast(
      'Content assigned successfully',
      `${assignmentCount} assignment${assignmentCount > 1 ? 's have' : ' has'} been added for ${userCount} user${userCount > 1 ? 's' : ''}.`
    );
  };

  // Handler for custom course approval/rejection
  const handleCourseApprovalAction = (courseId: string, action: 'approve' | 'reject') => {
    const course = customCourses.find(c => c.id === courseId);
    
    if (action === 'approve') {
      // Update course status from Pending to Live
      setCustomCourses(prevCourses => 
        prevCourses.map(course => 
          course.id === courseId 
            ? { ...course, status: 'Live' as const, addedDate: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) }
            : course
        )
      );
      
      // Show success toast for course approval
      if (course) {
        showSuccessToast(
          'Course approved successfully',
          `"${course.name}" has been approved and is now live for learners.`
        );
      }
    } else {
      // Remove course from the list when rejected
      setCustomCourses(prevCourses => 
        prevCourses.filter(course => course.id !== courseId)
      );
      
      // Show success toast for course rejection
      if (course) {
        showSuccessToast(
          'Course rejected successfully',
          `"${course.name}" has been rejected and removed from the pending list.`
        );
      }
    }
  };

  // Handler for importing a new course
  const handleImportCourse = (courseData: { url: string; categories: string[] }) => {
    // Extract course title from URL (simplified for demo)
    const urlParts = courseData.url.split('/');
    const courseSlug = urlParts[urlParts.length - 1] || urlParts[urlParts.length - 2];
    const courseTitle = courseSlug
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');

    const newCourse: ImportedCourse = {
      id: `imported-${Date.now()}`,
      title: courseTitle || 'New Imported Course',
      thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=225&fit=crop',
      enrollments: 0,
      licensesRemaining: Math.random() > 0.5 ? 'Unlimited' : 50,
      isFree: Math.random() > 0.5,
      importedDate: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      url: courseData.url,
      categories: courseData.categories
    };

    setImportedCourses(prev => [newCourse, ...prev]);
    
    // Show custom success toast for course import
    showSuccessToast(
      'Course imported successfully',
      `"${newCourse.title}" has been added to your imported courses.`
    );
  };

  // Handler for buying licenses for imported courses
  const handleBuyLicensesForImportedCourse = (courseId: string, numberOfLicenses: number) => {
    setImportedCourses(prev => 
      prev.map(course => {
        if (course.id === courseId) {
          const currentLicenses = typeof course.licensesRemaining === 'number' ? course.licensesRemaining : 0;
          return {
            ...course,
            licensesRemaining: currentLicenses + numberOfLicenses
          };
        }
        return course;
      })
    );

    const course = importedCourses.find(c => c.id === courseId);
    if (course) {
      // Show custom success toast for license purchase
      showSuccessToast(
        'Licenses purchased successfully',
        `${numberOfLicenses} license${numberOfLicenses > 1 ? 's' : ''} have been added to "${course.title}".`
      );
    }
  };

  // Enhanced handler for assigning licenses with success feedback
  const handleAssignLicensesToUsers = (userIds: string[], licenseType: string, assignmentName?: string) => {
    // Update user licenses
    handleBulkUpdateUserLicenses(userIds, licenseType as 'Enterprise' | 'AI Readiness' | 'AI Growth');
    
    console.log(`Assigning ${licenseType} license to users ${userIds.join(', ')}`);
  };

  // Handler to allocate licenses between pools
  const handleAllocateLicenses = (fromPoolId: string, toPoolId: string, licenseTypeId: string, amount: number) => {
    setLicensePools(prev => prev.map(pool => {
      if (pool.id === fromPoolId) {
        // Reduce licenses from source pool (default pool)
        return {
          ...pool,
          licenseTypes: pool.licenseTypes.map(licenseType => {
            // Find matching license type by name/id
            const isMatch = licenseType.id === licenseTypeId || 
                          (licenseType.name === 'Enterprise' && licenseTypeId.includes('enterprise')) ||
                          (licenseType.name === 'AI Readiness' && licenseTypeId.includes('ai-readiness')) ||
                          (licenseType.name === 'AI Growth' && licenseTypeId.includes('ai-growth'));
            
            if (isMatch) {
              return {
                ...licenseType,
                total: Math.max(0, licenseType.total - amount)
              };
            }
            return licenseType;
          })
        };
      }
      
      if (pool.id === toPoolId) {
        // Add licenses to target pool
        return {
          ...pool,
          licenseTypes: pool.licenseTypes.map(licenseType => {
            // Find matching license type by name/id
            const isMatch = licenseType.id === licenseTypeId || 
                          (licenseType.name === 'Enterprise license' && licenseTypeId.includes('enterprise')) ||
                          (licenseType.name === 'AI Readiness' && licenseTypeId.includes('ai-readiness')) ||
                          (licenseType.name === 'AI Growth' && licenseTypeId.includes('ai-growth'));
            
            if (isMatch) {
              return {
                ...licenseType,
                total: licenseType.total + amount
              };
            }
            return licenseType;
          })
        };
      }
      
      return pool;
    }));
    
    // Show success toast for license allocation
    const fromPool = licensePools.find(p => p.id === fromPoolId);
    const toPool = licensePools.find(p => p.id === toPoolId);
    if (fromPool && toPool) {
      showSuccessToast(
        'Licenses allocated successfully',
        `${amount} licenses have been allocated from ${fromPool.name} to ${toPool.name}.`
      );
    }
  };

  // Handler to create a new license pool
  const handleCreateLicensePool = (poolData: {
    name: string;
    admins: any[];
    users: any[];
    licenseAllocations: { licenseType: string; allocated: number; available: number }[];
  }) => {
    const newPool: LicensePool = {
      id: `pool-${Date.now()}`,
      name: poolData.name,
      isDefault: false,
      licenseTypes: poolData.licenseAllocations
        .filter(allocation => allocation.allocated > 0)
        .map(allocation => ({
          id: allocation.licenseType.toLowerCase().replace(/\s+/g, '-'),
          name: allocation.licenseType,
          used: 0,
          total: allocation.allocated,
          color: getColorForLicenseType(allocation.licenseType),
          warningThreshold: 90
        })),
      totalGroups: poolData.users.reduce((total, user) => {
        return total + ('userCount' in user ? user.userCount : 1);
      }, 0),
      lastUpdated: 'Just now',
      status: 'healthy'
    };

    setLicensePools(prev => [...prev, newPool]);
    
    // Show success toast for license pool creation
    showSuccessToast(
      'License pool created successfully',
      `"${poolData.name}" has been created and licenses have been allocated.`
    );
    
    // Update default pool to remove allocated licenses
    setLicensePools(prev => prev.map(pool => {
      if (pool.isDefault) {
        return {
          ...pool,
          licenseTypes: pool.licenseTypes.map(licenseType => {
            const allocation = poolData.licenseAllocations.find(
              a => a.licenseType === licenseType.name
            );
            if (allocation && allocation.allocated > 0) {
              return {
                ...licenseType,
                total: licenseType.total - allocation.allocated
              };
            }
            return licenseType;
          })
        };
      }
      return pool;
    }));
    
    // Update users' license pool assignments
    const selectedUserIds = poolData.users
      .filter(item => !('userCount' in item))
      .map(user => user.id);
    
    // For groups, get all member IDs
    const groupUserIds: string[] = [];
    poolData.users
      .filter(item => 'userCount' in item)
      .forEach(group => {
        const team = mockTeams.find(team => team.name === group.name);
        if (team) {
          groupUserIds.push(...team.memberIds);
        }
      });

    const allUserIds = [...selectedUserIds, ...groupUserIds];
    
    setUsers(prevUsers => 
      prevUsers.map(user => 
        allUserIds.includes(user.id) 
          ? { ...user, licensePool: poolData.name }
          : user
      )
    );
  };

  // Helper function to get color for license type
  const getColorForLicenseType = (licenseType: string) => {
    switch (licenseType) {
      case 'Enterprise': return 'bg-[color:var(--color-success)]';
      case 'AI Readiness': return 'bg-[color:var(--color-brand)]';
      case 'AI Growth': return 'bg-[color:var(--color-warning)]';
      default: return 'bg-[color:var(--color-muted-foreground)]';
    }
  };

  // Helper function to get progress color based on utilization percentage
  const getProgressColor = (utilizationPercentage: number) => {
    return 'bg-[color:var(--color-brand)]'; // Always use brand primary color
  };

  // Helper function to extract name from email
  const extractNameFromEmail = (email: string): string => {
    const localPart = email.split('@')[0];
    // Convert dots and underscores to spaces, then capitalize each word
    return localPart
      .replace(/[._]/g, ' ')
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  };

  // Function to create dummy users from invitation data
  const handleCreateUsersFromInvitation = (inviteData: {
    emails: string[];
    licensePool: string;
    licenseType: string;
    groups: string[];
    language: string;
    customMessage: string;
  }) => {
    const newUsers: User[] = inviteData.emails
      .filter(email => email.trim() !== '')
      .map(email => {
        const name = extractNameFromEmail(email);
        const initials = name.split(' ').map(n => n.charAt(0)).join('').substring(0, 2);
        
        return {
          id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          name: name,
          email: email.trim(),
          status: 'Active' as const,
          groups: inviteData.groups,
          joinedDate: new Date().toLocaleDateString('en-US', { month: 'numeric', day: 'numeric', year: 'numeric' }),
          licensePool: inviteData.licensePool,
          licenseType: inviteData.licenseType as 'Enterprise' | 'AI Readiness' | 'AI Growth',
          addOns: [],
          avatar: initials,
          hasGroupAdmin: false,
          isAdmin: false,
          department: 'General'
        };
      });

    // Add new users to existing users
    setUsers(prevUsers => [...prevUsers, ...newUsers]);
    
    // Show success toast for user invitation
    const userCount = newUsers.length;
    showSuccessToast(
      'Users invited successfully',
      `${userCount} user${userCount > 1 ? 's have' : ' has'} been invited and added to your organization.`
    );
    
    // Update license pool usage
    setTimeout(() => updateLicensePoolUsage(), 0);
  };

  // Update license pool usage based on user assignments
  const updateLicensePoolUsage = () => {
    setLicensePools(prev => prev.map(pool => {
      const poolUsers = users.filter(user => user.licensePool === pool.name);
      return {
        ...pool,
        licenseTypes: pool.licenseTypes.map(licenseType => {
          const usersWithLicense = poolUsers.filter(user => 
            user.licenseType === licenseType.name
          );
          return {
            ...licenseType,
            used: usersWithLicense.length
          };
        }),
        totalGroups: poolUsers.length
      };
    }));
  };

  const handleManageUsers = (licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth') => {
    setUserFilter(licenseType);
    setCurrentView('users');
  };

  const handleNavigateToUsers = (filter: 'Enterprise' | 'AI Readiness' | 'AI Growth' | 'All') => {
    setUserFilter(filter);
    setCurrentView('users');
  };

  const handleNavigateToLicenses = () => {
    setCurrentView('licenses');
  };

  const handleNavigateToOverview = () => {
    setCurrentView('overview');
  };

  const handleNavigateToUserAdoptionFunnel = () => {
    setCurrentView('user-adoption-funnel');
  };

  const handleNavigateToManageGroups = () => {
    setCurrentView('manage-groups');
  };

  const handleNavigateToLicenseRequests = () => {
    setCurrentView('license-requests');
  };

  const handleNavigateToLicenseAssignment = () => {
    setCurrentView('licenses');
    setCurrentTab('license-assignment');
  };

  const handleNavigateToAssignments = () => {
    setCurrentView('assignments');
  };

  const handleNavigateToAutoAssignRules = () => {
    setCurrentView('auto-assign-rules');
  };

  const handleNavigateToManageAutoAssignment = () => {
    setCurrentView('manage-auto-assignment');
  };

  const handleBackFromManageAutoAssignment = () => {
    setCurrentView('license-requests');
  };

  const handleNavigateToAllCourses = () => {
    setCurrentView('all-courses');
  };

  const handleNavigateToCustomCourses = () => {
    setCurrentView('custom-courses');
  };

  const handleNavigateToCreateCourse = () => {
    setCurrentView('create-course');
  };

  const handleNavigateToImportedCourses = () => {
    setCurrentView('imported-courses');
  };

  const handleNavigateToAllLearningPaths = () => {
    setCurrentView('all-learning-paths');
  };

  // Handler to open universal assignment modal
  const handleOpenAssignmentModal = (contentType: 'Course' | 'Path' | 'Lab' | 'Assessment' | 'Badge') => {
    setUniversalAssignmentModal({
      isOpen: true,
      contentType
    });
  };

  // Handler to close universal assignment modal
  const handleCloseAssignmentModal = () => {
    setUniversalAssignmentModal({
      isOpen: false,
      contentType: 'Course'
    });
  };

  const handleNavigateToAllAssessment = () => {
    setCurrentView('all-assessment');
  };

  const handleNavigateToBilling = () => {
    setCurrentView('billing');
  };

  const handleNavigateToAddContentToLearningPath = (pathData: {
    name: string;
    description: string;
    privacyType: 'public' | 'private';
  }) => {
    setLearningPathData(pathData);
    setCurrentView('add-content-to-learning-path');
  };

  const handleBackFromAddContentToLearningPath = () => {
    setCurrentView('all-learning-paths');
    setLearningPathData(null);
  };

  const handleDoneAddingContent = () => {
    // In a real app, this would save the learning path and redirect
    setCurrentView('all-learning-paths');
    setLearningPathData(null);
  };

  const handleBackFromCreateCourse = () => {
    setCurrentView('custom-courses');
  };

  const handleNavigateToCourseDetail = (courseId: string, courseName: string) => {
    setSelectedCourseId(courseId);
    setSelectedCourseName(courseName);
    setCourseDetailOrigin(currentView as 'assignments' | 'all-courses' | 'custom-courses');
    setCurrentView('course-detail');
  };

  const handleBackFromCourseDetail = () => {
    setCurrentView(courseDetailOrigin);
    setSelectedCourseId('');
    setSelectedCourseName('');
    setCourseDetailOrigin('assignments'); // Reset to default
  };

  const handleGroupClick = (groupName: string) => {
    setSelectedGroupName(groupName);
    setCurrentView('group-detail');
  };

  const handleUserClick = (userId: string) => {
    setSelectedUserId(userId);
    setCurrentView('user-detail');
  };

  const handleBackFromUserDetail = () => {
    // Go back to the previous view based on current context
    // This is a simplified approach - in a real app you might want to track navigation history
    setCurrentView('users');
    setSelectedUserId('');
  };

  const handleBackToGroups = () => {
    setCurrentView('manage-groups');
    setSelectedGroupName('');
  };

  const handleLicenseRequestStatusUpdate = (requestId: string, status: 'approved' | 'rejected') => {
    // In a real app, this would update the request status in the backend
    // and potentially create/assign licenses for approved requests
    console.log(`License request ${requestId} ${status}`);
  };

  return (
    <div className="h-screen flex flex-col bg-[color:var(--color-background)]">
      {currentView !== 'create-course' && currentView !== 'add-content-to-learning-path' && <Header />}
      
      <div className="flex flex-1 overflow-hidden">
        {currentView !== 'create-course' && currentView !== 'add-content-to-learning-path' && currentView !== 'user-detail' && (
          <Sidebar 
            currentView={currentView as any}
            onNavigateToUsers={handleNavigateToUsers}
            onNavigateToLicenses={handleNavigateToLicenses}
            onNavigateToOverview={handleNavigateToOverview}
            onNavigateToUserAdoptionFunnel={handleNavigateToUserAdoptionFunnel}
            onNavigateToManageGroups={handleNavigateToManageGroups}
            onNavigateToLicenseRequests={handleNavigateToLicenseRequests}
            onNavigateToAssignments={handleNavigateToAssignments}
            onNavigateToAutoAssignRules={handleNavigateToAutoAssignRules}
            onNavigateToAllCourses={handleNavigateToAllCourses}
            onNavigateToCustomCourses={handleNavigateToCustomCourses}
            onNavigateToImportedCourses={handleNavigateToImportedCourses}
            onNavigateToAllLearningPaths={handleNavigateToAllLearningPaths}
            onNavigateToAllAssessment={handleNavigateToAllAssessment}
            onNavigateToBilling={handleNavigateToBilling}
            onNavigateToRolesPermissions={() => setCurrentView('roles-permissions')}
            totalUsers={users.length}
            licensedUsers={licenseStats.totalAssigned}
          />
        )}
        
        <main className={`flex-1 overflow-y-auto bg-[color:var(--color-background)] ${currentView === 'create-course' || currentView === 'add-content-to-learning-path' || currentView === 'user-detail' ? 'w-full' : 'm-[0px]'}`}>
          {currentView === 'overview' ? (
            <Overview 
              onNavigateToManageUsers={() => handleNavigateToUsers('All')}
              totalLicenses={effectiveLicenseStats.totalLicenses}
              availableLicenses={effectiveLicenseStats.totalLicenses - effectiveLicenseStats.totalAssigned}
              usedLicenses={effectiveLicenseStats.totalAssigned}
              onNavigateToManageLicenses={handleNavigateToLicenses}
              totalAddOnsAvailable={(() => { const s = getTotalAddOnSeats(effectiveAddOnInventory); return s.totalRemaining; })()}
              totalAddOnsPurchased={getTotalAddOnSeats(effectiveAddOnInventory).totalPurchased}
              licenseBreakdown={[
                { 
                  type: 'Enterprise', 
                  available: effectiveLicenseStats.stats['Enterprise'].available,
                  addOns: effectiveAddOnInventory
                    .filter(a => a.forLicense === 'Enterprise')
                    .map(a => ({ 
                      name: a.type, 
                      activated: a.activated,
                      purchased: a.purchased,
                      available: a.purchased - a.activated,
                      status: getAddOnStatus(a.activated, a.purchased)
                    }))
                },
                { 
                  type: 'AI Readiness', 
                  available: effectiveLicenseStats.stats['AI Readiness'].available,
                  addOns: effectiveAddOnInventory
                    .filter(a => a.forLicense === 'AI Readiness')
                    .map(a => ({ 
                      name: a.type, 
                      activated: a.activated,
                      purchased: a.purchased,
                      available: a.purchased - a.activated,
                      status: getAddOnStatus(a.activated, a.purchased)
                    }))
                },
                { 
                  type: 'AI Growth', 
                  available: effectiveLicenseStats.stats['AI Growth'].available,
                  addOns: effectiveAddOnInventory
                    .filter(a => a.forLicense === 'AI Growth')
                    .map(a => ({ 
                      name: a.type, 
                      activated: a.activated,
                      purchased: a.purchased,
                      available: a.purchased - a.activated,
                      status: getAddOnStatus(a.activated, a.purchased)
                    }))
                }
              ]}
            />
          ) : currentView === 'licenses' ? (
            <div className="max-w-7xl ml-[16px] mr-auto space-y-6 px-[24px] py-[21px]">
              {/* Page Header */}
              <div className="space-y-2">
                <h1 className="font-[family:var(--font-family-bold)] text-[length:var(--text-2xl)] text-[color:var(--color-foreground)] leading-[38.4px]">Licenses</h1>
                <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)] leading-[25.2px]">
                  Get an overview of your licenses and distribute them across different departments or teams using license pools.{" "}
                  <a href="#" className="underline">Learn more</a>
                </p>
              </div>

              {/* Quick Actions */}
              <div className="flex items-center gap-2">
                <button 
                  onClick={handleNavigateToUserAdoptionFunnel}
                  className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-3 py-[8.5px] rounded flex items-center gap-1 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[18.2px] hover:bg-[color:var(--color-brand-hover)] transition-colors text-left"
                >
                  <BarChart3 className="w-4 h-4 rotate-[270deg]" />
                  View user adoption
                </button>
                <button className="border border-[color:var(--color-brand)] text-[color:var(--color-brand)] px-3 py-[8.5px] rounded flex items-center gap-1 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[18.2px] hover:bg-[color:var(--color-brand-light)] transition-colors text-left">
                  <HelpCircle className="w-4 h-4" />
                  Contact help
                </button>
              </div>

              {/* Tabs */}
              <div className="border-b border-[color:var(--color-border)]">
                <nav className="flex gap-4">
                  <button
                    onClick={() => setCurrentTab('overview')}
                    className={`px-1 py-2 border-b-2 font-[family:var(--font-family-bold)] text-[length:var(--text-base)] leading-[19.2px] transition-colors ${
                      currentTab === 'overview' 
                        ? 'border-[color:var(--color-foreground)] text-[color:var(--color-foreground)]' 
                        : 'border-transparent text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)]'
                    }`}
                  >
                    License overview
                  </button>
                  <button
                    onClick={() => setCurrentTab('pools')}
                    className={`px-1 py-2 border-b-2 font-[family:var(--font-family-bold)] text-[length:var(--text-base)] leading-[19.2px] transition-colors ${
                      currentTab === 'pools' 
                        ? 'border-[color:var(--color-foreground)] text-[color:var(--color-foreground)]' 
                        : 'border-transparent text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)]'
                    }`}
                  >
                    License pools
                  </button>
                  <button
                    onClick={() => setCurrentTab('license-assignment')}
                    className={`px-1 py-2 border-b-2 font-[family:var(--font-family-bold)] text-[length:var(--text-base)] leading-[19.2px] transition-colors ${
                      currentTab === 'license-assignment' 
                        ? 'border-[color:var(--color-foreground)] text-[color:var(--color-foreground)]' 
                        : 'border-transparent text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)]'
                    }`}
                  >
                    License assignment
                  </button>
                </nav>
              </div>

              {/* Tab Content */}
              {currentTab === 'overview' ? (
                <>
                  {/* Stats Cards */}
                  <div className="flex gap-[17px]">
                    <StatsCard
                      value={effectiveLicenseStats.totalLicenses.toLocaleString()}
                      label="Total licenses purchased"
                    />
                    <StatsCard
                      value={effectiveLicenseStats.totalAssigned.toLocaleString()}
                      label="Active licenses"
                    />
                    <StatsCard
                      value={`${effectiveLicenseStats.averageUtilization}%`}
                      label="Average utilization"
                    />
                  </div>

                  {/* Current Licenses Section */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between px-[0px] py-[16px] mt-[32px] mr-[0px] mb-[0px] ml-[0px]">
                      <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-xl)] text-[color:var(--color-foreground)] leading-[24px]">Licenses & Add ons</h2>
                      <a 
                        href="#" 
                        className="flex items-center gap-1 text-[color:var(--color-brand)] font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[18.2px] hover:underline transition-all"
                      >
                        About licenses
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                    
                    <div className="space-y-4">
                      <LicenseCardWithAddOns
                        type="Enterprise"
                        used={effectiveLicenseStats.stats['Enterprise'].assigned}
                        total={effectiveLicenseStats.stats['Enterprise'].total}
                        available={effectiveLicenseStats.stats['Enterprise'].available}
                        renewalDate="Mar 15, 2028"
                        utilizationPercentage={Math.round((effectiveLicenseStats.stats['Enterprise'].assigned / effectiveLicenseStats.stats['Enterprise'].total) * 100)}
                        progressColor={getProgressColor(Math.round((effectiveLicenseStats.stats['Enterprise'].assigned / effectiveLicenseStats.stats['Enterprise'].total) * 100))}
                        onManageUsers={handleManageUsers}
                        addOnInventory={effectiveAddOnInventory}
                        onNavigateToBilling={handleNavigateToBilling}
                      />

                      <LicenseCardWithAddOns
                        type="AI Readiness"
                        used={effectiveLicenseStats.stats['AI Readiness'].assigned}
                        total={effectiveLicenseStats.stats['AI Readiness'].total}
                        available={effectiveLicenseStats.stats['AI Readiness'].available}
                        renewalDate="Mar 15, 2028"
                        utilizationPercentage={Math.round((effectiveLicenseStats.stats['AI Readiness'].assigned / effectiveLicenseStats.stats['AI Readiness'].total) * 100)}
                        progressColor={getProgressColor(Math.round((effectiveLicenseStats.stats['AI Readiness'].assigned / effectiveLicenseStats.stats['AI Readiness'].total) * 100))}
                        onManageUsers={handleManageUsers}
                        addOnInventory={effectiveAddOnInventory}
                        onNavigateToBilling={handleNavigateToBilling}
                      />

                      <LicenseCardWithAddOns
                        type="AI Growth"
                        used={effectiveLicenseStats.stats['AI Growth'].assigned}
                        total={effectiveLicenseStats.stats['AI Growth'].total}
                        available={effectiveLicenseStats.stats['AI Growth'].available}
                        renewalDate="Mar 15, 2028"
                        utilizationPercentage={Math.round((effectiveLicenseStats.stats['AI Growth'].assigned / effectiveLicenseStats.stats['AI Growth'].total) * 100)}
                        progressColor={getProgressColor(Math.round((effectiveLicenseStats.stats['AI Growth'].assigned / effectiveLicenseStats.stats['AI Growth'].total) * 100))}
                        onManageUsers={handleManageUsers}
                        addOnInventory={effectiveAddOnInventory}
                        onNavigateToBilling={handleNavigateToBilling}
                      />
                    </div>
                  </div>

                  {/* Other Licenses Section */}
                  <div className="space-y-4">
                    <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-xl)] text-[color:var(--color-foreground)] leading-[24px] mt-[0px] mr-[0px] mb-[32px] ml-[0px]">Other licenses</h2>
                    
                    <div className="space-y-4">
                      <OtherLicenseCard
                        title="AI creator pack"
                        description="Build org-wide AI fluency fast with 50 curated courses + AI Assistant to accelerate learning."
                        learnMoreLink="#"
                        isTopPick={true}
                      />
                      
                      <OtherLicenseCard
                        title="AI Productivity pack"
                        description="Enable team-based learning with shared progress tracking and collaborative projects."
                        learnMoreLink="#"
                      />
                    </div>
                  </div>
                </>
              ) : currentTab === 'pools' ? (
                <LicensePools 
                  pools={licensePools}
                  onCreatePool={handleCreateLicensePool}
                  onAllocateLicenses={handleAllocateLicenses}
                  addOnInventory={effectiveAddOnInventory}
                  scenarioLicenseStats={effectiveLicenseStats.stats}
                />
              ) : currentTab === 'license-assignment' ? (
                <LicenseAssignment 
                  onUpdateAssignmentRules={(rules) => console.log('Assignment rules updated:', rules)}
                />
              ) : null}
            </div>
          ) : currentView === 'users' ? (
            <ManageUsers 
              initialLicenseFilter={userFilter}
              users={users}
              onUpdateUserLicense={handleUpdateUserLicense}
              onBulkUpdateUserLicenses={handleBulkUpdateUserLicenses}
              onUpdateUserLicensePool={handleUpdateUserLicensePool}
              onOpenInviteModal={() => setIsInviteModalOpen(true)}
              onUserClick={handleUserClick}
              licenseStats={licenseStats}
            />
          ) : currentView === 'user-detail' ? (
            (() => {
              const selectedUser = users.find(user => user.id === selectedUserId);
              return selectedUser ? (
                <UserDetail
                  user={selectedUser}
                  onBack={handleBackFromUserDetail}
                  onUpdateUserLicense={handleUpdateUserLicense}
                />
              ) : null;
            })()
          ) : currentView === 'user-adoption-funnel' ? (
            <UserAdoptionFunnel />
          ) : currentView === 'manage-groups' ? (
            <ManageGroups 
              onGroupClick={handleGroupClick}
              onUserClick={handleUserClick}
            />
          ) : currentView === 'license-requests' ? (
            <LicenseRequestsPage 
              onUpdateRequestStatus={handleLicenseRequestStatusUpdate}
              onUserClick={handleUserClick}
              onNavigateToManageLicenses={handleNavigateToManageAutoAssignment}
            />
          ) : currentView === 'group-detail' ? (
            <GroupDetail 
              groupName={selectedGroupName} 
              onBack={handleBackToGroups}
              allUsers={users}
              onUpdateUserLicense={handleUpdateUserLicense}
              onUpdateUserLicensePool={handleUpdateUserLicensePool}
              onUserClick={handleUserClick}
            />
          ) : currentView === 'assignments' ? (
            <Assignments 
              users={users}
              userAssignments={userAssignments}
              onUpdateUserLicense={handleUpdateUserLicense}
              onBulkUpdateUserLicenses={handleBulkUpdateUserLicenses}
              onRemoveUsersFromAssignment={handleRemoveUsersFromAssignment}
              onAssignLicensesToUsers={handleAssignLicensesToUsers}
              onNavigateToCourseDetail={handleNavigateToCourseDetail}
              onAddAssignments={handleAddAssignments}
              onUserClick={handleUserClick}
              onOpenAssignmentModal={handleOpenAssignmentModal}
            />
          ) : currentView === 'course-detail' ? (
            <CourseDetail
              courseId={selectedCourseId}
              courseName={selectedCourseName}
              users={users}
              userAssignments={userAssignments}
              onBack={handleBackFromCourseDetail}
            />
          ) : currentView === 'auto-assign-rules' ? (
            <AutoAssignRulesPage 
              users={users}
              userAssignments={userAssignments}
              onAddAssignments={handleAddAssignments}
            />
          ) : currentView === 'manage-auto-assignment' ? (
            <ManageAutoAssignmentPage 
              users={users}
              userAssignments={userAssignments}
              onAddAssignments={handleAddAssignments}
              onBack={handleBackFromManageAutoAssignment}
            />
          ) : currentView === 'all-courses' ? (
            <AllCourses 
              users={users}
              userAssignments={userAssignments}
              onAddAssignments={handleAddAssignments}
              onNavigateToCourseDetail={handleNavigateToCourseDetail}
            />
          ) : currentView === 'custom-courses' ? (
            <CustomCourses 
              users={users}
              onAddAssignments={handleAddAssignments}
              onNavigateToCreateCourse={handleNavigateToCreateCourse}
              customCourses={customCourses}
              onCourseApprovalAction={handleCourseApprovalAction}
            />
          ) : currentView === 'create-course' ? (
            <CreateCourse 
              onBack={handleBackFromCreateCourse}
            />
          ) : currentView === 'imported-courses' ? (
            <ImportedCourses 
              importedCourses={importedCourses}
              onImportCourse={handleImportCourse}
              onBuyLicenses={handleBuyLicensesForImportedCourse}
            />
          ) : currentView === 'all-learning-paths' ? (
            <AllLearningPaths 
              users={users}
              onNavigateToAddContent={handleNavigateToAddContentToLearningPath}
              onAddAssignments={handleAddAssignments}
            />
          ) : currentView === 'all-assessment' ? (
            <AllAssessment 
              users={users}
            />
          ) : currentView === 'add-content-to-learning-path' ? (
            learningPathData && (
              <AddContentToLearningPath
                pathData={learningPathData}
                onBack={handleBackFromAddContentToLearningPath}
                onDone={handleDoneAddingContent}
              />
            )
          ) : currentView === 'billing' ? (
            <BillingPage 
              addOnInventory={addOnInventory}
              licenseStats={licenseStats}
            />
          ) : currentView === 'roles-permissions' ? (
            <div className="px-[0px] py-[32px]"><RolesPermissions /></div>
          ) : null}
        </main>
      </div>

      {/* Problem X-Ray Panel — floating overlay on Overview, License Overview, and License Pools */}
      {stakeholderPageKey && (
        <StakeholderContextPanel
          scenario={scenario}
          onScenarioChange={setScenario}
          currentPage={stakeholderPageKey}
        />
      )}

      {/* Invite Users Modal */}
      <InviteUsersModal 
        isOpen={isInviteModalOpen} 
        onClose={() => setIsInviteModalOpen(false)}
        onInviteUsers={handleCreateUsersFromInvitation}
      />

      {/* Universal Assignment Modal */}
      <UniversalAssignmentModal
        isOpen={universalAssignmentModal.isOpen}
        onClose={handleCloseAssignmentModal}
        users={users}
        contentType={universalAssignmentModal.contentType}
        onAddAssignments={handleAddAssignments}
        onUpdateUserLicense={handleUpdateUserLicense}
        onBulkUpdateUserLicenses={handleBulkUpdateUserLicenses}
        showSuccessToast={showBottomLeftToast}
      />

      {/* Bottom Left Toast for Assignment Modal */}
      <BottomLeftToast
        title={bottomLeftToast.title}
        description={bottomLeftToast.description}
        isVisible={bottomLeftToast.isVisible}
        onClose={closeBottomLeftToast}
      />

      {/* Custom Toast Manager */}
      <ToastManager 
        toasts={toasts} 
        onCloseToast={closeToast} 
      />

      {/* Toast Notifications */}
      <Toaster 
        position="top-right"
        richColors
        closeButton
      />
    </div>
  );
}
// Force clean recompilation