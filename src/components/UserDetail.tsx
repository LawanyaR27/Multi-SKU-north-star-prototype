import { useState } from "react";
import { ArrowLeft, MoreHorizontal, Users, Calendar, UserMinus, CreditCard, UserPlus, Heart, MessageSquare, Users as UsersIcon, Hash, FolderPlus, BarChart3 } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "./ui/dropdown-menu";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { ChangeLicenseModal } from "./ChangeLicenseModal";
import { CourseChangeLicenseModal } from "./CourseChangeLicenseModal";

// Define the course activity interface
interface CourseActivity {
  id: string;
  name: string;
  thumbnail: string;
  minsWatched: number;
  lastActivity: string;
  currentStatus: string;
  assignment: string | null;
  dueDate: string | null;
  hasLicenseIssue: boolean;
  type: string;
  isUnassigned?: boolean;
  unassignedBy?: string;
}

// Initial mock data for user activity
const initialMockUserActivity: CourseActivity[] = [
  {
    id: '1',
    name: '100 Days of Code: The Complete Python Pro Bootcamp',
    thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=60&h=60&fit=crop',
    minsWatched: 1,
    lastActivity: '5 days ago',
    currentStatus: '0% completed',
    assignment: 'by Lawanya Ramachandran',
    dueDate: null,
    hasLicenseIssue: false,
    type: 'course'
  },
  {
    id: '2',
    name: 'Motion Design with Figma: Animations, Motion Graphics, UX/UI',
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=60&h=60&fit=crop',
    minsWatched: 0,
    lastActivity: '75 days ago',
    currentStatus: 'Lost access due to license change',
    assignment: null,
    dueDate: null,
    hasLicenseIssue: true,
    type: 'course'
  },
  {
    id: '3',
    name: 'coffee roasting',
    thumbnail: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=60&h=60&fit=crop',
    minsWatched: 0,
    lastActivity: '282 days ago',
    currentStatus: '0% completed',
    assignment: 'by Lawanya Ramachandran',
    dueDate: null,
    hasLicenseIssue: false,
    type: 'course'
  },
  {
    id: '4',
    name: 'Hello 2025',
    thumbnail: 'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=60&h=60&fit=crop',
    minsWatched: 0,
    lastActivity: '282 days ago',
    currentStatus: '0% completed',
    assignment: 'by Lawanya Ramachandran',
    dueDate: 'February 16, 2025',
    hasLicenseIssue: false,
    type: 'course'
  },
  {
    id: '5',
    name: 'Photography Masterclass: Your Complete Guide to Photography',
    thumbnail: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=60&h=60&fit=crop',
    minsWatched: 0,
    lastActivity: '312 days ago',
    currentStatus: '0% completed',
    assignment: 'by Lawanya Ramachandran',
    dueDate: 'January 31, 2025',
    hasLicenseIssue: false,
    type: 'course'
  },
  {
    id: '6',
    name: 'How to Create an Online Course: The Official Udemy Course',
    thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=60&h=60&fit=crop',
    minsWatched: 0,
    lastActivity: '430 days ago',
    currentStatus: '0% completed',
    assignment: null,
    dueDate: null,
    hasLicenseIssue: false,
    type: 'course'
  }
];

interface User {
  id: string;
  name: string;
  email: string;
  status: 'Active' | 'Inactive';
  groups: string[];
  joinedDate: string;
  licensePool: string;
  licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null;
  avatar: string;
  hasGroupAdmin?: boolean;
  isAdmin?: boolean;
  department?: string;
}

interface UserDetailProps {
  user: User;
  onBack: () => void;
  onUpdateUserLicense: (userId: string, licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null) => void;
}

