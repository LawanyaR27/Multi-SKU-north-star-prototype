import { useState, useMemo } from "react";
import { Search, ChevronDown, MoreHorizontal, Download, Filter, X, Check, MessageSquare, Share2, Folder, Route, Activity, Play, Users, Clock } from "lucide-react";
import { AssignCourseModal } from "./AssignCourseModal";
import exampleImage from 'figma:asset/7a2f94d6f9819972fe0b4f95b99f50afcfaed108.png';

interface Course {
  id: string;
  name: string;
  category: string;
  courseType: 'Custom' | 'Imported';
  accessType: string[];
  averageMinutesWatched: number;
  enrolledUsers: number;
  assignedUsers: number;
  activeUsers: number;
  rating: number;
  duration: string;
  instructor: string;
  isPopular?: boolean;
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

interface AllCoursesProps {
  users?: User[];
  userAssignments?: UserAssignment[];
  onAddAssignments?: (assignments: UserAssignment[]) => void;
  onNavigateToCourseDetail?: (courseId: string, courseName: string) => void;
}

// Mock course data
const mockCourses: Course[] = [
  {
    id: '1',
    name: '100 Days of Code: The Complete Python Pro Bootcamp',
    category: 'Development',
    courseType: 'Imported',
    accessType: ['Enterprise'],
    averageMinutesWatched: 0,
    enrolledUsers: 7,
    assignedUsers: 7,
    activeUsers: 8,
    rating: 4.8,
    duration: '58 hours',
    instructor: 'Angela Yu'
  },
  {
    id: '2',
    name: 'Sales Training: Practical Sales Techniques',
    category: 'Business',
    courseType: 'Custom',
    accessType: ['Enterprise', 'AI Readiness'],
    averageMinutesWatched: 0,
    enrolledUsers: 3,
    assignedUsers: 3,
    activeUsers: 3,
    rating: 4.6,
    duration: '4 hours',
    instructor: 'John Smith'
  },
  {
    id: '3',
    name: 'Introduction to UX Research',
    category: 'Design',
    courseType: 'Imported',
    accessType: ['AI Readiness'],
    averageMinutesWatched: 1,
    enrolledUsers: 2,
    assignedUsers: 0,
    activeUsers: 2,
    rating: 4.7,
    duration: '6 hours',
    instructor: 'Sarah Johnson'
  },
  {
    id: '4',
    name: '[2025] DevOps - Introduction et prise en main de Kubernetes',
    category: 'IT & Software',
    courseType: 'Imported',
    accessType: ['Enterprise', 'AI Growth'],
    averageMinutesWatched: 0,
    enrolledUsers: 1,
    assignedUsers: 0,
    activeUsers: 1,
    rating: 4.5,
    duration: '12 hours',
    instructor: 'Pierre Martin'
  },
  {
    id: '5',
    name: '[NEW] Ultimate AWS Certified Cloud Practitioner CLF-C02 2025',
    category: 'IT & Software',
    courseType: 'Imported',
    accessType: ['Enterprise', 'AI Readiness'],
    averageMinutesWatched: 1,
    enrolledUsers: 0,
    assignedUsers: 0,
    activeUsers: 1,
    rating: 4.9,
    duration: '26 hours',
    instructor: 'Stephane Maarek'
  },
  {
    id: '6',
    name: '1% KI-Elite: Prompt Engineering 2.0 mit den neusten Methoden',
    category: 'IT & Software',
    courseType: 'Imported',
    accessType: ['AI Readiness', 'AI Growth'],
    averageMinutesWatched: 1,
    enrolledUsers: 1,
    assignedUsers: 0,
    activeUsers: 1,
    rating: 4.4,
    duration: '8 hours',
    instructor: 'Max Mueller'
  },
  {
    id: '7',
    name: 'AI エンジニアが教えるPythonic データの前処理',
    category: 'Data Science',
    courseType: 'Custom',
    accessType: ['Enterprise', 'AI Readiness'],
    averageMinutesWatched: 0,
    enrolledUsers: 1,
    assignedUsers: 0,
    activeUsers: 1,
    rating: 4.3,
    duration: '5 hours',
    instructor: 'Takeshi Yamamoto'
  },
  {
    id: '8',
    name: 'Complete Machine Learning and Data Science: Zero to Mastery',
    category: 'Data Science',
    courseType: 'Imported',
    accessType: ['Enterprise', 'AI Readiness', 'AI Growth'],
    averageMinutesWatched: 23,
    enrolledUsers: 45,
    assignedUsers: 32,
    activeUsers: 52,
    rating: 4.8,
    duration: '43 hours',
    instructor: 'Andrei Neagoie',
    isPopular: true
  },
  {
    id: '9',
    name: 'The Complete Digital Marketing Course - 12 Courses in 1',
    category: 'Marketing',
    courseType: 'Custom',
    accessType: ['AI Growth'],
    averageMinutesWatched: 15,
    enrolledUsers: 28,
    assignedUsers: 18,
    activeUsers: 35,
    rating: 4.5,
    duration: '36 hours',
    instructor: 'Rob Percival'
  },
  {
    id: '10',
    name: 'Complete Leadership Course: Leadership Skills Made Simple',
    category: 'Business',
    courseType: 'Custom',
    accessType: ['Enterprise'],
    averageMinutesWatched: 8,
    enrolledUsers: 19,
    assignedUsers: 15,
    activeUsers: 23,
    rating: 4.6,
    duration: '8 hours',
    instructor: 'Chris Haroun'
  }
];

const categories = [
  'All Categories',
  'Development',
  'Business', 
  'Design',
  'IT & Software',
  'Data Science',
  'Marketing'
];

const courseTypes = [
  'All',
  'Custom',
  'Imported'
];

const licenseTypes = [
  'Enterprise',
  'AI Readiness',
  'AI Growth'
];

const sortOptions = [
  'Most active users',
  'Most enrolled users', 
  'Most assigned users',
  'Highest average minutes watched',
  'Course name A-Z',
  'Course name Z-A',
  'Newest first',
  'Oldest first'
];

export function AllCourses({ users = [], userAssignments = [], onAddAssignments, onNavigateToCourseDetail }: AllCoursesProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedCourseType, setSelectedCourseType] = useState('All');
  const [selectedLicenseTypes, setSelectedLicenseTypes] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('Most active users');
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [showCourseTypeDropdown, setShowCourseTypeDropdown] = useState(false);
  const [showLicenseDropdown, setShowLicenseDropdown] = useState(false);
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  
  // Assignment modal state
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [selectedCourseForAssignment, setSelectedCourseForAssignment] = useState<Course | null>(null);

