import { useState, useMemo } from 'react';
import { Search, MoreHorizontal, FileText, Users as UsersIcon, Share2, Plus, Calendar, Check, X, Eye, UserCog, ArrowLeftRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from "sonner@2.0.3";

export interface CustomCourse {
  id: string;
  name: string;
  thumbnail: string;
  status: 'Live' | 'Archived' | 'Pending';
  addedDate: string;
  instructor: string;
  enrollments: number;
  category: string;
  duration: string;
  description: string;
}

interface CustomCoursesProps {
  users?: any[];
  onAddAssignments?: (assignments: any[]) => void;
  onNavigateToCreateCourse?: () => void;
  customCourses?: CustomCourse[];
  onCourseApprovalAction?: (courseId: string, action: 'approve' | 'reject') => void;
}

// Mock custom courses data
const mockCustomCourses: CustomCourse[] = [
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
    description: 'Learn essential B2B sales and marketing skills to excel in business environments.'
  },
  {
    id: 'custom-2',
    name: 'Fabih Test 2',
    thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=225&fit=crop',
    status: 'Live',
    addedDate: 'February 19, 2025',
    instructor: 'Fabih Orhan',
    enrollments: 2,
    category: 'Development',
    duration: '2 hours',
    description: 'Advanced testing methodologies and quality assurance practices.'
  },
  {
    id: 'custom-3',
    name: 'Master the Art of Calligraphy',
    thumbnail: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=225&fit=crop',
    status: 'Live', 
    addedDate: 'January 30, 2025',
    instructor: 'Lawanya Ramachandran',
    enrollments: 0,
    category: 'Arts & Design',
    duration: '4 hours',
    description: 'Develop beautiful handwriting skills through traditional and modern calligraphy techniques.'
  },
  {
    id: 'custom-4',
    name: 'Django',
    thumbnail: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=225&fit=crop',
    status: 'Live',
    addedDate: 'December 5, 2024',
    instructor: 'Eren',
    enrollments: 1,
    category: 'Development',
    duration: '8 hours',
    description: 'Comprehensive Django web framework course for building scalable web applications.'
  },
  {
    id: 'custom-5',
    name: 'Genuxus',
    thumbnail: 'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=400&h=225&fit=crop',
    status: 'Live',
    addedDate: 'November 25, 2024',
    instructor: 'Martin Bachwerk',
    enrollments: 0,
    category: 'Development',
    duration: '6 hours',
    description: 'Learn modern development practices with Genuxus platform.'
  },
  {
    id: 'custom-6',
    name: 'Decision Analysis with Excel',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=225&fit=crop',
    status: 'Live',
    addedDate: 'October 30, 2024',
    instructor: 'Eren, Yasin KANSU',
    enrollments: 1,
    category: 'Business',
    duration: '5 hours',
    description: 'Advanced Excel techniques for business decision making and data analysis.'
  },
  {
    id: 'custom-7',
    name: 'Advanced Leadership Strategies',
    thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=225&fit=crop',
    status: 'Pending',
    addedDate: 'January 15, 2025',
    instructor: 'Sarah Johnson',
    enrollments: 0,
    category: 'Leadership',
    duration: '6 hours',
    description: 'Develop advanced leadership skills for modern workplace challenges.'
  },
  {
    id: 'custom-8',
    name: 'AI Ethics and Governance',
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=225&fit=crop',
    status: 'Pending',
    addedDate: 'January 20, 2025',
    instructor: 'Dr. Michael Chen',
    enrollments: 0,
    category: 'AI/Ethics',
    duration: '4.5 hours',
    description: 'Understanding ethical implications and governance frameworks for AI implementation.'
  }
];

