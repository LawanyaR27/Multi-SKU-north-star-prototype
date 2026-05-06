import { useState, useMemo } from "react";
import { Search, Filter, MoreHorizontal, Star, Plus, UserPlus, Share, MessageSquare, Mail, BarChart3, Globe, Lock } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Badge } from "./ui/badge";
import { FilterButton } from "./FilterButton";
import { Checkbox } from "./ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { AssignCourseModal } from "./AssignCourseModal";
import { CreateLearningPathModal } from "./CreateLearningPathModal";

// Learning Path interface
interface LearningPath {
  id: string;
  name: string;
  completedBy: number;
  activeUsers: number;
  assignedUsers: number;
  createdBy: string;
  createdByType: 'Admin' | 'Learner' | 'Udemy';
  createdDate: string;
  enrolled: number;
  rating: number;
  assignments: number;
  licenseTypes: ('Enterprise' | 'AI Readiness' | 'AI Growth')[];
  sharing: 'Public' | 'Private';
}

// Mock learning paths data
const mockLearningPaths: LearningPath[] = [
  {
    id: 'path-1',
    name: 'Data Science Fundamentals',
    completedBy: 45,
    activeUsers: 78,
    assignedUsers: 120,
    createdBy: 'Sarah Johnson',
    createdByType: 'Admin',
    createdDate: '2024-12-15',
    enrolled: 120,
    rating: 4.8,
    assignments: 25,
    licenseTypes: ['Enterprise'],
    sharing: 'Public'
  },
  {
    id: 'path-2',
    name: 'AI Leadership Track',
    completedBy: 23,
    activeUsers: 56,
    assignedUsers: 89,
    createdBy: 'Mike Chen',
    createdByType: 'Admin',
    createdDate: '2024-11-20',
    enrolled: 89,
    rating: 4.9,
    assignments: 18,
    licenseTypes: ['AI Readiness', 'AI Growth'],
    sharing: 'Private'
  },
  {
    id: 'path-3',
    name: 'Software Development Bootcamp',
    completedBy: 67,
    activeUsers: 89,
    assignedUsers: 145,
    createdBy: 'Emma Wilson',
    createdByType: 'Learner',
    createdDate: '2024-10-05',
    enrolled: 145,
    rating: 4.7,
    assignments: 42,
    licenseTypes: ['Enterprise'],
    sharing: 'Public'
  },
  {
    id: 'path-4',
    name: 'Machine Learning Mastery',
    completedBy: 34,
    activeUsers: 67,
    assignedUsers: 98,
    createdBy: 'Udemy',
    createdByType: 'Udemy',
    createdDate: '2024-09-12',
    enrolled: 98,
    rating: 4.6,
    assignments: 15,
    licenseTypes: ['AI Growth'],
    sharing: 'Public'
  },
  {
    id: 'path-5',
    name: 'Digital Marketing Excellence',
    completedBy: 56,
    activeUsers: 78,
    assignedUsers: 134,
    createdBy: 'Alex Thompson',
    createdByType: 'Admin',
    createdDate: '2024-08-30',
    enrolled: 134,
    rating: 4.5,
    assignments: 31,
    licenseTypes: ['Enterprise'],
    sharing: 'Private'
  },
  {
    id: 'path-6',
    name: 'Cybersecurity Fundamentals',
    completedBy: 29,
    activeUsers: 45,
    assignedUsers: 67,
    createdBy: 'Lisa Rodriguez',
    createdByType: 'Learner',
    createdDate: '2024-07-18',
    enrolled: 67,
    rating: 4.4,
    assignments: 12,
    licenseTypes: ['Enterprise'],
    sharing: 'Public'
  },
  {
    id: 'path-7',
    name: 'Product Management Essentials',
    completedBy: 41,
    activeUsers: 62,
    assignedUsers: 89,
    createdBy: 'David Kumar',
    createdByType: 'Admin',
    createdDate: '2024-06-25',
    enrolled: 89,
    rating: 4.7,
    assignments: 22,
    licenseTypes: ['Enterprise'],
    sharing: 'Private'
  },
  {
    id: 'path-8',
    name: 'Advanced AI Applications',
    completedBy: 18,
    activeUsers: 34,
    assignedUsers: 52,
    createdBy: 'Udemy',
    createdByType: 'Udemy',
    createdDate: '2024-05-14',
    enrolled: 52,
    rating: 4.8,
    assignments: 8,
    licenseTypes: ['AI Readiness'],
    sharing: 'Public'
  }
];