export function UserDetail({ user, onBack, onUpdateUserLicense }: UserDetailProps) {
  const [activeTab, setActiveTab] = useState('courses');
  const [isChangeLicenseModalOpen, setIsChangeLicenseModalOpen] = useState(false);
  const [isCourseChangeLicenseModalOpen, setIsCourseChangeLicenseModalOpen] = useState(false);
  const [selectedCourseForLicenseChange, setSelectedCourseForLicenseChange] = useState<CourseActivity | null>(null);
  const [sortBy, setSortBy] = useState('latest-activity');
  const [userActivity, setUserActivity] = useState<CourseActivity[]>(initialMockUserActivity);

  // Mock available license pools with available license counts
  const availableLicensePools = [
    {
      id: 'default',
      name: 'Default license pool',
      isDefault: true,
      availableLicenses: {
        'Enterprise': 100,
        'AI Readiness': 10,
        'AI Growth': 50
      }
    },
    {
      id: 'marketing',
      name: 'Marketing',
      isDefault: false,
      availableLicenses: {
        'Enterprise': 28,
        'AI Readiness': 28,
        'AI Growth': 0
      }
    },
    {
      id: 'engineering',
      name: 'Engineering',
      isDefault: false,
      availableLicenses: {
        'Enterprise': 45,
        'AI Readiness': 78,
        'AI Growth': 30
      }
    },
    {
      id: 'sales',
      name: 'Sales',
      isDefault: false,
      availableLicenses: {
        'Enterprise': 15,
        'AI Readiness': 5,
        'AI Growth': 25
      }
    }
  ];

  // Find the user's license pool
  const userLicensePool = availableLicensePools.find(pool => 
    pool.name === user.licensePool
  ) || availableLicensePools[0];

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n.charAt(0)).join('').substring(0, 2).toUpperCase();
  };

  const getRoleDisplay = () => {
    if (user.isAdmin) return 'Admin';
    if (user.hasGroupAdmin) return 'Group Admin';
    return 'Learner';
  };

  const getRoleBadgeVariant = () => {
    if (user.isAdmin) return 'default';
    if (user.hasGroupAdmin) return 'secondary';
    return 'outline';
  };

  const formatGroups = (groups: string[]) => {
    if (groups.length <= 2) {
      return groups.join(', ');
    }
    return `${groups.slice(0, 2).join(', ')}, +${groups.length - 2} more`;
  };

  const filteredActivity = userActivity.filter(item => {
    switch (activeTab) {
      case 'courses':
        return item.type === 'course';
      case 'learning-paths':
        return item.type === 'learning-path';
      case 'labs':
        return item.type === 'lab';
      case 'assessments':
        return item.type === 'assessment';
      case 'badges':
        return item.type === 'badge';
      default:
        return true;
    }
  });

  const getSortLabel = (sort: string) => {
    switch (sort) {
      case 'latest-activity': return 'Latest activity';
      case 'oldest-activity': return 'Oldest activity';
      case 'most-progress': return 'Most progress';
      case 'least-progress': return 'Least progress';
      case 'a-z': return 'A-Z';
      case 'z-a': return 'Z-A';
      default: return 'Latest activity';
    }
  };

  const handleUnassignCourse = (courseId: string) => {
    setUserActivity(prev => prev.map(course => {
      if (course.id === courseId) {
        return {
          ...course,
          isUnassigned: true,
          unassignedBy: 'Lawanya Ramachandran',
          assignment: null
        };
      }
      return course;
    }));
  };

  const handleOpenCourseChangeLicense = (course: CourseActivity) => {
    setSelectedCourseForLicenseChange(course);
    setIsCourseChangeLicenseModalOpen(true);
  };

  const handleCourseChangeLicense = (courseId: string, newLicenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null) => {
    // Update the user's license type
    onUpdateUserLicense(user.id, newLicenseType);
    
    // Update the course status if it was showing license issues
    setUserActivity(prev => prev.map(course => {
      if (course.id === courseId && course.hasLicenseIssue) {
        return {
          ...course,
          hasLicenseIssue: false,
          currentStatus: '0% completed'
        };
      }
      return course;
    }));
    
    setIsCourseChangeLicenseModalOpen(false);
    setSelectedCourseForLicenseChange(null);
  };

  return (
    <div className="max-w-7xl ml-[16px] mr-auto space-y-6 px-[24px] py-[21px]">
      {/* Header */}
      <div className="flex items-center gap-4 pb-4">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={onBack}
          className="h-8 w-8 p-0"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="font-[family:var(--font-family-bold)] text-[length:var(--text-2xl)] text-[color:var(--color-foreground)] leading-[38.4px]">
          User details
        </h1>
      </div>

      {/* User Information Card */}
      <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            {/* Avatar */}
            <Avatar className="w-12 h-12">
              <AvatarFallback className="bg-[color:var(--color-foreground)] text-[color:var(--color-background)] font-[family:var(--font-family-bold)] text-[length:var(--text-base)]">
                {getInitials(user.name)}
              </AvatarFallback>
            </Avatar>

            {/* User Info */}
            <div className="space-y-3">
              <div>
                <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-4xl)] text-[color:var(--color-foreground)] leading-[28.8px]">
                  {user.name}
                </h2>
                <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] mt-1">
                  {user.email}
                </p>
                {(user.isAdmin || user.hasGroupAdmin) && (
                  <div className="mt-2">
                    <Badge 
                      variant={getRoleBadgeVariant()}
                      className="font-[family:var(--font-family-bold)] text-[length:var(--text-xs)]"
                    >
                      {getRoleDisplay().toUpperCase()}
                    </Badge>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* More Options */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-8 w-8 p-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem>
                <Users className="w-4 h-4 mr-2" />
                Edit group membership
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setIsChangeLicenseModalOpen(true)}>
                <Calendar className="w-4 h-4 mr-2" />
                Change license
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* User Details Grid */}
        <div className="grid grid-cols-4 gap-8 mt-6 pt-6 border-t border-[color:var(--color-border-strong)]">
          <div>
            <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] block mb-1">
              Role
            </span>
            <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
              {getRoleDisplay()}
            </span>
          </div>
          <div>
            <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] block mb-1">
              Groups
            </span>
            <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
              {formatGroups(user.groups)}
            </span>
          </div>
          <div>
            <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] block mb-1">
              License pool
            </span>
            <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
              {user.licensePool}
            </span>
          </div>
          <div>
            <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] block mb-1">
              License type
            </span>
            <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
              {user.licenseType || 'None'}
            </span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="w-full">
        <div className="border-b border-[color:var(--color-border-strong)]">
          <nav className="flex gap-4">
            <button
              onClick={() => setActiveTab('courses')}
              className={`px-1 py-2 border-b-2 font-[family:var(--font-family-bold)] text-[length:var(--text-base)] leading-[19.2px] transition-colors ${
                activeTab === 'courses' 
                  ? 'border-[color:var(--color-foreground)] text-[color:var(--color-foreground)]' 
                  : 'border-transparent text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)]'
              }`}
            >
              Courses
            </button>
            <button
              onClick={() => setActiveTab('learning-paths')}
              className={`px-1 py-2 border-b-2 font-[family:var(--font-family-bold)] text-[length:var(--text-base)] leading-[19.2px] transition-colors ${
                activeTab === 'learning-paths' 
                  ? 'border-[color:var(--color-foreground)] text-[color:var(--color-foreground)]' 
                  : 'border-transparent text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)]'
              }`}
            >
              Learning Paths
            </button>
            <button
              onClick={() => setActiveTab('labs')}
              className={`px-1 py-2 border-b-2 font-[family:var(--font-family-bold)] text-[length:var(--text-base)] leading-[19.2px] transition-colors ${
                activeTab === 'labs' 
                  ? 'border-[color:var(--color-foreground)] text-[color:var(--color-foreground)]' 
                  : 'border-transparent text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)]'
              }`}
            >
              Labs
            </button>
            <button
              onClick={() => setActiveTab('assessments')}
              className={`px-1 py-2 border-b-2 font-[family:var(--font-family-bold)] text-[length:var(--text-base)] leading-[19.2px] transition-colors ${
                activeTab === 'assessments' 
                  ? 'border-[color:var(--color-foreground)] text-[color:var(--color-foreground)]' 
                  : 'border-transparent text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)]'
              }`}
            >
              Assessments
            </button>
            <button
              onClick={() => setActiveTab('badges')}
              className={`px-1 py-2 border-b-2 font-[family:var(--font-family-bold)] text-[length:var(--text-base)] leading-[19.2px] transition-colors ${
                activeTab === 'badges' 
                  ? 'border-[color:var(--color-foreground)] text-[color:var(--color-foreground)]' 
                  : 'border-transparent text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)]'
              }`}
            >
              Badges
            </button>
          </nav>
        </div>

        {/* Data Updated Info and Sort */}
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)]">
              Data updated 4:30 AM
            </span>
            <div className="w-4 h-4 bg-[color:var(--color-muted)] rounded-full flex items-center justify-center">
              <span className="text-[length:var(--text-2xs)] text-[color:var(--color-muted-foreground)]">i</span>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2 font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] border-[color:var(--color-brand)] text-[color:var(--color-brand)]">
                {getSortLabel(sortBy)}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onClick={() => setSortBy('latest-activity')}>
                Latest activity
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortBy('oldest-activity')}>
                Oldest activity
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortBy('most-progress')}>
                Most progress
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortBy('least-progress')}>
                Least progress
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortBy('a-z')}>
                A-Z
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortBy('z-a')}>
                Z-A
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Tab Content */}
        <div className="mt-0">
          {/* Activity Table */}
          <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[color:var(--color-surface)] border-b border-[color:var(--color-border-strong)]">
                  <tr>
                    <th className="text-left p-4 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] w-[40%]">
                      Course name
                    </th>
                    <th className="text-left p-4 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] w-[12%]">
                      Mins. watched
                    </th>
                    <th className="text-left p-4 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] w-[12%]">
                      Last activity
                    </th>
                    <th className="text-left p-4 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] w-[12%]">
                      Current status
                    </th>
                    <th className="text-left p-4 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] w-[20%]">
                      Assignment
                    </th>
                    <th className="text-left p-4 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] w-[4%]">
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredActivity.map((item, index) => (
                    <tr key={item.id} className={`border-b border-[color:var(--color-border-strong)] hover:bg-[color:var(--color-surface)] ${index % 2 === 0 ? 'bg-[color:var(--color-card)]' : 'bg-[color:var(--color-secondary)]'}`}>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img 
                            src={item.thumbnail} 
                            alt={item.name}
                            className="w-[50px] h-[32px] rounded object-cover flex-shrink-0"
                          />
                          <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-brand)] underline hover:no-underline cursor-pointer">
                            {item.name}
                          </span>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                          {item.minsWatched}min
                        </span>
                      </td>
                      <td className="p-4">
                        <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                          {item.lastActivity}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={`font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] ${item.hasLicenseIssue ? 'text-[color:var(--color-destructive)]' : 'text-[color:var(--color-muted-foreground)]'}`}>
                          {item.currentStatus}
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="space-y-1">
                          {item.isUnassigned ? (
                            <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] block">
                              unassigned by {item.unassignedBy}
                            </span>
                          ) : item.assignment ? (
                            <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] block">
                              {item.assignment}
                            </span>
                          ) : null}
                          {item.dueDate && (
                            <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)]">
                              Due {item.dueDate}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-4">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-56">
                            <DropdownMenuItem 
                              className="flex items-center gap-2 cursor-pointer"
                              onClick={() => handleUnassignCourse(item.id)}
                            >
                              <UserMinus className="h-4 w-4" />
                              Unassign
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              className="flex items-center gap-2 cursor-pointer"
                              onClick={() => handleOpenCourseChangeLicense(item)}
                            >
                              <CreditCard className="h-4 w-4" />
                              Change license
                            </DropdownMenuItem>
                            <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
                              <UserPlus className="h-4 w-4" />
                              Assign
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
                              <Heart className="h-4 w-4" />
                              Recommend
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
                              <MessageSquare className="h-4 w-4" />
                              Share to MS Teams
                            </DropdownMenuItem>
                            <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
                              <MessageSquare className="h-4 w-4" />
                              Share to Slack
                            </DropdownMenuItem>
                            <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
                              <UsersIcon className="h-4 w-4" />
                              Share to Workplace
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
                              <Hash className="h-4 w-4" />
                              Add to custom category
                            </DropdownMenuItem>
                            <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
                              <FolderPlus className="h-4 w-4" />
                              Add to learning path
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
                              <BarChart3 className="h-4 w-4" />
                              View course activity
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredActivity.length === 0 && (
              <div className="p-8 text-center">
                <div className="space-y-2">
                  <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]">
                    No {activeTab.replace('-', ' ')} found
                  </h3>
                  <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
                    This user hasn't been assigned any {activeTab.replace('-', ' ')} yet.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Change License Modal */}
      <ChangeLicenseModal
        isOpen={isChangeLicenseModalOpen}
        onClose={() => setIsChangeLicenseModalOpen(false)}
        user={user}
        onUpdateLicense={onUpdateUserLicense}
      />

      {/* Course Change License Modal */}
      {selectedCourseForLicenseChange && (
        <CourseChangeLicenseModal
          isOpen={isCourseChangeLicenseModalOpen}
          onClose={() => {
            setIsCourseChangeLicenseModalOpen(false);
            setSelectedCourseForLicenseChange(null);
          }}
          user={user}
          course={selectedCourseForLicenseChange}
          userLicensePool={userLicensePool}
          onUpdateLicense={handleCourseChangeLicense}
        />
      )}
    </div>
  );
}