import { useState } from "react";
import { Search, ChevronDown, Filter, MoreHorizontal, ExternalLink, Calendar, Share2, MessageSquare, Users, FolderPlus, Plus, BarChart3 } from "lucide-react";
import { AssignAssessmentModal } from "./AssignAssessmentModal";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "./ui/select";

import { Badge } from "./ui/badge";

// Mock assessment data
interface Assessment {
  id: string;
  name: string;
  activeUsers: number;
  enrolledUsers: number;
  assignedUsers: number;
  accessType: 'AI Growth' | 'AI Readiness' | 'Enterprise';
  category: string;
  licenseType: 'AI Growth' | 'AI Readiness' | 'Enterprise';
  rating: number;
  isActive: boolean;
  createdDate: string;
}

const mockAssessments: Assessment[] = [
  {
    id: 'assess-1',
    name: 'JavaScript Fundamentals Assessment',
    activeUsers: 45,
    enrolledUsers: 120,
    assignedUsers: 85,
    accessType: 'Enterprise',
    category: 'Programming',
    licenseType: 'Enterprise',
    rating: 4.8,
    isActive: true,
    createdDate: '2024-01-15'
  },
  {
    id: 'assess-2',
    name: 'Data Science Skills Evaluation',
    activeUsers: 32,
    enrolledUsers: 95,
    assignedUsers: 67,
    accessType: 'AI Growth',
    category: 'Data Science',
    licenseType: 'AI Growth',
    rating: 4.6,
    isActive: true,
    createdDate: '2024-02-10'
  },
  {
    id: 'assess-3',
    name: 'Project Management Competency Test',
    activeUsers: 28,
    enrolledUsers: 78,
    assignedUsers: 52,
    accessType: 'Enterprise',
    category: 'Business',
    licenseType: 'Enterprise',
    rating: 4.7,
    isActive: true,
    createdDate: '2024-01-22'
  },
  {
    id: 'assess-4',
    name: 'Cloud Architecture Assessment',
    activeUsers: 18,
    enrolledUsers: 64,
    assignedUsers: 41,
    accessType: 'AI Readiness',
    category: 'Cloud Computing',
    licenseType: 'AI Readiness',
    rating: 4.9,
    isActive: true,
    createdDate: '2024-03-05'
  },
  {
    id: 'assess-5',
    name: 'UX Design Principles Test',
    activeUsers: 22,
    enrolledUsers: 89,
    assignedUsers: 36,
    accessType: 'AI Growth',
    category: 'Design',
    licenseType: 'AI Growth',
    rating: 4.5,
    isActive: false,
    createdDate: '2024-02-28'
  },
  {
    id: 'assess-6',
    name: 'Cybersecurity Fundamentals Assessment',
    activeUsers: 35,
    enrolledUsers: 112,
    assignedUsers: 73,
    accessType: 'Enterprise',
    category: 'Security',
    licenseType: 'Enterprise',
    rating: 4.8,
    isActive: true,
    createdDate: '2024-01-08'
  },
  {
    id: 'assess-7',
    name: 'Python Programming Basics',
    activeUsers: 41,
    enrolledUsers: 156,
    assignedUsers: 92,
    accessType: 'AI Readiness',
    category: 'Programming',
    licenseType: 'AI Readiness',
    rating: 4.7,
    isActive: true,
    createdDate: '2024-01-30'
  },
  {
    id: 'assess-8',
    name: 'Machine Learning Foundations',
    activeUsers: 29,
    enrolledUsers: 87,
    assignedUsers: 54,
    accessType: 'AI Growth',
    category: 'Data Science',
    licenseType: 'AI Growth',
    rating: 4.6,
    isActive: true,
    createdDate: '2024-02-15'
  }
];

type SortOption = 'assessment-a-z' | 'assessment-z-a' | 
                  'most-enrolled' | 'least-enrolled' | 'most-assigned' | 'least-assigned' |
                  'highest-rated' | 'lowest-rated';

interface AllAssessmentProps {
  users?: {
    id: string;
    name: string;
    email: string;
    licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null;
    avatar: string;
  }[];
}