  // Filtered and sorted courses
  const filteredCourses = useMemo(() => {
    let filtered = mockCourses.filter(course => {
      const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           course.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory === 'All Categories' || course.category === selectedCategory;
      
      const matchesCourseType = selectedCourseType === 'All' || course.courseType === selectedCourseType;
      
      const matchesLicense = selectedLicenseTypes.length === 0 || 
                            selectedLicenseTypes.some(license => course.accessType.includes(license));
      
      return matchesSearch && matchesCategory && matchesCourseType && matchesLicense;
    });

    // Sort courses
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'Most active users':
          return b.activeUsers - a.activeUsers;
        case 'Most enrolled users':
          return b.enrolledUsers - a.enrolledUsers;
        case 'Most assigned users':
          return b.assignedUsers - a.assignedUsers;
        case 'Highest average minutes watched':
          return b.averageMinutesWatched - a.averageMinutesWatched;
        case 'Course name A-Z':
          return a.name.localeCompare(b.name);
        case 'Course name Z-A':
          return b.name.localeCompare(a.name);
        default:
          return 0;
      }
    });

    return filtered;
  }, [mockCourses, searchTerm, selectedCategory, selectedCourseType, selectedLicenseTypes, sortBy]);

  const handleLicenseTypeToggle = (licenseType: string) => {
    setSelectedLicenseTypes(prev => 
      prev.includes(licenseType) 
        ? prev.filter(t => t !== licenseType)
        : [...prev, licenseType]
    );
  };

  const handleDropdownClick = (courseId: string) => {
    setOpenDropdown(openDropdown === courseId ? null : courseId);
  };

  const handleAction = (action: string, course: Course) => {
    console.log(`Action: ${action} on course: ${course.name}`);
    setOpenDropdown(null);
    
    switch (action) {
      case 'assign':
        // Open assignment modal
        setSelectedCourseForAssignment(course);
        setAssignModalOpen(true);
        break;
      case 'recommend':
        // Handle course recommendation
        break;
      case 'share-slack':
        // Handle share to Slack
        break;
      case 'share-workday':
        // Handle share to Workday
        break;
      case 'share-teams':
        // Handle share to MS Teams
        break;
      case 'add-category':
        // Handle add to custom category
        break;
      case 'add-path':
        // Handle add to learning path
        break;
      case 'view-activity':
        // Handle view course activity
        break;
    }
  };

  const handleCloseAssignModal = () => {
    setAssignModalOpen(false);
    setSelectedCourseForAssignment(null);
  };

  const handleExport = () => {
    console.log('Exporting course data...');
  };

  const formatMinutes = (minutes: number) => {
    if (minutes === 0) return '0min';
    if (minutes < 60) return `${minutes}min`;
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}min` : `${hours}h`;
  };

  const getLicenseBadgeColor = (licenseType: string) => {
    switch (licenseType) {
      case 'Enterprise': return 'bg-[color:var(--color-info-light)] text-[color:var(--color-info)] border-[color:var(--color-info)]/30';
      case 'AI Readiness': return 'bg-[color:var(--color-brand-muted)] text-[color:var(--color-brand)] border-[color:var(--color-brand)]/30';
      case 'AI Growth': return 'bg-[color:var(--color-warning-light)] text-[color:var(--color-warning-text)] border-[color:var(--color-warning-border)]';
      default: return 'bg-[color:var(--color-surface)] text-[color:var(--color-foreground)] border-[color:var(--color-border-strong)]';
    }
  };

  // Close dropdowns when clicking outside
  const handleOutsideClick = () => {
    setShowCategoryDropdown(false);
    setShowCourseTypeDropdown(false);
    setShowLicenseDropdown(false);
    setShowSortDropdown(false);
    setOpenDropdown(null);
  };

  return (
    <div className="max-w-7xl ml-[24px] space-y-6 px-[24px] py-[21px]" onClick={handleOutsideClick}>
      {/* Header */}
      <div className="space-y-2">
        <h1 className="font-[family-name:var(--font-family-bold)] text-[length:var(--text-2xl)] text-foreground leading-[38.4px]">
          All courses
        </h1>
        <p className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-lg)] text-muted-foreground leading-[25.2px]">
          View and manage all courses available in your organization. Assign content, track engagement, and analyze learning outcomes.
        </p>
      </div>

      {/* Course Count and Export */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-[family-name:var(--font-family-bold)] text-[length:var(--text-base)] text-foreground">
            {filteredCourses.length} of {mockCourses.length} active courses
          </span>
          <div className="w-4 h-4 rounded-full bg-placeholder flex items-center justify-center cursor-pointer hover:bg-muted-foreground transition-colors">
            <span className="text-[color:var(--color-primary-foreground)] text-[length:var(--text-2xs)] font-[family-name:var(--font-family-bold)]">i</span>
          </div>
        </div>
        
        <button
          onClick={handleExport}
          className="bg-brand text-[color:var(--color-primary-foreground)] px-3 py-[8.5px] rounded flex items-center gap-1 font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[18.2px] hover:bg-brand-hover transition-colors"
        >
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-placeholder" />
          <input
            type="text"
            placeholder="Search courses"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-border-strong rounded-lg font-[family-name:var(--font-family-regular)] text-[length:var(--text-base)] focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand"
          />
        </div>

        {/* Category Filter */}
        <div className="relative" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
            className="flex items-center gap-2 px-3 py-2 border border-border-strong rounded-lg font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] hover:border-brand transition-colors"
          >
            <Filter className="w-4 h-4" />
            Categories
            <ChevronDown className="w-4 h-4" />
          </button>
          
          {showCategoryDropdown && (
            <div className="absolute top-full left-0 mt-1 bg-card border border-border-strong rounded-lg shadow-lg z-20 min-w-[200px]">
              <div className="py-1">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => {
                      setSelectedCategory(category);
                      setShowCategoryDropdown(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family-name:var(--font-family-regular)] hover:bg-surface transition-colors flex items-center justify-between ${
                      selectedCategory === category ? 'text-brand bg-surface' : 'text-foreground'
                    }`}
                  >
                    {category}
                    {selectedCategory === category && <Check className="w-4 h-4" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Course Type Filter */}
        <div className="relative" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => setShowCourseTypeDropdown(!showCourseTypeDropdown)}
            className="flex items-center gap-2 px-3 py-2 border border-border-strong rounded-lg font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] hover:border-brand transition-colors"
          >
            <Filter className="w-4 h-4" />
            Course type
            <ChevronDown className="w-4 h-4" />
          </button>
          
          {showCourseTypeDropdown && (
            <div className="absolute top-full left-0 mt-1 bg-card border border-border-strong rounded-lg shadow-lg z-20 min-w-[150px]">
              <div className="py-1">
                {courseTypes.map((courseType) => (
                  <button
                    key={courseType}
                    onClick={() => {
                      setSelectedCourseType(courseType);
                      setShowCourseTypeDropdown(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family-name:var(--font-family-regular)] hover:bg-surface transition-colors flex items-center justify-between ${
                      selectedCourseType === courseType ? 'text-brand bg-surface' : 'text-foreground'
                    }`}
                  >
                    {courseType}
                    {selectedCourseType === courseType && <Check className="w-4 h-4" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* License Type Filter */}
        <div className="relative" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => setShowLicenseDropdown(!showLicenseDropdown)}
            className="flex items-center gap-2 px-3 py-2 border border-border-strong rounded-lg font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] hover:border-brand transition-colors"
          >
            <Filter className="w-4 h-4" />
            License type
            {selectedLicenseTypes.length > 0 && (
              <span className="bg-brand text-[color:var(--color-primary-foreground)] px-2 py-1 rounded-full text-[length:var(--text-xs)] font-[family-name:var(--font-family-bold)]">
                {selectedLicenseTypes.length}
              </span>
            )}
            <ChevronDown className="w-4 h-4" />
          </button>
          
          {showLicenseDropdown && (
            <div className="absolute top-full left-0 mt-1 bg-card border border-border-strong rounded-lg shadow-lg z-20 min-w-[200px]">
              <div className="py-1">
                {licenseTypes.map((licenseType) => (
                  <button
                    key={licenseType}
                    onClick={() => handleLicenseTypeToggle(licenseType)}
                    className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family-name:var(--font-family-regular)] hover:bg-surface transition-colors flex items-center gap-2"
                  >
                    <div className={`w-4 h-4 border-2 rounded flex items-center justify-center ${
                      selectedLicenseTypes.includes(licenseType) 
                        ? 'bg-brand border-brand' 
                        : 'border-border-strong'
                    }`}>
                      {selectedLicenseTypes.includes(licenseType) && (
                        <Check className="w-3 h-3 text-[color:var(--color-primary-foreground)]" />
                      )}
                    </div>
                    {licenseType}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sort Dropdown */}
        <div className="relative" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => setShowSortDropdown(!showSortDropdown)}
            className="flex items-center gap-2 px-3 py-2 border border-border-strong rounded-lg font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] hover:border-brand transition-colors"
          >
            {sortBy}
            <ChevronDown className="w-4 h-4" />
          </button>
          
          {showSortDropdown && (
            <div className="absolute top-full right-0 mt-1 bg-card border border-border-strong rounded-lg shadow-lg z-20 min-w-[250px]">
              <div className="py-1">
                {sortOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setSortBy(option);
                      setShowSortDropdown(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family-name:var(--font-family-regular)] hover:bg-surface transition-colors flex items-center justify-between ${
                      sortBy === option ? 'text-brand bg-surface' : 'text-foreground'
                    }`}
                  >
                    {option}
                    {sortBy === option && <Check className="w-4 h-4" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Active Filters */}
      {(selectedCategory !== 'All Categories' || selectedCourseType !== 'All' || selectedLicenseTypes.length > 0) && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] text-muted-foreground">
            Active filters:
          </span>
          
          {selectedCategory !== 'All Categories' && (
            <div className="flex items-center gap-1 bg-surface border border-border-strong rounded-full px-3 py-1">
              <span className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-xs)] text-foreground">
                {selectedCategory}
              </span>
              <button
                onClick={() => setSelectedCategory('All Categories')}
                className="p-1 hover:bg-accent rounded-full transition-colors"
              >
                <X className="w-3 h-3 text-muted-foreground" />
              </button>
            </div>
          )}

          {selectedCourseType !== 'All' && (
            <div className="flex items-center gap-1 bg-surface border border-border-strong rounded-full px-3 py-1">
              <span className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-xs)] text-foreground">
                {selectedCourseType}
              </span>
              <button
                onClick={() => setSelectedCourseType('All')}
                className="p-1 hover:bg-accent rounded-full transition-colors"
              >
                <X className="w-3 h-3 text-muted-foreground" />
              </button>
            </div>
          )}
          
          {selectedLicenseTypes.map((licenseType) => (
            <div key={licenseType} className="flex items-center gap-1 bg-surface border border-border-strong rounded-full px-3 py-1">
              <span className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-xs)] text-foreground">
                {licenseType}
              </span>
              <button
                onClick={() => handleLicenseTypeToggle(licenseType)}
                className="p-1 hover:bg-accent rounded-full transition-colors"
              >
                <X className="w-3 h-3 text-muted-foreground" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Course Table */}
      <div className="bg-card border border-border-strong rounded-lg overflow-hidden">
        {filteredCourses.length > 0 ? (
          <div className="space-y-0">
            {/* Table Header */}
            <div className="bg-surface border-b border-border-strong p-4">
              <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-4 font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] text-foreground">
                  Course
                </div>
                <div className="col-span-1 font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] text-foreground cursor-pointer hover:text-brand transition-colors">
                  Active users
                </div>
                <div className="col-span-2 font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] text-foreground">
                  Average mins watched
                </div>
                <div className="col-span-1 font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] text-foreground">
                  Enrolled users
                </div>
                <div className="col-span-1 font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] text-foreground">
                  Assigned users
                </div>
                <div className="col-span-2 font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] text-foreground">
                  Access type
                </div>
                <div className="col-span-1"></div>
              </div>
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-border-strong">
              {filteredCourses.map((course) => (
                <div key={course.id} className="p-4 hover:bg-surface transition-colors">
                  <div className="grid grid-cols-12 gap-4 items-center">
                    {/* Course Name */}
                    <div className="col-span-4">
                      <button 
                        onClick={() => onNavigateToCourseDetail?.(course.id, course.name)}
                        className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] text-brand leading-[19.6px] text-left hover:underline"
                      >
                        {course.name}
                      </button>
                    </div>

                    {/* Active Users */}
                    <div className="col-span-1">
                      <span className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] text-foreground leading-[19.6px]">
                        {course.activeUsers}
                      </span>
                    </div>

                    {/* Average Minutes Watched */}
                    <div className="col-span-2">
                      <span className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] text-foreground leading-[19.6px]">
                        {formatMinutes(course.averageMinutesWatched)}
                      </span>
                    </div>

                    {/* Enrolled Users */}
                    <div className="col-span-1">
                      <span className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] text-foreground leading-[19.6px]">
                        {course.enrolledUsers}
                      </span>
                    </div>

                    {/* Assigned Users */}
                    <div className="col-span-1">
                      <span className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] text-foreground leading-[19.6px]">
                        {course.assignedUsers}
                      </span>
                    </div>

                    {/* Access Type */}
                    <div className="col-span-2">
                      <div className="flex flex-wrap gap-1">
                        {course.accessType.slice(0, 2).map((license) => (
                          <span
                            key={license}
                            className={`px-2 py-1 rounded-full text-[length:var(--text-2xs)] font-[family-name:var(--font-family-bold)] border ${getLicenseBadgeColor(license)}`}
                          >
                            {license}
                          </span>
                        ))}
                        {course.accessType.length > 2 && (
                          <span className="px-2 py-1 rounded-full text-[length:var(--text-2xs)] font-[family-name:var(--font-family-bold)] bg-surface text-foreground border border-border-strong">
                            +{course.accessType.length - 2}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* More Options */}
                    <div className="col-span-1 relative" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => handleDropdownClick(course.id)}
                        className="p-1 hover:bg-accent rounded transition-colors"
                      >
                        <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                      </button>

                      {openDropdown === course.id && (
                        <div className="absolute top-full right-0 mt-1 bg-card border border-border-strong rounded-lg shadow-lg z-20 min-w-[220px]">
                          <div className="py-1">
                            <button
                              onClick={() => handleAction('assign', course)}
                              className="w-full text-left px-4 py-2 text-[length:var(--text-sm)] font-[family-name:var(--font-family-regular)] text-foreground hover:bg-surface transition-colors"
                            >
                              Assign
                            </button>
                            <button
                              onClick={() => handleAction('recommend', course)}
                              className="w-full text-left px-4 py-2 text-[length:var(--text-sm)] font-[family-name:var(--font-family-regular)] text-foreground hover:bg-surface transition-colors"
                            >
                              Recommend
                            </button>
                            <div className="border-t border-border-strong my-1"></div>
                            <button
                              onClick={() => handleAction('share-slack', course)}
                              className="w-full text-left px-4 py-2 text-[length:var(--text-sm)] font-[family-name:var(--font-family-regular)] text-foreground hover:bg-surface transition-colors flex items-center gap-2"
                            >
                              <MessageSquare className="w-4 h-4" />
                              Share to Slack
                            </button>
                            <button
                              onClick={() => handleAction('share-workday', course)}
                              className="w-full text-left px-4 py-2 text-[length:var(--text-sm)] font-[family-name:var(--font-family-regular)] text-foreground hover:bg-surface transition-colors flex items-center gap-2"
                            >
                              <Share2 className="w-4 h-4" />
                              Share to Workday
                            </button>
                            <button
                              onClick={() => handleAction('share-teams', course)}
                              className="w-full text-left px-4 py-2 text-[length:var(--text-sm)] font-[family-name:var(--font-family-regular)] text-foreground hover:bg-surface transition-colors flex items-center gap-2"
                            >
                              <Users className="w-4 h-4" />
                              Share to MS Teams
                            </button>
                            <div className="border-t border-border-strong my-1"></div>
                            <button
                              onClick={() => handleAction('add-category', course)}
                              className="w-full text-left px-4 py-2 text-[length:var(--text-sm)] font-[family-name:var(--font-family-regular)] text-foreground hover:bg-surface transition-colors flex items-center gap-2"
                            >
                              <Folder className="w-4 h-4" />
                              Add to custom category
                            </button>
                            <button
                              onClick={() => handleAction('add-path', course)}
                              className="w-full text-left px-4 py-2 text-[length:var(--text-sm)] font-[family-name:var(--font-family-regular)] text-foreground hover:bg-surface transition-colors flex items-center gap-2"
                            >
                              <Route className="w-4 h-4" />
                              Add to learning path
                            </button>
                            <button
                              onClick={() => handleAction('view-activity', course)}
                              className="w-full text-left px-4 py-2 text-[length:var(--text-sm)] font-[family-name:var(--font-family-regular)] text-foreground hover:bg-surface transition-colors flex items-center gap-2"
                            >
                              <Activity className="w-4 h-4" />
                              View course activity
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <Play className="w-12 h-12 text-placeholder mx-auto mb-4" />
            <h3 className="font-[family-name:var(--font-family-bold)] text-[length:var(--text-lg)] text-foreground mb-2">
              No courses found
            </h3>
            <p className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-base)] text-muted-foreground mb-4">
              {searchTerm || selectedCategory !== 'All Categories' || selectedCourseType !== 'All' || selectedLicenseTypes.length > 0
                ? "No courses match your current filters. Try adjusting your search criteria."
                : "No courses are available in your organization yet."
              }
            </p>
          </div>
        )}
      </div>

      {/* Assignment Modal */}
      {selectedCourseForAssignment && (
        <AssignCourseModal
          isOpen={assignModalOpen}
          onClose={handleCloseAssignModal}
          courseId={selectedCourseForAssignment.id}
          courseName={selectedCourseForAssignment.name}
          accessTypes={selectedCourseForAssignment.accessType}
          users={users}
        />
      )}
    </div>
  );
}