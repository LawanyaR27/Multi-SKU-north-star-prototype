import { useState, useMemo } from "react";
import { X, Search, FileCheck, Star } from "lucide-react";
import { ImageWithFallback } from './figma/ImageWithFallback';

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

interface AssessmentBrowserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectAssessment: (assessment: Assessment) => void;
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

export function AssessmentBrowserModal({ isOpen, onClose, onSelectAssessment }: AssessmentBrowserModalProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedAccessType, setSelectedAccessType] = useState<string>('All');

  // Get unique categories and access types
  const categories = useMemo(() => {
    const cats = Array.from(new Set(mockAssessments.map(a => a.category)));
    return ['All', ...cats];
  }, []);

  const accessTypes = useMemo(() => {
    const types = Array.from(new Set(mockAssessments.flatMap(a => a.accessTypes)));
    return ['All', ...types];
  }, []);

  // Filter assessments based on search and filters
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

  const handleSelectAssessment = (assessment: Assessment) => {
    onSelectAssessment(assessment);
    onClose();
  };

  const handleCancel = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSelectedAccessType('All');
    onClose();
  };

  // Get license badge color - using info color consistently
  const getLicenseBadgeColor = () => {
    return 'bg-[color:var(--color-info-light)] text-[color:var(--color-info)] border-[color:var(--color-info)]';
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-[color:var(--color-info-light)] text-[color:var(--color-info)] border-[color:var(--color-info)]';
      case 'Intermediate': return 'bg-[color:var(--color-warning-light)] text-[color:var(--color-warning-text)] border-[color:var(--color-warning-border)]';
      case 'Advanced': return 'bg-[color:var(--color-destructive-light)] text-[color:var(--color-destructive)] border-[color:var(--color-destructive)]';
      default: return 'bg-[color:var(--color-surface)] text-[color:var(--color-foreground)] border-[color:var(--color-border-strong)]';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-[color:var(--color-foreground)]/75 flex items-center justify-center z-50">
      <div className="bg-[color:var(--color-card)] rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto m-4">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[color:var(--color-border-strong)]">
          <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)]">
            Browse assessments
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-[color:var(--color-surface)] rounded transition-colors"
          >
            <X className="w-5 h-5 text-[color:var(--color-muted-foreground)]" />
          </button>
        </div>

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

                          <span className={`px-2 py-1 rounded-full text-[length:var(--text-xs)] font-[family:var(--font-family-bold)] border ${getDifficultyColor(assessment.difficulty)}`}>
                            {assessment.difficulty}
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

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-[color:var(--color-border-strong)]">
          <button
            onClick={handleCancel}
            className="px-4 py-2 text-[color:var(--color-brand)] hover:bg-[color:var(--color-surface)] transition-colors font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] rounded"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}