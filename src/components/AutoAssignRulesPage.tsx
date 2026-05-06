import { useState, useMemo } from "react";
import { Search, ChevronDown, MoreHorizontal, FileText, Users, Calendar, Share2, Plus, Folder, Route, Activity, Eye, X, Trash2 } from "lucide-react";
import { AssignCourseModal } from "./AssignCourseModal";
import { AssignmentStepperModal } from "./AssignmentStepperModal";

interface AutoAssignRule {
  id: string;
  contentName: string;
  contentType: 'Course' | 'Path' | 'Lab' | 'Assessment' | 'Badge';
  assignedTo: string[];
  message: string;
  dueDate: string | null;
  status: 'Active' | 'Deactivated';
  lastAssigned: {
    date: string;
    adminName: string;
  };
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

interface AutoAssignRulesPageProps {
  users?: User[];
  userAssignments?: UserAssignment[];
  onAddAssignments?: (assignments: UserAssignment[]) => void;
}

// Mock auto-assign rules data
const mockAutoAssignRules: AutoAssignRule[] = [
  {
    id: 'rule-1',
    contentName: '100 Days of Code: The Complete Python Pro Bootcamp',
    contentType: 'Course',
    assignedTo: ['Kashish Test group'],
    message: 'Hello,\n\nThis course will help you master Python programming fundamentals.',
    dueDate: null,
    status: 'Active',
    lastAssigned: {
      date: 'February 26, 2025',
      adminName: 'Kashish Mehrotra testing looooooooooooooooong name'
    }
  },
  {
    id: 'rule-2',
    contentName: 'The Complete Full-Stack Web Development Bootcamp',
    contentType: 'Course',
    assignedTo: ['Kashish Test group'],
    message: 'Hello,\n\nWelcome to the full-stack development journey.',
    dueDate: null,
    status: 'Deactivated',
    lastAssigned: {
      date: 'February 26, 2025',
      adminName: 'Kashish Mehrotra testing looooooooooooooooong name'
    }
  },
  {
    id: 'rule-3',
    contentName: 'Unavailable course',
    contentType: 'Course',
    assignedTo: ['Kashish Test group'],
    message: '',
    dueDate: null,
    status: 'Deactivated',
    lastAssigned: {
      date: 'February 26, 2025',
      adminName: 'Kashish Mehrotra testing looooooooooooooooong name'
    }
  },
  {
    id: 'rule-4',
    contentName: 'Complete Guitar Lessons System - Beginner to Advanced',
    contentType: 'Course',
    assignedTo: ['Kashish Test group'],
    message: 'Hello,\n\nStart your guitar learning journey today.',
    dueDate: null,
    status: 'Active',
    lastAssigned: {
      date: 'February 26, 2025',
      adminName: 'Kashish Mehrotra testing looooooooooooooooong name'
    }
  },
  {
    id: 'rule-5',
    contentName: 'Machine Learning A-Z: AI, Python & R + ChatGPT Prize [2025]',
    contentType: 'Course',
    assignedTo: ['Cris and only cris'],
    message: 'Hello,\n\nDive into the world of machine learning and AI.',
    dueDate: 'After 30 days',
    status: 'Deactivated',
    lastAssigned: {
      date: 'November 13, 2024',
      adminName: '강무경'
    }
  },
  {
    id: 'rule-6',
    contentName: 'The Ultimate Hands-On Hadoop: Tame your Big Data!',
    contentType: 'Course',
    assignedTo: ['Cris and only cris'],
    message: 'Hello,\n\nMaster big data processing with Hadoop.',
    dueDate: null,
    status: 'Deactivated',
    lastAssigned: {
      date: 'December 7, 2022',
      adminName: '강무경'
    }
  },
  {
    id: 'rule-7',
    contentName: 'Machine Learning A-Z: AI, Python & R + ChatGPT Prize [2025]',
    contentType: 'Course',
    assignedTo: ['Bulk testing Group 2'],
    message: 'Hello,\n\nAdvanced machine learning techniques await.',
    dueDate: null,
    status: 'Deactivated',
    lastAssigned: {
      date: 'December 8, 2021',
      adminName: 'Itfe Leahy'
    }
  },
  // Add some mock data for other content types
  {
    id: 'rule-path-1',
    contentName: 'Full Stack Developer Learning Path',
    contentType: 'Path',
    assignedTo: ['Development Team'],
    message: 'Hello,\n\nThis learning path will guide you through full-stack development.',
    dueDate: 'After 45 days',
    status: 'Active',
    lastAssigned: {
      date: 'January 15, 2025',
      adminName: 'Sarah Johnson'
    }
  },
  {
    id: 'rule-lab-1',
    contentName: 'AWS Cloud Architecture Lab',
    contentType: 'Lab',
    assignedTo: ['DevOps Team'],
    message: 'Hello,\n\nPractice AWS cloud architecture concepts.',
    dueDate: null,
    status: 'Active',
    lastAssigned: {
      date: 'January 10, 2025',
      adminName: 'Michael Chen'
    }
  },
  {
    id: 'rule-assessment-1',
    contentName: 'Python Fundamentals Assessment',
    contentType: 'Assessment',
    assignedTo: ['New Hires'],
    message: 'Hello,\n\nComplete this assessment to demonstrate your Python knowledge.',
    dueDate: 'After 7 days',
    status: 'Active',
    lastAssigned: {
      date: 'February 1, 2025',
      adminName: 'HR Team'
    }
  },
  {
    id: 'rule-badge-1',
    contentName: 'JavaScript Expert Badge',
    contentType: 'Badge',
    assignedTo: ['Frontend Team'],
    message: 'Hello,\n\nEarn this badge to showcase your JavaScript expertise.',
    dueDate: null,
    status: 'Active',
    lastAssigned: {
      date: 'January 20, 2025',
      adminName: 'Tech Lead'
    }
  }
];

export function AutoAssignRulesPage({ 
  users = [], 
  userAssignments = [],
  onAddAssignments
}: AutoAssignRulesPageProps) {
  const [activeTab, setActiveTab] = useState<'Courses' | 'Learning paths' | 'Labs' | 'Assessments' | 'Badges'>('Courses');
  const [searchTerm, setSearchTerm] = useState('');
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [viewMessageId, setViewMessageId] = useState<string | null>(null);
  const [rules, setRules] = useState<AutoAssignRule[]>(mockAutoAssignRules);

  // Assignment modal states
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

  const [assignmentStepperModal, setAssignmentStepperModal] = useState(false);

  // Filter rules by content type and search term
  const filteredRules = useMemo(() => {
    const typeMap = {
      'Courses': 'Course',
      'Learning paths': 'Path',
      'Labs': 'Lab',
      'Assessments': 'Assessment',
      'Badges': 'Badge'
    };
    
    return rules.filter(rule => {
      const matchesType = rule.contentType === typeMap[activeTab];
      const matchesSearch = searchTerm === '' || 
        rule.contentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rule.assignedTo.some(group => group.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchesType && matchesSearch;
    });
  }, [activeTab, searchTerm, rules]);

  const handleDropdownClick = (ruleId: string) => {
    setOpenDropdown(openDropdown === ruleId ? null : ruleId);
  };

  const handleViewMessage = (ruleId: string) => {
    setViewMessageId(viewMessageId === ruleId ? null : ruleId);
    setOpenDropdown(null);
  };

  const handleStatusChange = (ruleId: string, newStatus: 'Active' | 'Deactivated') => {
    setRules(prevRules => 
      prevRules.map(rule => 
        rule.id === ruleId ? { ...rule, status: newStatus } : rule
      )
    );
    setOpenDropdown(null);
  };

  const handleDeleteRule = (ruleId: string) => {
    setRules(prevRules => prevRules.filter(rule => rule.id !== ruleId));
    setOpenDropdown(null);
  };

  const handleAssignClick = (rule: AutoAssignRule) => {
    if (rule.contentType === 'Assessment') {
      setAssignmentStepperModal(true);
    } else if (rule.contentType === 'Course') {
      // Map rule to course format for assignment
      const accessTypes = ['Enterprise']; // Default access types, could be derived from rule
      setAssignCourseModal({
        isOpen: true,
        courseId: rule.id,
        courseName: rule.contentName,
        accessTypes: accessTypes
      });
    } else {
      // For other content types, log for now (could implement specific modals)
      console.log(`Assign ${rule.contentType}: ${rule.contentName}`);
    }
    setOpenDropdown(null);
  };

  const handleAction = (action: string, ruleId: string) => {
    const rule = rules.find(r => r.id === ruleId);
    if (!rule) return;

    console.log(`Action: ${action} on rule: ${ruleId}`);
    setOpenDropdown(null);
    
    switch (action) {
      case 'deactivate':
        handleStatusChange(ruleId, 'Deactivated');
        break;
      case 'activate':
        handleStatusChange(ruleId, 'Active');
        break;
      case 'delete':
        handleDeleteRule(ruleId);
        break;
      case 'assign':
        handleAssignClick(rule);
        break;
      case 'recommend':
        // Handle recommend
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
        // Handle view course activity
        break;
    }
  };

  return (
    <div className="max-w-7xl ml-[24px] space-y-6 px-[24px] py-[21px]">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="font-[family:var(--font-family-bold)] text-[length:var(--text-2xl)] text-[color:var(--color-foreground)] leading-[38.4px]">
          Auto-assign rules
        </h1>
        <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-lg)] text-[color:var(--color-muted-foreground)] leading-[25.2px]">
          View and manage auto-assign rules for groups. When new users are added to a group or join your organization, they'll automatically receive assigned content and email notifications.{' '}
          <a href="#" className="text-[color:var(--color-brand)] underline hover:no-underline">
            Learn more
          </a>
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-[color:var(--color-border-strong)]">
        <nav className="flex gap-8">
          {(['Courses', 'Learning paths', 'Labs', 'Assessments', 'Badges'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-1 py-3 border-b-2 text-[length:var(--text-base)] leading-[22.4px] transition-colors ${
                activeTab === tab 
                  ? 'border-[color:var(--color-foreground)] text-[color:var(--color-foreground)] font-[family:var(--font-family-bold)]' 
                  : 'border-transparent text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)] font-[family:var(--font-family-regular)]'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      {/* Search Only */}
      <div className="flex items-center justify-between gap-4">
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
      </div>

      {/* Content */}
      <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg overflow-hidden">
        {filteredRules.length > 0 ? (
          <div className="space-y-0">
            {/* Table Header */}
            <div className="bg-[color:var(--color-surface)] border-b border-[color:var(--color-border-strong)] p-4">
              <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-3 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                  {activeTab.slice(0, -1)} name
                </div>
                <div className="col-span-2 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                  Assigned to
                </div>
                <div className="col-span-1 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                  Message
                </div>
                <div className="col-span-1 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                  Due date
                </div>
                <div className="col-span-1 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                  Status
                </div>
                <div className="col-span-3 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                  Last assigned
                </div>
                <div className="col-span-1"></div>
              </div>
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-[color:var(--color-border-strong)]">
              {filteredRules.map((rule) => (
                <div key={rule.id} className="space-y-0">
                  <div className="p-4 hover:bg-[color:var(--color-surface)] transition-colors">
                    <div className="grid grid-cols-12 gap-4 items-center">
                      {/* Content Name */}
                      <div className="col-span-3">
                        <button className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-brand)] leading-[19.6px] text-left hover:underline">
                          {rule.contentName}
                        </button>
                      </div>

                      {/* Assigned To */}
                      <div className="col-span-2">
                        <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">
                          {rule.assignedTo.join(', ')}
                        </span>
                      </div>

                      {/* Message */}
                      <div className="col-span-1">
                        {rule.message ? (
                          <button
                            onClick={() => handleViewMessage(rule.id)}
                            className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-brand)] leading-[19.6px] hover:underline"
                          >
                            View
                          </button>
                        ) : (
                          <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px]">
                            -
                          </span>
                        )}
                      </div>

                      {/* Due Date */}
                      <div className="col-span-1">
                        <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px]">
                          {rule.dueDate || '-'}
                        </span>
                      </div>

                      {/* Status */}
                      <div className="col-span-1">
                        <span className={`px-2 py-1 rounded-full text-[length:var(--text-xs)] font-[family:var(--font-family-bold)] ${
                          rule.status === 'Active' 
                            ? 'bg-[color:var(--color-success-light)] text-[color:var(--color-success-dark)] border border-[color:var(--color-success)]'
                            : 'bg-[color:var(--color-surface)] text-[color:var(--color-muted-foreground)] border border-[color:var(--color-border-strong)]'
                        }`}>
                          {rule.status}
                        </span>
                      </div>

                      {/* Last Assigned */}
                      <div className="col-span-3">
                        <div className="space-y-1">
                          <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">
                            {rule.lastAssigned.date}
                          </div>
                          <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] leading-[16.8px] truncate">
                            by {rule.lastAssigned.adminName}
                          </div>
                        </div>
                      </div>

                      {/* More Options */}
                      <div className="col-span-1 relative">
                        <button
                          onClick={() => handleDropdownClick(rule.id)}
                          className="p-1 hover:bg-[color:var(--color-accent)] rounded transition-colors"
                        >
                          <MoreHorizontal className="w-4 h-4 text-[color:var(--color-muted-foreground)]" />
                        </button>

                        {openDropdown === rule.id && (
                          <div className="absolute top-full right-0 mt-1 bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg shadow-lg z-20 min-w-[220px]">
                            <div className="py-1">
                              {rule.status === 'Active' ? (
                                <button
                                  onClick={() => handleAction('deactivate', rule.id)}
                                  className="w-full text-left px-4 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors"
                                >
                                  Deactivate rule
                                </button>
                              ) : (
                                <>
                                  <button
                                    onClick={() => handleAction('activate', rule.id)}
                                    className="w-full text-left px-4 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors"
                                  >
                                    Activate rule
                                  </button>
                                  <button
                                    onClick={() => handleAction('delete', rule.id)}
                                    className="w-full text-left px-4 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-destructive)] hover:bg-[color:var(--color-destructive-light)] transition-colors flex items-center gap-2"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                    Delete rule
                                  </button>
                                </>
                              )}
                              <button
                                onClick={() => handleAction('assign', rule.id)}
                                className="w-full text-left px-4 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors"
                              >
                                Assign
                              </button>
                              <button
                                onClick={() => handleAction('recommend', rule.id)}
                                className="w-full text-left px-4 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors"
                              >
                                Recommend
                              </button>
                              <div className="border-t border-[color:var(--color-border-strong)] my-1"></div>
                              <button
                                onClick={() => handleAction('share-teams', rule.id)}
                                className="w-full text-left px-4 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors"
                              >
                                Share to MS Teams
                              </button>
                              <button
                                onClick={() => handleAction('share-slack', rule.id)}
                                className="w-full text-left px-4 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors"
                              >
                                Share to Slack
                              </button>
                              <button
                                onClick={() => handleAction('share-workplace', rule.id)}
                                className="w-full text-left px-4 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors"
                              >
                                Share to Workplace
                              </button>
                              <div className="border-t border-[color:var(--color-border-strong)] my-1"></div>
                              <button
                                onClick={() => handleAction('add-category', rule.id)}
                                className="w-full text-left px-4 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors"
                              >
                                Add to custom category
                              </button>
                              <button
                                onClick={() => handleAction('add-path', rule.id)}
                                className="w-full text-left px-4 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors"
                              >
                                Add to learning path
                              </button>
                              <button
                                onClick={() => handleAction('view-activity', rule.id)}
                                className="w-full text-left px-4 py-2 text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors"
                              >
                                View {activeTab.slice(0, -1).toLowerCase()} activity
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Message Preview */}
                  {viewMessageId === rule.id && rule.message && (
                    <div className="bg-[color:var(--color-surface)] border-t border-[color:var(--color-border-strong)] p-4">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2 flex-1">
                          <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                            Message Preview
                          </div>
                          <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px] whitespace-pre-wrap">
                            {rule.message}
                          </div>
                        </div>
                        <button
                          onClick={() => setViewMessageId(null)}
                          className="p-1 hover:bg-[color:var(--color-accent)] rounded transition-colors ml-2"
                        >
                          <X className="w-4 h-4 text-[color:var(--color-muted-foreground)]" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <FileText className="w-12 h-12 text-[color:var(--color-placeholder)] mx-auto mb-4" />
            <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)] mb-2">
              No auto-assign rules found
            </h3>
            <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)] mb-4">
              {searchTerm 
                ? `No auto-assign rules match your search for "${searchTerm}" in ${activeTab.toLowerCase()}.`
                : `No auto-assign rules have been created for ${activeTab.toLowerCase()} yet.`
              }
            </p>
          </div>
        )}
      </div>

      {/* Assignment Modals */}
      <AssignCourseModal
        isOpen={assignCourseModal.isOpen}
        onClose={() => setAssignCourseModal(prev => ({ ...prev, isOpen: false }))}
        courseName={assignCourseModal.courseName}
        courseId={assignCourseModal.courseId}
        users={users}
        userAssignments={userAssignments}
        onAssignUsers={onAddAssignments}
        accessTypes={assignCourseModal.accessTypes}
      />

      <AssignmentStepperModal
        isOpen={assignmentStepperModal}
        onClose={() => setAssignmentStepperModal(false)}
        users={users}
        onAssignAssessments={onAddAssignments}
      />
    </div>
  );
}