type SortOption = 'a-z' | 'z-a' | 'most-enrolled' | 'least-enrolled' | 'newest' | 'oldest' | 'most-assigned' | 'least-assigned' | 'highest-rated' | 'lowest-rated';
type CreatedByFilter = 'all' | 'admin' | 'learners' | 'me' | 'udemy';
type SharingFilter = 'all' | 'public' | 'private';

interface AllLearningPathsProps {
  users: any[];
  onNavigateToAddContent?: (pathData: {
    name: string;
    description: string;
    privacyType: 'public' | 'private';
  }) => void;
  onAddAssignments?: (assignments: any[]) => void;
}

export function AllLearningPaths({ users, onNavigateToAddContent, onAddAssignments }: AllLearningPathsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('a-z');
  const [createdByFilter, setCreatedByFilter] = useState<CreatedByFilter>('all');
  const [selectedLicenseTypes, setSelectedLicenseTypes] = useState<string[]>([]);
  const [sharingFilter, setSharingFilter] = useState<SharingFilter>('all');
  const [isCreatedByOpen, setIsCreatedByOpen] = useState(false);
  const [isLicenseTypeOpen, setIsLicenseTypeOpen] = useState(false);
  const [isSharingOpen, setIsSharingOpen] = useState(false);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [selectedLearningPath, setSelectedLearningPath] = useState<LearningPath | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const licenseTypeOptions = ['Enterprise', 'AI Readiness', 'AI Growth'];

  const getCreatedByFilterLabel = (filter: CreatedByFilter) => {
    switch (filter) {
      case 'all': return 'All paths';
      case 'admin': return 'Admin names';
      case 'learners': return 'Learners';
      case 'me': return 'Created by me';
      case 'udemy': return 'Udemy paths';
      default: return 'All paths';
    }
  };

  const getSortLabel = (sort: SortOption) => {
    switch (sort) {
      case 'a-z': return 'A-Z';
      case 'z-a': return 'Z-A';
      case 'most-enrolled': return 'Most enrolled';
      case 'least-enrolled': return 'Least enrolled';
      case 'newest': return 'Newest';
      case 'oldest': return 'Oldest';
      case 'most-assigned': return 'Most assigned';
      case 'least-assigned': return 'Least assigned';
      case 'highest-rated': return 'Highest rated';
      case 'lowest-rated': return 'Lowest rated';
      default: return 'A-Z';
    }
  };

  const getSharingFilterLabel = (filter: SharingFilter) => {
    switch (filter) {
      case 'all': return 'All sharing';
      case 'public': return 'Public';
      case 'private': return 'Private';
      default: return 'All sharing';
    }
  };

  const filteredAndSortedPaths = useMemo(() => {
    let filtered = mockLearningPaths;

    // Apply search filter
    if (searchQuery.trim()) {
      filtered = filtered.filter(path =>
        path.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply created by filter
    if (createdByFilter !== 'all') {
      filtered = filtered.filter(path => {
        switch (createdByFilter) {
          case 'admin':
            return path.createdByType === 'Admin';
          case 'learners':
            return path.createdByType === 'Learner';
          case 'me':
            return path.createdBy === 'Sarah Johnson'; // Assuming current user is Sarah Johnson
          case 'udemy':
            return path.createdByType === 'Udemy';
          default:
            return true;
        }
      });
    }

    // Apply license type filter
    if (selectedLicenseTypes.length > 0) {
      filtered = filtered.filter(path =>
        path.licenseTypes.some(license => selectedLicenseTypes.includes(license))
      );
    }

    // Apply sharing filter
    if (sharingFilter !== 'all') {
      filtered = filtered.filter(path => {
        switch (sharingFilter) {
          case 'public':
            return path.sharing === 'Public';
          case 'private':
            return path.sharing === 'Private';
          default:
            return true;
        }
      });
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'a-z':
          return a.name.localeCompare(b.name);
        case 'z-a':
          return b.name.localeCompare(a.name);
        case 'most-enrolled':
          return b.enrolled - a.enrolled;
        case 'least-enrolled':
          return a.enrolled - b.enrolled;
        case 'newest':
          return new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime();
        case 'oldest':
          return new Date(a.createdDate).getTime() - new Date(b.createdDate).getTime();
        case 'most-assigned':
          return b.assignments - a.assignments;
        case 'least-assigned':
          return a.assignments - b.assignments;
        case 'highest-rated':
          return b.rating - a.rating;
        case 'lowest-rated':
          return a.rating - b.rating;
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchQuery, sortBy, createdByFilter, selectedLicenseTypes, sharingFilter]);

  const handleLicenseTypeChange = (licenseType: string, checked: boolean) => {
    if (checked) {
      setSelectedLicenseTypes(prev => [...prev, licenseType]);
    } else {
      setSelectedLicenseTypes(prev => prev.filter(type => type !== licenseType));
    }
  };

  const getLicenseTypeBadgeColor = (licenseType: string) => {
    switch (licenseType) {
      case 'Enterprise':
        return 'bg-[color:var(--color-info-light)] text-[color:var(--color-info)] border-[color:var(--color-info)]/30';
      case 'AI Readiness':
        return 'bg-[color:var(--color-brand-muted)] text-[color:var(--color-brand)] border-[color:var(--color-brand)]/30';
      case 'AI Growth':
        return 'bg-[color:var(--color-warning-light)] text-[color:var(--color-warning-text)] border-[color:var(--color-warning-border)]';
      default:
        return 'bg-[color:var(--color-muted)] text-[color:var(--color-foreground)] border-[color:var(--color-border)]';
    }
  };

  const handleAssignLearningPath = (learningPath: LearningPath) => {
    setSelectedLearningPath(learningPath);
    setIsAssignModalOpen(true);
  };

  const handleShareAction = (action: string, pathName: string) => {
    // Placeholder for share functionality
    console.log(`Sharing "${pathName}" to ${action}`);
    // In a real app, this would integrate with respective platforms
  };

  const handleLearningPathClick = (path: LearningPath, event: React.MouseEvent) => {
    // Prevent navigation if clicking on dropdown or other interactive elements
    if (event.target instanceof Element && event.target.closest('button, a')) {
      return;
    }
    
    // Open the learning path URL in a new tab
    window.open('https://paulatest.udemy.com/learning-paths/9791825/', '_blank');
  };

  return (
    <div className="max-w-7xl ml-[16px] mr-auto space-y-6 px-[24px] py-[21px]">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="font-[family-name:var(--font-family-bold)] text-[length:var(--text-2xl)] text-foreground leading-[38.4px]">All Learning paths</h1>
        <p className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-lg)] text-foreground leading-[25.2px]">
          Manage and organize your learning paths to create structured learning experiences for your team.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Search Bar */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search learning paths..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] border-border-strong"
            />
          </div>

        {/* Created By Filter */}
        <Popover open={isCreatedByOpen} onOpenChange={setIsCreatedByOpen}>
          <PopoverTrigger asChild>
            <FilterButton
              label="Created by"
              value={getCreatedByFilterLabel(createdByFilter)}
              isActive={createdByFilter !== 'all'}
            />
          </PopoverTrigger>
          <PopoverContent className="w-56 p-0" align="start">
            <div className="p-4 space-y-2">
              <h4 className="font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] text-foreground mb-3">Created by</h4>
              {[
                { value: 'all', label: 'All paths' },
                { value: 'admin', label: 'Admin names' },
                { value: 'learners', label: 'Learners' },
                { value: 'me', label: 'Created by me' },
                { value: 'udemy', label: 'Udemy paths' }
              ].map(option => (
                <label key={option.value} className="flex items-center space-x-2 cursor-pointer hover:bg-surface p-1 rounded">
                  <Checkbox
                    checked={createdByFilter === option.value}
                    onCheckedChange={() => setCreatedByFilter(option.value as CreatedByFilter)}
                  />
                  <span className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] text-foreground">
                    {option.label}
                  </span>
                </label>
              ))}
            </div>
          </PopoverContent>
        </Popover>

        {/* License Type Filter */}
        <Popover open={isLicenseTypeOpen} onOpenChange={setIsLicenseTypeOpen}>
          <PopoverTrigger asChild>
            <FilterButton
              label="License type"
              value={selectedLicenseTypes.length > 0 ? `${selectedLicenseTypes.length} selected` : 'All licenses'}
              isActive={selectedLicenseTypes.length > 0}
            />
          </PopoverTrigger>
          <PopoverContent className="w-56 p-0" align="start">
            <div className="p-4 space-y-2">
              <h4 className="font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] text-foreground mb-3">License type</h4>
              {licenseTypeOptions.map(licenseType => (
                <label key={licenseType} className="flex items-center space-x-2 cursor-pointer hover:bg-surface p-1 rounded">
                  <Checkbox
                    checked={selectedLicenseTypes.includes(licenseType)}
                    onCheckedChange={(checked) => handleLicenseTypeChange(licenseType, checked as boolean)}
                  />
                  <span className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] text-foreground">
                    {licenseType}
                  </span>
                </label>
              ))}
            </div>
          </PopoverContent>
        </Popover>

        {/* Sharing Filter */}
        <Popover open={isSharingOpen} onOpenChange={setIsSharingOpen}>
          <PopoverTrigger asChild>
            <FilterButton
              label="Sharing"
              value={getSharingFilterLabel(sharingFilter)}
              isActive={sharingFilter !== 'all'}
            />
          </PopoverTrigger>
          <PopoverContent className="w-56 p-0" align="start">
            <div className="p-4 space-y-2">
              <h4 className="font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] text-foreground mb-3">Sharing</h4>
              {[
                { value: 'all', label: 'All sharing' },
                { value: 'public', label: 'Public' },
                { value: 'private', label: 'Private' }
              ].map(option => (
                <label key={option.value} className="flex items-center space-x-2 cursor-pointer hover:bg-surface p-1 rounded">
                  <Checkbox
                    checked={sharingFilter === option.value}
                    onCheckedChange={() => setSharingFilter(option.value as SharingFilter)}
                  />
                  <span className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] text-foreground">
                    {option.label}
                  </span>
                </label>
              ))}
            </div>
          </PopoverContent>
        </Popover>

          {/* Sort Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2 font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] border-border-strong">
                <Filter className="w-4 h-4" />
                Sort: {getSortLabel(sortBy)}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onClick={() => setSortBy('a-z')}>
                A-Z
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortBy('z-a')}>
                Z-A
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setSortBy('most-enrolled')}>
                Most enrolled
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortBy('least-enrolled')}>
                Least enrolled
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setSortBy('newest')}>
                Newest
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortBy('oldest')}>
                Oldest
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setSortBy('most-assigned')}>
                Most assigned
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortBy('least-assigned')}>
                Least assigned
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setSortBy('highest-rated')}>
                Highest rated
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSortBy('lowest-rated')}>
                Lowest rated
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Create Learning Path CTA */}
        <Button 
          onClick={() => setIsCreateModalOpen(true)}
          className="bg-brand text-[color:var(--color-primary-foreground)] px-4 py-2 rounded font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[18.2px] hover:bg-brand-hover transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Create learning path
        </Button>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between">
        <p className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] text-muted-foreground">
          {filteredAndSortedPaths.length} learning path{filteredAndSortedPaths.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Learning Paths Table */}
      <div className="bg-card border border-border-strong rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-surface border-b border-border-strong">
              <tr>
                <th className="text-left p-4 font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] text-foreground">
                  Learning path name
                </th>
                <th className="text-left p-4 font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] text-foreground">
                  Completed by
                </th>
                <th className="text-left p-4 font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] text-foreground">
                  Active users
                </th>
                <th className="text-left p-4 font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] text-foreground">
                  Assigned users
                </th>
                <th className="text-left p-4 font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] text-foreground">
                  License type
                </th>
                <th className="text-left p-4 font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] text-foreground">
                  Sharing
                </th>
                <th className="text-left p-4 font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] text-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredAndSortedPaths.map((path, index) => (
                <tr 
                  key={path.id} 
                  onClick={(e) => handleLearningPathClick(path, e)}
                  className={`border-b border-border-strong hover:bg-surface cursor-pointer transition-colors ${index % 2 === 0 ? 'bg-card' : 'bg-surface'}`}
                >
                  <td className="p-4">
                    <div className="space-y-1">
                      <h3 className="font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] text-foreground">
                        {path.name}
                      </h3>
                      <div className="flex items-center gap-4 text-[length:var(--text-xs)] text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Star className="w-3 h-3 fill-[color:var(--color-warning)] text-[color:var(--color-warning)]" />
                          {path.rating}
                        </span>
                        <span>Created by {path.createdBy}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] text-foreground">
                      {path.completedBy}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] text-foreground">
                      {path.activeUsers}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] text-foreground">
                      {path.assignedUsers}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-1">
                      {path.licenseTypes.map((licenseType, index) => (
                        <Badge 
                          key={index}
                          variant="outline" 
                          className={`font-[family-name:var(--font-family-regular)] text-[length:var(--text-xs)] ${getLicenseTypeBadgeColor(licenseType)}`}
                        >
                          {licenseType}
                        </Badge>
                      ))}
                    </div>
                  </td>
                  <td className="p-4">
                    <Badge 
                      variant="outline" 
                      className={`font-[family-name:var(--font-family-regular)] text-[length:var(--text-xs)] flex items-center gap-1 ${
                        path.sharing === 'Public' 
                          ? 'bg-success-light text-success-dark border-success/20' 
                          : 'bg-surface text-foreground border-border-strong'
                      }`}
                    >
                      {path.sharing === 'Public' ? (
                        <Globe className="w-3 h-3" />
                      ) : (
                        <Lock className="w-3 h-3" />
                      )}
                      {path.sharing}
                    </Badge>
                  </td>
                  <td className="p-4">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-8 w-8 p-0"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem onClick={() => handleAssignLearningPath(path)}>
                          <UserPlus className="w-4 h-4 mr-2" />
                          Assign
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Share className="w-4 h-4 mr-2" />
                          Recommend
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => handleShareAction('MS Teams', path.name)}>
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Share to MS Teams
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleShareAction('Slack', path.name)}>
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Share to Slack
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleShareAction('Workplace', path.name)}>
                          <Mail className="w-4 h-4 mr-2" />
                          Share to Workplace
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <BarChart3 className="w-4 h-4 mr-2" />
                          View activity
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>View details</DropdownMenuItem>
                        <DropdownMenuItem>Edit path</DropdownMenuItem>
                        <DropdownMenuItem>Duplicate</DropdownMenuItem>
                        <DropdownMenuItem className="text-[color:var(--color-destructive)]">Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredAndSortedPaths.length === 0 && (
          <div className="p-8 text-center">
            <div className="space-y-2">
              <h3 className="font-[family-name:var(--font-family-bold)] text-[length:var(--text-base)] text-foreground">
                No learning paths found
              </h3>
              <p className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] text-muted-foreground">
                Try adjusting your search or filter criteria.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Assign Modal */}
      {selectedLearningPath && (
        <AssignCourseModal
          isOpen={isAssignModalOpen}
          onClose={() => {
            setIsAssignModalOpen(false);
            setSelectedLearningPath(null);
          }}
          courseName={selectedLearningPath.name}
          courseId={selectedLearningPath.id}
          users={users}
          accessTypes={selectedLearningPath.licenseTypes}
          onAssign={(userIds, options) => {
            console.log('Assigning learning path:', selectedLearningPath.name, 'to users:', userIds, 'with options:', options);
            
            // Create assignments for the learning path
            if (onAddAssignments) {
              const assignments = userIds.map(userId => ({
                userId,
                assignmentId: selectedLearningPath.id,
                assignmentType: 'Path' as const,
                assignedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                assignedBy: 'Me'
              }));
              onAddAssignments(assignments);
            }
            
            setIsAssignModalOpen(false);
            setSelectedLearningPath(null);
          }}
        />
      )}

      {/* Create Learning Path Modal */}
      <CreateLearningPathModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onNext={(pathData) => {
          console.log('Next: Add content to learning path:', pathData);
          setIsCreateModalOpen(false);
          onNavigateToAddContent?.(pathData);
        }}
      />
    </div>
  );
}