export function CustomCourses({ users = [], onAddAssignments, onNavigateToCreateCourse, customCourses = mockCustomCourses, onCourseApprovalAction }: CustomCoursesProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  // Filter courses based on search
  const filteredCourses = useMemo(() => {
    return customCourses.filter(course => {
      const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           course.instructor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           course.category.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesSearch;
    });
  }, [searchTerm, customCourses]);

  // Separate live/archived courses from pending courses
  const activeCourses = filteredCourses.filter(course => course.status !== 'Pending');
  const pendingCourses = filteredCourses.filter(course => course.status === 'Pending');

  // Close dropdown when clicking outside
  const handleOutsideClick = () => {
    setOpenDropdown(null);
  };

  // Action handlers
  const handleAction = (action: string, courseId: string, courseName: string) => {
    setOpenDropdown(null);
    
    switch (action) {
      case 'assign':
        toast.success('Assignment feature opened', {
          description: `Ready to assign "${courseName}" to users.`,
          duration: 3000,
        });
        break;
      case 'recommend':
        toast.success('Course recommended', {
          description: `"${courseName}" has been added to recommendations.`,
          duration: 3000,
        });
        break;
      case 'share-teams':
        toast.success('Shared to MS Teams', {
          description: `"${courseName}" has been shared to Microsoft Teams.`,
          duration: 3000,
        });
        break;
      case 'share-slack':
        toast.success('Shared to Slack', {
          description: `"${courseName}" has been shared to Slack.`,
          duration: 3000,
        });
        break;
      case 'share-workplace':
        toast.success('Shared to Workplace', {
          description: `"${courseName}" has been shared to Workplace.`,
          duration: 3000,
        });
        break;
      case 'add-category':
        toast.success('Category assignment', {
          description: `Ready to add "${courseName}" to a custom category.`,
          duration: 3000,
        });
        break;
      case 'add-path':
        toast.success('Learning path assignment', {
          description: `Ready to add "${courseName}" to a learning path.`,
          duration: 3000,
        });
        break;
      case 'view-activity':
        toast.success('Course activity opened', {
          description: `Viewing activity data for "${courseName}".`,
          duration: 3000,
        });
        break;
      case 'transfer-ownership':
        toast.success('Transfer ownership', {
          description: `Ready to transfer ownership of "${courseName}".`,
          duration: 3000,
        });
        break;
      default:
        break;
    }
  };

  const handleApprovalAction = (courseId: string, courseName: string, action: 'approve' | 'reject') => {
    // Call the parent handler to update the global state
    if (onCourseApprovalAction) {
      onCourseApprovalAction(courseId, action);
    }
    
    // Show appropriate toast notification
    if (action === 'approve') {
      toast.success('Course approved', {
        description: `"${courseName}" has been approved and is now live.`,
        duration: 4000,
      });
    } else {
      toast.error('Course rejected', {
        description: `"${courseName}" has been rejected and removed from pending list.`,
        duration: 4000,
      });
    }
  };

  const getStatusBadge = (status: 'Live' | 'Archived' | 'Pending') => {
    switch (status) {
      case 'Live':
        return (
          <span className="inline-flex items-center px-2 py-1 rounded text-[length:var(--text-xs)] font-[family:var(--font-family-bold)] bg-[color:var(--color-info-light)] text-[color:var(--color-info)] border border-[color:var(--color-info)]">
            Live
          </span>
        );
      case 'Archived':
        return (
          <span className="inline-flex items-center px-2 py-1 rounded text-[length:var(--text-xs)] font-[family:var(--font-family-bold)] bg-[color:var(--color-surface)] text-[color:var(--color-muted-foreground)] border border-[color:var(--color-border-strong)]">
            Archived
          </span>
        );
      case 'Pending':
        return (
          <span className="inline-flex items-center px-2 py-1 rounded text-[length:var(--text-xs)] font-[family:var(--font-family-bold)] bg-[color:var(--color-warning-light)] text-[color:var(--color-warning-text)] border border-[color:var(--color-warning-border)]">
            Pending
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-7xl ml-[16px] mr-auto space-y-6 px-[24px] py-[21px]" onClick={handleOutsideClick}>
      {/* Header */}
      <div className="space-y-2">
        <h1 className="font-[family:var(--font-family-bold)] text-[length:var(--text-2xl)] text-[color:var(--color-foreground)] leading-[38.4px]">
          Custom courses
        </h1>
        <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-lg)] text-[color:var(--color-muted-foreground)] leading-[25.2px]">
          Use your organization's experts' knowledge to teach other employees.{' '}
          <a href="#" className="text-[color:var(--color-brand)] underline hover:no-underline">
            Find out more
          </a>
        </p>
      </div>

      {/* Search and Create Course Button */}
      <div className="flex items-center gap-4">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[color:var(--color-placeholder)]" />
          <input
            type="text"
            placeholder="Search courses"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-[color:var(--color-border-strong)] rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-base)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)]"
          />
        </div>
        <button
          onClick={onNavigateToCreateCourse}
          className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-4 py-2 rounded-lg font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] hover:bg-[color:var(--color-brand-hover)] transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Create course
        </button>
      </div>

      {/* Pending Courses Section */}
      {pendingCourses.length > 0 && (
        <div className="space-y-4">
          <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-xl)] text-[color:var(--color-foreground)] leading-[24px]">
            Pending approval ({pendingCourses.length})
          </h2>
          
          <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-[color:var(--color-surface)] border-b border-[color:var(--color-border-strong)]">
                <tr>
                  <th className="text-left px-6 py-4 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                    Course name
                  </th>
                  <th className="text-left px-6 py-4 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                    Instructors
                  </th>
                  <th className="text-left px-6 py-4 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                    Enrollments
                  </th>
                  <th className="w-24 px-6 py-4 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {pendingCourses.map((course, index) => (
                  <tr key={course.id} className={`border-b border-[color:var(--color-border-strong)] hover:bg-[color:var(--color-surface)] transition-colors ${
                    index === pendingCourses.length - 1 ? 'border-b-0' : ''
                  }`}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-8 rounded overflow-hidden flex-shrink-0">
                          <ImageWithFallback
                            src={course.thumbnail}
                            alt={course.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] truncate">
                              {course.name}
                            </h3>
                            {getStatusBadge(course.status)}
                          </div>
                          <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)]">
                            Added on {course.addedDate}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                        {course.instructor}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)]">
                        {course.enrollments}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleApprovalAction(course.id, course.name, 'approve')}
                          className="p-1.5 bg-[color:var(--color-info-light)] text-[color:var(--color-info)] hover:bg-[color:var(--color-info-light)] rounded transition-colors"
                          title="Approve"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleApprovalAction(course.id, course.name, 'reject')}
                          className="p-1.5 bg-[color:var(--color-destructive-light)] text-[color:var(--color-destructive)] hover:bg-[color:var(--color-destructive-light)] rounded transition-colors"
                          title="Reject"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Active Courses Table */}
      {activeCourses.length > 0 && (
        <div className="space-y-4">
          <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-xl)] text-[color:var(--color-foreground)] leading-[24px]">
            All courses ({activeCourses.length})
          </h2>
          
          <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-[color:var(--color-surface)] border-b border-[color:var(--color-border-strong)]">
                <tr>
                  <th className="text-left px-6 py-4 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                    Course name
                  </th>
                  <th className="text-left px-6 py-4 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                    Instructors
                  </th>
                  <th className="text-left px-6 py-4 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                    Enrollments
                  </th>
                  <th className="w-12 px-6 py-4"></th>
                </tr>
              </thead>
              <tbody>
                {activeCourses.map((course, index) => (
                  <tr key={course.id} className={`border-b border-[color:var(--color-border-strong)] hover:bg-[color:var(--color-surface)] transition-colors ${
                    index === activeCourses.length - 1 ? 'border-b-0' : ''
                  }`}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-8 rounded overflow-hidden flex-shrink-0">
                          <ImageWithFallback
                            src={course.thumbnail}
                            alt={course.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] truncate">
                              {course.name}
                            </h3>
                            {getStatusBadge(course.status)}
                          </div>
                          <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)]">
                            Added on {course.addedDate}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                        {course.instructor}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)]">
                        {course.enrollments}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="relative" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={() => setOpenDropdown(openDropdown === course.id ? null : course.id)}
                          className="p-1 hover:bg-[color:var(--color-surface)] rounded transition-colors"
                        >
                          <MoreHorizontal className="w-5 h-5 text-[color:var(--color-muted-foreground)]" />
                        </button>
                        
                        {openDropdown === course.id && (
                          <div className="absolute right-0 top-full mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-20 min-w-[200px]">
                            <div className="py-1">
                              <button
                                onClick={() => handleAction('assign', course.id, course.name)}
                                className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                              >
                                <UsersIcon className="w-4 h-4" />
                                Assign
                              </button>
                              <button
                                onClick={() => handleAction('recommend', course.id, course.name)}
                                className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                              >
                                <Plus className="w-4 h-4" />
                                Recommend
                              </button>
                              <hr className="my-1 border-[color:var(--color-border-strong)]" />
                              <button
                                onClick={() => handleAction('share-teams', course.id, course.name)}
                                className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                              >
                                <Share2 className="w-4 h-4" />
                                Share to MS Teams
                              </button>
                              <button
                                onClick={() => handleAction('share-slack', course.id, course.name)}
                                className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                              >
                                <Share2 className="w-4 h-4" />
                                Share to Slack
                              </button>
                              <button
                                onClick={() => handleAction('share-workplace', course.id, course.name)}
                                className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                              >
                                <Share2 className="w-4 h-4" />
                                Share to Workplace
                              </button>
                              <hr className="my-1 border-[color:var(--color-border-strong)]" />
                              <button
                                onClick={() => handleAction('add-category', course.id, course.name)}
                                className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                              >
                                <FileText className="w-4 h-4" />
                                Add to custom category
                              </button>
                              <button
                                onClick={() => handleAction('add-path', course.id, course.name)}
                                className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                              >
                                <Plus className="w-4 h-4" />
                                Add to learning path
                              </button>
                              <button
                                onClick={() => handleAction('view-activity', course.id, course.name)}
                                className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                              >
                                <Eye className="w-4 h-4" />
                                View course activity
                              </button>
                              <button
                                onClick={() => handleAction('transfer-ownership', course.id, course.name)}
                                className="w-full text-left px-3 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2"
                              >
                                <ArrowLeftRight className="w-4 h-4" />
                                Transfer ownership
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Empty State */}
      {filteredCourses.length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-12 h-12 text-[color:var(--color-placeholder)] mx-auto mb-4" />
          <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)] mb-2">
            No custom courses found
          </h3>
          <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)]">
            {searchTerm 
              ? "Try adjusting your search to find courses."
              : "Custom courses uploaded by your organization will appear here."
            }
          </p>
        </div>
      )}
    </div>
  );
}