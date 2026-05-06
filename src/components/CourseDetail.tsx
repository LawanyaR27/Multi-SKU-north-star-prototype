import image_81702bf7648c5cc9b7551def1f99c3b8853fcd21 from 'figma:asset/81702bf7648c5cc9b7551def1f99c3b8853fcd21.png';
import image_0f466daa48f2c0dc5dda551a367235e135ed3b83 from 'figma:asset/0f466daa48f2c0dc5dda551a367235e135ed3b83.png';
import { useState, useMemo } from "react";
import { ArrowLeft, Search, Filter, Download, Share2, MoreHorizontal, ChevronDown, Users, MessageSquare, UserMinus, Bell, CreditCard } from "lucide-react";
import exampleImage from 'figma:asset/11a9512705585fff2a94923f385d85732ce75b29.png';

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

interface CourseActivity {
  userId: string;
  minsWatched: number;
  lastActivity: string;
  currentStatus: 'completed' | 'in_progress' | 'not_started' | 'access_lost';
  assignedBy: string;
  progressPercentage: number;
}

interface CourseDetailProps {
  courseId: string;
  courseName: string;
  users: User[];
  userAssignments: UserAssignment[];
  onBack: () => void;
}

export function CourseDetail({ courseId, courseName, users, userAssignments, onBack }: CourseDetailProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [durationFilter, setDurationFilter] = useState<'Last 30 days' | 'All time'>('Last 30 days');
  const [userFilter, setUserFilter] = useState<'All users'>('All users');
  const [enrollmentFilter, setEnrollmentFilter] = useState<'All enrollment types' | 'Self-enrolled' | 'Assigned' | 'Assigned by me' | 'Assigned by Lawanya Ramachandran'>('All enrollment types');
  const [sortBy, setSortBy] = useState<'Most mins watched' | 'Least mins watched' | 'Recent activity'>('Most mins watched');
  
  const [openShareDropdown, setOpenShareDropdown] = useState(false);
  const [openMoreDropdown, setOpenMoreDropdown] = useState(false);
  const [openDurationDropdown, setOpenDurationDropdown] = useState(false);
  const [openUserDropdown, setOpenUserDropdown] = useState(false);
  const [openEnrollmentDropdown, setOpenEnrollmentDropdown] = useState(false);
  const [openSortDropdown, setOpenSortDropdown] = useState(false);
  const [openUserActionDropdown, setOpenUserActionDropdown] = useState<string | null>(null);

  // Get course access requirements from assignments data
  const courseAccessTypes = useMemo(() => {
    // Mock data based on course ID - in real app this would come from course data
    const courseRequirements: { [key: string]: string[] } = {
      '1': ['Enterprise'],
      '2': ['Enterprise', 'AI Readiness'],
      '3': ['Enterprise'],
      '4': ['AI Readiness', 'AI Growth'],
      '5': ['Enterprise'],
      // Add more as needed
    };
    return courseRequirements[courseId] || ['Enterprise'];
  }, [courseId]);

  // Helper function to check if user has compatible license
  const hasCompatibleLicense = (userLicenseType: string | null, requiredLicenses: string[]) => {
    if (!userLicenseType) return false;
    return requiredLicenses.includes(userLicenseType);
  };

  // Stable mock course activity data - generated once and memoized
  const mockCourseActivities = useMemo<CourseActivity[]>(() => {
    // Get users assigned to this course to generate stable mock data
    const assignedUserIds = userAssignments
      .filter(assignment => assignment.assignmentId === courseId)
      .map(assignment => assignment.userId);

    // Generate stable mock data based on user IDs
    return assignedUserIds.map((userId, index) => {
      // Use user ID to generate consistent random values
      const seed = userId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
      const minsWatched = Math.floor((Math.sin(seed + index) + 1) * 60); // 0-120 mins, stable based on userId
      const statusRandom = (Math.sin(seed * 2 + index) + 1) / 2; // 0-1, stable
      const progressRandom = (Math.sin(seed * 3 + index) + 1) / 2; // 0-1, stable for progress
      
      // Get user to check license compatibility
      const user = users.find(u => u.id === userId);
      const userHasAccess = user ? hasCompatibleLicense(user.licenseType, courseAccessTypes) : false;
      
      let currentStatus: 'completed' | 'in_progress' | 'not_started' | 'access_lost';
      let progressPercentage: number;
      
      // If user doesn't have compatible license, they lose access
      if (!userHasAccess) {
        currentStatus = 'access_lost';
        progressPercentage = Math.floor(progressRandom * 70) + 10; // 10-80% for access lost users (they had some progress before losing access)
      } else if (statusRandom > 0.7) {
        currentStatus = 'completed';
        progressPercentage = 100;
      } else if (statusRandom > 0.4) {
        currentStatus = 'in_progress';
        progressPercentage = Math.floor(progressRandom * 80) + 10; // 10-90% for in progress
      } else {
        currentStatus = 'not_started';
        progressPercentage = 0;
      }
      
      return {
        userId,
        minsWatched,
        lastActivity: '17 days ago',
        currentStatus,
        assignedBy: 'Lavarnya Ramachandran',
        progressPercentage
      };
    });
  }, [courseId, userAssignments, users, courseAccessTypes]);

  // Get assigned users for this course - memoized to prevent unnecessary recalculation
  const assignedUsers = useMemo(() => {
    return userAssignments
      .filter(assignment => assignment.assignmentId === courseId)
      .map(assignment => {
        const user = users.find(u => u.id === assignment.userId);
        const activity = mockCourseActivities.find(a => a.userId === assignment.userId) || {
          userId: assignment.userId,
          minsWatched: 0,
          lastActivity: '17 days ago',
          currentStatus: 'not_started' as const,
          assignedBy: assignment.assignedBy,
          progressPercentage: 0
        };

        return {
          user,
          assignment,
          activity
        };
      })
      .filter(item => item.user);
  }, [courseId, userAssignments, users, mockCourseActivities]);

  // Filter and sort data - memoized for performance
  const filteredAndSortedUsers = useMemo(() => {
    return assignedUsers
      .filter(item => {
        if (!item.user) return false;
        const matchesSearch = item.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             item.user.email.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'Most mins watched') {
          return b.activity.minsWatched - a.activity.minsWatched;
        } else if (sortBy === 'Least mins watched') {
          return a.activity.minsWatched - b.activity.minsWatched;
        }
        return 0; // Recent activity would need proper date sorting
      });
  }, [assignedUsers, searchTerm, sortBy]);

  const handleClearFilters = () => {
    setSearchTerm('');
    setDurationFilter('Last 30 days');
    setUserFilter('All users');
    setEnrollmentFilter('All enrollment types');
    setSortBy('Most mins watched');
  };

  const handleExport = () => {
    // Mock export functionality
    console.log('Exporting course data...');
  };

  const handleUnassignUser = (userId: string) => {
    console.log(`Unassigning user ${userId} from course ${courseId}`);
    // In a real app, this would call an API to unassign the user
    setOpenUserActionDropdown(null);
  };

  const handleSendReminder = (userId: string) => {
    console.log(`Sending reminder to user ${userId} for course ${courseId}`);
    // In a real app, this would call an API to send a reminder
    setOpenUserActionDropdown(null);
  };

  const handleChangeLicense = (userId: string) => {
    console.log(`Opening license change modal for user ${userId}`);
    // In a real app, this would open a license change modal
    setOpenUserActionDropdown(null);
  };

  const handleUserActionClick = (userId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    setOpenUserActionDropdown(openUserActionDropdown === userId ? null : userId);
  };

  const getStatusDisplay = (status: string, progressPercentage: number) => {
    switch (status) {
      case 'completed':
        return <span className="text-[color:var(--color-success-dark)]">100% completed</span>;
      case 'in_progress':
        return <span className="text-[color:var(--color-warning)]">{progressPercentage}% completed</span>;
      case 'not_started':
        return <span className="text-[color:var(--color-muted-foreground)]">0% completed</span>;
      case 'access_lost':
        return (
          <div className="space-y-1">
            <span className="text-[color:var(--color-destructive)]">Access lost due to license change</span>
            <div className="text-[color:var(--color-muted-foreground)] text-[length:var(--text-xs)]">{progressPercentage}% completed before access lost</div>
          </div>
        );
      default:
        return <span className="text-[color:var(--color-muted-foreground)]">0% completed</span>;
    }
  };

  // Get license badge color - using blue consistently
  const getLicenseBadgeColor = (licenseType: string) => {
    // Using blue color consistently for all license types
    return 'bg-[color:var(--color-info-light)] text-[color:var(--color-info)] border-[color:var(--color-info)]';
  };

  const totalUsers = assignedUsers.length;
  const enrolledUsers = assignedUsers.filter(item => item.activity.currentStatus !== 'not_started').length;
  const assignedUsersCount = totalUsers;

  return (
    <div className="max-w-7xl ml-[24px] space-y-6 px-[24px] py-[21px]">
      {/* Header with Back Button */}
      <div className="flex items-center gap-4">
        <button
          onClick={onBack}
          className="p-2 hover:bg-[color:var(--color-surface)] rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-[color:var(--color-muted-foreground)]" />
        </button>
        <div className="text-[color:var(--color-muted-foreground)] font-[family:var(--font-family-regular)] text-[length:var(--text-sm)]">
          Data updated 3:30 AM
        </div>
      </div>

      {/* Course Header */}
      <div className="flex items-start gap-6">
        {/* Course Thumbnail */}
        <div className="w-64 h-36 rounded-lg overflow-hidden flex-shrink-0">
          <img 
            src={image_81702bf7648c5cc9b7551def1f99c3b8853fcd21} 
            alt={courseName}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Course Info */}
        <div className="flex-1 space-y-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="font-[family:var(--font-family-bold)] text-[length:var(--text-4xl)] text-[color:var(--color-foreground)] leading-[28.8px]">
                {courseName || '100 Days of Code: The Complete Python Pro Bootcamp'}
              </h1>
              {/* License Requirements Ribbons */}
              <div className="flex gap-2">
                {courseAccessTypes.map((licenseType) => (
                  <span 
                    key={licenseType}
                    className={`px-3 py-1 rounded-full text-[length:var(--text-xs)] font-[family:var(--font-family-bold)] border ${getLicenseBadgeColor(licenseType)}`}
                  >
                    {licenseType}
                  </span>
                ))}
              </div>
            </div>
            <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)] leading-[22.4px]">
              Created by Dr. Angela Yu, Developer and Lead Instructor | 58.5 total hours
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            {/* Share Button */}
            <div className="relative">
              <button
                onClick={() => setOpenShareDropdown(!openShareDropdown)}
                className="flex items-center gap-2 px-4 py-2 border border-[color:var(--color-border-strong)] rounded-lg bg-[color:var(--color-card)] hover:bg-[color:var(--color-surface)] transition-colors font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]"
              >
                <Share2 className="w-4 h-4" />
                Share
              </button>
              
              {openShareDropdown && (
                <div className="absolute top-full left-0 mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-20 min-w-[180px]">
                  <button className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2">
                    <Share2 className="w-4 h-4" />
                    Share to MS Teams
                  </button>
                  <button className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    Share to Slack
                  </button>
                  <button className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2">
                    <Share2 className="w-4 h-4" />
                    Share to workspace
                  </button>
                </div>
              )}
            </div>

            {/* More Options Button */}
            <div className="relative">
              <button
                onClick={() => setOpenMoreDropdown(!openMoreDropdown)}
                className="p-2 border border-[color:var(--color-border-strong)] rounded-lg bg-[color:var(--color-card)] hover:bg-[color:var(--color-surface)] transition-colors"
              >
                <MoreHorizontal className="w-4 h-4 text-[color:var(--color-foreground)]" />
              </button>
              
              {openMoreDropdown && (
                <div className="absolute top-full right-0 mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-20 min-w-[160px]">
                  <button className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors">
                    Edit course
                  </button>
                  <button className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors">
                    View analytics
                  </button>
                  <button className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-destructive)] hover:bg-[color:var(--color-surface)] transition-colors">
                    Remove course
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="flex items-center gap-4 flex-wrap">
        {/* Search */}
        <div className="relative flex-1 min-w-[300px] max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[color:var(--color-placeholder)]" />
          <input
            type="text"
            placeholder="Search by user name or email"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-[color:var(--color-border-strong)] rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-base)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)]"
          />
        </div>

        {/* Duration Filter */}
        <div className="relative">
          <button
            onClick={() => setOpenDurationDropdown(!openDurationDropdown)}
            className="flex items-center gap-2 px-4 py-2 bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] rounded-lg hover:bg-[color:var(--color-brand-hover)] transition-colors font-[family:var(--font-family-regular)] text-[length:var(--text-sm)]"
          >
            {durationFilter}
            <ChevronDown className="w-4 h-4" />
          </button>
          
          {openDurationDropdown && (
            <div className="absolute top-full left-0 mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-20 min-w-[140px]">
              <button 
                onClick={() => { setDurationFilter('Last 30 days'); setOpenDurationDropdown(false); }}
                className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors"
              >
                Last 30 days
              </button>
              <button 
                onClick={() => { setDurationFilter('All time'); setOpenDurationDropdown(false); }}
                className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors"
              >
                All time
              </button>
            </div>
          )}
        </div>

        {/* All Users Filter */}
        <div className="relative">
          <button
            onClick={() => setOpenUserDropdown(!openUserDropdown)}
            className="flex items-center gap-2 px-4 py-2 border border-[color:var(--color-border-strong)] rounded-lg bg-[color:var(--color-card)] hover:bg-[color:var(--color-surface)] transition-colors font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]"
          >
            {userFilter}
            <ChevronDown className="w-4 h-4" />
          </button>
          
          {openUserDropdown && (
            <div className="absolute top-full left-0 mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-20 min-w-[120px]">
              <button 
                onClick={() => { setUserFilter('All users'); setOpenUserDropdown(false); }}
                className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors"
              >
                All users
              </button>
            </div>
          )}
        </div>

        {/* Enrollment Types Filter */}
        <div className="relative">
          <button
            onClick={() => setOpenEnrollmentDropdown(!openEnrollmentDropdown)}
            className="flex items-center gap-2 px-4 py-2 border border-[color:var(--color-border-strong)] rounded-lg bg-[color:var(--color-card)] hover:bg-[color:var(--color-surface)] transition-colors font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]"
          >
            {enrollmentFilter}
            <ChevronDown className="w-4 h-4" />
          </button>
          
          {openEnrollmentDropdown && (
            <div className="absolute top-full left-0 mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-20 min-w-[200px]">
              {['All enrollment types', 'Self-enrolled', 'Assigned', 'Assigned by me', 'Assigned by Lawanya Ramachandran'].map((option) => (
                <button 
                  key={option}
                  onClick={() => { setEnrollmentFilter(option as any); setOpenEnrollmentDropdown(false); }}
                  className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors"
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Clear Filters */}
        <button
          onClick={handleClearFilters}
          className="px-4 py-2 text-[color:var(--color-brand)] hover:bg-[color:var(--color-surface)] transition-colors font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] rounded-lg"
        >
          Clear filters
        </button>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-6 text-[color:var(--color-muted-foreground)] font-[family:var(--font-family-regular)] text-[length:var(--text-sm)]">
        <span><strong>{totalUsers} of {totalUsers} users</strong></span>
        <span>0min watched on avg</span>
        <span><strong>{enrolledUsers} enrolled</strong></span>
        <span><strong>{assignedUsersCount} assigned users</strong></span>
      </div>

      {/* Table Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Sort Dropdown */}
          <div className="relative">
            <button
              onClick={() => setOpenSortDropdown(!openSortDropdown)}
              className="flex items-center gap-2 px-4 py-2 border border-[color:var(--color-border-strong)] rounded-lg bg-[color:var(--color-card)] hover:bg-[color:var(--color-surface)] transition-colors font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]"
            >
              {sortBy}
              <ChevronDown className="w-4 h-4" />
            </button>
            
            {openSortDropdown && (
              <div className="absolute top-full left-0 mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-20 min-w-[160px]">
                {['Most mins watched', 'Least mins watched', 'Recent activity'].map((option) => (
                  <button 
                    key={option}
                    onClick={() => { setSortBy(option as any); setOpenSortDropdown(false); }}
                    className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors"
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Export Button */}
        <button
          onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2 bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] rounded-lg hover:bg-[color:var(--color-brand-hover)] transition-colors font-[family:var(--font-family-bold)] text-[length:var(--text-sm)]"
        >
          Export
        </button>
      </div>

      {/* Users Table */}
      <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg overflow-hidden">
        {/* Table Header */}
        <div className="bg-[color:var(--color-surface)] border-b border-[color:var(--color-border-strong)] p-4">
          <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_40px] gap-4 items-center">
            <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">User</div>
            <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">Mins. watched</div>
            <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">Last activity</div>
            <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">Current status</div>
            <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">Assignment</div>
            <div></div>
          </div>
        </div>

        {/* Table Body */}
        <div className="divide-y divide-[color:var(--color-border-strong)]">
          {filteredAndSortedUsers.map((item) => (
            <div key={item.user!.id} className="p-4 hover:bg-[color:var(--color-surface)] transition-colors">
              <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_40px] gap-4 items-center">
                {/* User */}
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[color:var(--color-brand)] flex items-center justify-center">
                    <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] text-[color:var(--color-primary-foreground)]">
                      {item.user!.avatar}
                    </span>
                  </div>
                  <div>
                    <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">
                      {item.user!.name}
                    </div>
                    {/* User License Type */}
                    <div className="text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] leading-[16.8px] mt-1">
                      {item.user!.licenseType ? (
                        <span className={`px-2 py-0.5 rounded text-[length:var(--text-2xs)] font-[family:var(--font-family-bold)] border ${getLicenseBadgeColor(item.user!.licenseType)}`}>
                          {item.user!.licenseType}
                        </span>
                      ) : (
                        <span className="text-[color:var(--color-brand)]">No license</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Mins Watched */}
                <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">
                  {item.activity.minsWatched}min
                </div>

                {/* Last Activity */}
                <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">
                  {item.activity.lastActivity}
                </div>

                {/* Current Status */}
                <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] leading-[19.6px]">
                  {getStatusDisplay(item.activity.currentStatus, item.activity.progressPercentage)}
                </div>

                {/* Assignment */}
                <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">
                  by {item.activity.assignedBy}
                </div>

                {/* More Options */}
                <div className="flex items-center justify-center">
                  <div className="relative">
                    <button
                      onClick={(e) => handleUserActionClick(item.user!.id, e)}
                      className="p-2 hover:bg-[color:var(--color-accent)] rounded-lg transition-colors"
                    >
                      <MoreHorizontal className="w-4 h-4 text-[color:var(--color-muted-foreground)]" />
                    </button>
                    
                    {openUserActionDropdown === item.user!.id && (
                      <div className="absolute top-full right-0 mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-20 min-w-[160px]">
                        {/* Always show Unassign option */}
                        <button 
                          onClick={() => handleUnassignUser(item.user!.id)}
                          className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                        >
                          <UserMinus className="w-4 h-4" />
                          Unassign from learning
                        </button>
                        
                        {/* Conditional second option based on user status */}
                        {item.activity.currentStatus === 'access_lost' ? (
                          <button 
                            onClick={() => handleChangeLicense(item.user!.id)}
                            className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                          >
                            <CreditCard className="w-4 h-4" />
                            Change license
                          </button>
                        ) : (
                          <button 
                            onClick={() => handleSendReminder(item.user!.id)}
                            className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                          >
                            <Bell className="w-4 h-4" />
                            Send reminder
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="text-[color:var(--color-muted-foreground)] font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] leading-[19.6px]">
        Showing {filteredAndSortedUsers.length} of {totalUsers} users
      </div>
    </div>
  );
}