export function AllAssessment({ users = [] }: AllAssessmentProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('assessment-a-z');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [licenseFilter, setLicenseFilter] = useState<string>('all');
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  
  // Assignment modal state
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [selectedAssessmentForAssignment, setSelectedAssessmentForAssignment] = useState<Assessment | null>(null);

  // Get unique categories and license types for filters
  const categories = ['all', ...Array.from(new Set(mockAssessments.map(a => a.category)))];
  const licenseTypes = ['all', ...Array.from(new Set(mockAssessments.map(a => a.licenseType)))];

  // Filter and sort assessments
  const filteredAndSortedAssessments = mockAssessments
    .filter(assessment => {
      const matchesSearch = assessment.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || assessment.category === categoryFilter;
      const matchesLicense = licenseFilter === 'all' || assessment.licenseType === licenseFilter;
      return matchesSearch && matchesCategory && matchesLicense;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'assessment-a-z':
          return a.name.localeCompare(b.name);
        case 'assessment-z-a':
          return b.name.localeCompare(a.name);
        case 'most-enrolled':
          return b.enrolledUsers - a.enrolledUsers;
        case 'least-enrolled':
          return a.enrolledUsers - b.enrolledUsers;
        case 'most-assigned':
          return b.assignedUsers - a.assignedUsers;
        case 'least-assigned':
          return a.assignedUsers - b.assignedUsers;
        case 'highest-rated':
          return b.rating - a.rating;
        case 'lowest-rated':
          return a.rating - b.rating;
        default:
          return 0;
      }
    });

  const getAccessTypeBadgeColor = (accessType: string) => {
    switch (accessType) {
      case 'AI Growth':
        return 'bg-[color:var(--color-warning-light)] text-[color:var(--color-warning-text)] hover:bg-[color:var(--color-warning-light)]';
      case 'AI Readiness':
        return 'bg-[color:var(--color-brand-muted)] text-[color:var(--color-brand)] hover:bg-[color:var(--color-brand-muted)]';
      case 'Enterprise':
        return 'bg-[color:var(--color-info-light)] text-[color:var(--color-info)] hover:bg-[color:var(--color-info-light)]';
      default:
        return 'bg-[color:var(--color-muted)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-muted)]';
    }
  };

  const getSortLabel = (sortValue: SortOption) => {
    const labels: Record<SortOption, string> = {
      'assessment-a-z': 'Assessment (A-Z)',
      'assessment-z-a': 'Assessment (Z-A)',
      'most-enrolled': 'Most enrolled users',
      'least-enrolled': 'Least enrolled users',
      'most-assigned': 'Most assigned users',
      'least-assigned': 'Least assigned users',
      'highest-rated': 'Highest rated',
      'lowest-rated': 'Lowest rated'
    };
    return labels[sortValue];
  };

  const handleDropdownClick = (assessmentId: string) => {
    setOpenDropdown(openDropdown === assessmentId ? null : assessmentId);
  };

  // Create assessment objects with all required fields for modal
  const createAssessmentForModal = (assessment: Assessment) => {
    return {
      id: assessment.id,
      name: assessment.name,
      description: `Evaluate your skills and knowledge in ${assessment.category}. This assessment helps identify areas for improvement and measures your proficiency.`,
      duration: '30 minutes',
      difficulty: 'Intermediate' as const,
      category: assessment.category,
      rating: assessment.rating,
      ratingCount: Math.floor(Math.random() * 10000) + 1000,
      accessTypes: [assessment.accessType],
      thumbnail: `https://images.unsplash.com/photo-${Math.floor(Math.random() * 1000000000000)}?w=400&h=225&fit=crop`
    };
  };

  const handleAction = (action: string, assessment: Assessment) => {
    console.log(`Action: ${action} on assessment: ${assessment.name}`);
    setOpenDropdown(null);
    
    switch (action) {
      case 'assign':
        // Open assignment modal
        const assessmentForModal = createAssessmentForModal(assessment);
        setSelectedAssessmentForAssignment(assessmentForModal);
        setAssignModalOpen(true);
        break;
      case 'recommend':
        // Handle assessment recommendation
        break;
      case 'share-teams':
        // Handle share to MS Teams
        break;
      case 'share-slack':
        // Handle share to Slack
        break;
      case 'share-workplace':
        // Handle share to Workplace
        break;
      case 'add-category':
        // Handle add to custom category
        break;
      case 'add-path':
        // Handle add to learning path
        break;
      case 'view-activity':
        // Handle view assessment activity
        break;
    }
  };

  const handleCloseAssignModal = () => {
    setAssignModalOpen(false);
    setSelectedAssessmentForAssignment(null);
  };

  // Close dropdowns when clicking outside
  const handleOutsideClick = () => {
    setOpenDropdown(null);
  };

  return (
    <div className="max-w-7xl ml-[16px] mr-auto space-y-6 px-[24px] py-[21px]" onClick={handleOutsideClick}>
      {/* Page Header */}
      <div className="space-y-3">
        <h1 className="font-[family-name:var(--font-family-bold)] text-[length:var(--text-2xl)] text-foreground leading-[38.4px]">
          All Assessment
        </h1>
        <p className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-lg)] text-foreground leading-[25.2px]">
          View and manage all assessment available in your organization. Assign assessment, track engagement and analyze learning outcomes.{" "}
          <a 
            href="/blog/assessment-management" 
            className="text-brand underline hover:no-underline inline-flex items-center gap-1"
          >
            Learn more
            <ExternalLink className="w-4 h-4" />
          </a>
        </p>
      </div>

      {/* Search and Filters Section */}
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <Input
            type="text"
            placeholder="Search for assessment"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 w-full border border-border-strong rounded-md font-[family-name:var(--font-family-regular)] text-[length:var(--text-base)] leading-[22.4px] placeholder:text-muted-foreground"
          />
        </div>

        {/* Sort and Filters */}
        <div className="flex flex-wrap gap-3 items-center">
          {/* Sort Dropdown */}
          <Select value={sortBy} onValueChange={(value: SortOption) => setSortBy(value)}>
            <SelectTrigger className="w-[200px] border border-border-strong font-[family-name:var(--font-family-regular)] text-[length:var(--text-base)] leading-[22.4px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="assessment-a-z">Assessment (A-Z)</SelectItem>
              <SelectItem value="assessment-z-a">Assessment (Z-A)</SelectItem>
              <SelectItem value="most-enrolled">Most enrolled users</SelectItem>
              <SelectItem value="least-enrolled">Least enrolled users</SelectItem>
              <SelectItem value="most-assigned">Most assigned users</SelectItem>
              <SelectItem value="least-assigned">Least assigned users</SelectItem>
              <SelectItem value="highest-rated">Highest rated</SelectItem>
              <SelectItem value="lowest-rated">Lowest rated</SelectItem>
            </SelectContent>
          </Select>

          {/* Category Filter */}
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-[150px] border border-border-strong font-[family-name:var(--font-family-regular)] text-[length:var(--text-base)] leading-[22.4px]">
              <Filter className="w-4 h-4" />
              <SelectValue placeholder="Categories" />
            </SelectTrigger>
            <SelectContent>
              {categories.map(category => (
                <SelectItem key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* License Type Filter */}
          <Select value={licenseFilter} onValueChange={setLicenseFilter}>
            <SelectTrigger className="w-[150px] border border-border-strong font-[family-name:var(--font-family-regular)] text-[length:var(--text-base)] leading-[22.4px]">
              <Filter className="w-4 h-4" />
              <SelectValue placeholder="License type" />
            </SelectTrigger>
            <SelectContent>
              {licenseTypes.map(license => (
                <SelectItem key={license} value={license}>
                  {license === 'all' ? 'All License Types' : license}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <p className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-base)] text-muted-foreground leading-[22.4px]">
          Showing {filteredAndSortedAssessments.length} of {mockAssessments.length} assessments
        </p>
        
        <div className="flex items-center gap-2 text-[length:var(--text-sm)] text-muted-foreground">
          <span>Sorted by:</span>
          <span className="font-[family-name:var(--font-family-bold)] text-foreground">
            {getSortLabel(sortBy)}
          </span>
        </div>
      </div>

      {/* Assessment Table */}
      <div className="bg-card border border-border-strong rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-surface border-b border-border-strong">
                <th className="text-left px-6 py-4 font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] text-foreground leading-[18.2px]">
                  Assessment name
                </th>
                <th className="text-left px-6 py-4 font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] text-foreground leading-[18.2px]">
                  Active users
                </th>
                <th className="text-left px-6 py-4 font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] text-foreground leading-[18.2px]">
                  Completed by
                </th>
                <th className="text-left px-6 py-4 font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] text-foreground leading-[18.2px]">
                  Assigned users
                </th>
                <th className="text-left px-6 py-4 font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] text-foreground leading-[18.2px]">
                  Access type
                </th>
                <th className="text-center px-6 py-4 font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] text-foreground leading-[18.2px]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredAndSortedAssessments.length > 0 ? (
                filteredAndSortedAssessments.map((assessment, index) => (
                  <tr key={assessment.id} className={`border-b border-border-strong hover:bg-surface transition-colors ${index % 2 === 0 ? 'bg-card' : 'bg-surface'}`}>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <div className="flex items-center gap-2">
                          <span className="font-[family-name:var(--font-family-bold)] text-[length:var(--text-base)] text-foreground leading-[22.4px]">
                            {assessment.name}
                          </span>
                          {!assessment.isActive && (
                            <Badge variant="secondary" className="text-[length:var(--text-xs)] px-2 py-0.5">
                              Inactive
                            </Badge>
                          )}
                        </div>
                        <span className="text-[length:var(--text-sm)] text-muted-foreground leading-[19.6px] mt-1">
                          {assessment.category} • Rating: {assessment.rating}/5.0
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-base)] text-foreground leading-[22.4px]">
                        {assessment.activeUsers}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-base)] text-foreground leading-[22.4px]">
                        {assessment.enrolledUsers}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-base)] text-foreground leading-[22.4px]">
                        {assessment.assignedUsers}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <Badge 
                        className={`text-[length:var(--text-xs)] px-2 py-1 ${getAccessTypeBadgeColor(assessment.accessType)}`}
                      >
                        {assessment.accessType}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-center relative" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => handleDropdownClick(assessment.id)}
                        className="p-1 hover:bg-accent rounded transition-colors"
                      >
                        <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                      </button>

                      {openDropdown === assessment.id && (
                        <div className="absolute top-full right-0 mt-1 bg-card border border-border-strong rounded-lg shadow-lg z-20 min-w-[220px]">
                          <div className="py-1">
                            <button
                              onClick={() => handleAction('assign', assessment)}
                              className="w-full text-left px-4 py-3 text-[length:var(--text-sm)] font-[family-name:var(--font-family-regular)] text-foreground hover:bg-surface transition-colors flex items-center gap-3"
                            >
                              <Calendar className="w-4 h-4" />
                              Assign
                            </button>
                            <button
                              onClick={() => handleAction('recommend', assessment)}
                              className="w-full text-left px-4 py-3 text-[length:var(--text-sm)] font-[family-name:var(--font-family-regular)] text-foreground hover:bg-surface transition-colors flex items-center gap-3"
                            >
                              <Share2 className="w-4 h-4" />
                              Recommend
                            </button>
                            <button
                              onClick={() => handleAction('share-teams', assessment)}
                              className="w-full text-left px-4 py-3 text-[length:var(--text-sm)] font-[family-name:var(--font-family-regular)] text-foreground hover:bg-surface transition-colors flex items-center gap-3"
                            >
                              <MessageSquare className="w-4 h-4" />
                              Share to MS Teams
                            </button>
                            <button
                              onClick={() => handleAction('share-slack', assessment)}
                              className="w-full text-left px-4 py-3 text-[length:var(--text-sm)] font-[family-name:var(--font-family-regular)] text-foreground hover:bg-surface transition-colors flex items-center gap-3"
                            >
                              <MessageSquare className="w-4 h-4" />
                              Share to Slack
                            </button>
                            <button
                              onClick={() => handleAction('share-workplace', assessment)}
                              className="w-full text-left px-4 py-3 text-[length:var(--text-sm)] font-[family-name:var(--font-family-regular)] text-foreground hover:bg-surface transition-colors flex items-center gap-3"
                            >
                              <Users className="w-4 h-4" />
                              Share to Workplace
                            </button>
                            
                            {/* Separator */}
                            <div className="border-t border-border-strong my-1"></div>
                            
                            <button
                              onClick={() => handleAction('add-category', assessment)}
                              className="w-full text-left px-4 py-3 text-[length:var(--text-sm)] font-[family-name:var(--font-family-regular)] text-foreground hover:bg-surface transition-colors flex items-center gap-3"
                            >
                              <FolderPlus className="w-4 h-4" />
                              Add to custom category
                            </button>
                            <button
                              onClick={() => handleAction('add-path', assessment)}
                              className="w-full text-left px-4 py-3 text-[length:var(--text-sm)] font-[family-name:var(--font-family-regular)] text-foreground hover:bg-surface transition-colors flex items-center gap-3"
                            >
                              <Plus className="w-4 h-4" />
                              Add to learning path
                            </button>
                            <button
                              onClick={() => handleAction('view-activity', assessment)}
                              className="w-full text-left px-4 py-3 text-[length:var(--text-sm)] font-[family-name:var(--font-family-regular)] text-foreground hover:bg-surface transition-colors flex items-center gap-3"
                            >
                              <BarChart3 className="w-4 h-4" />
                              View assessment activity
                            </button>
                          </div>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="text-muted-foreground text-[length:var(--text-lg)]">No assessments found</div>
                      <div className="text-muted-foreground text-[length:var(--text-sm)]">
                        Try adjusting your search or filter criteria
                      </div>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Assignment Modal */}
      {selectedAssessmentForAssignment && (
        <AssignAssessmentModal
          isOpen={assignModalOpen}
          onClose={handleCloseAssignModal}
          assessment={selectedAssessmentForAssignment}
          users={users}
        />
      )}
    </div>
  );
}