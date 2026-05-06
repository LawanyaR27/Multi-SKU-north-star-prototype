import { useState } from 'react';
import { Search, ArrowLeft, Filter, Plus, Star, Clock, Users, Home, User, Book, BarChart3, Settings } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from "sonner@2.0.3";
import exampleImage from 'figma:asset/cd74ecd42719ddc69ddca585b5f45bd88c6e60f6.png';

interface Course {
  id: string;
  title: string;
  organization: string;
  thumbnail: string;
  enrollments: number;
  rating: number;
  isLive: boolean;
}

interface CreateCourseProps {
  onBack?: () => void;
}

// Mock course data
const mockCourses: Course[] = [
  {
    id: 'calligraphy-1',
    title: 'Master the Art of Calligraphy',
    organization: 'Only for your organization',
    thumbnail: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=225&fit=crop',
    enrollments: 0,
    rating: 0.00,
    isLive: true
  }
];

export function CreateCourse({ onBack }: CreateCourseProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filteredCourses = mockCourses.filter(course =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.organization.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleNewCourse = () => {
    toast.success('New course creation', {
      description: 'Opening course creation wizard...',
      duration: 3000,
    });
  };

  const handleManageClick = () => {
    if (onBack) {
      onBack();
    }
  };

  return (
    <div className="h-screen flex bg-[color:var(--color-card)]">
      {/* Black Sidebar */}
      <div className="w-[60px] bg-[color:var(--color-foreground)] flex flex-col items-center py-4">
        {/* Logo at top */}
        <div className="w-8 h-8 bg-[color:var(--color-brand)] rounded flex items-center justify-center mb-8">
          <span className="text-[color:var(--color-primary-foreground)] font-[family:var(--font-family-bold)] text-[length:var(--text-sm)]">U</span>
        </div>
        
        {/* Navigation Icons */}
        <div className="flex flex-col gap-6">
          <button className="w-8 h-8 flex items-center justify-center text-[color:var(--color-placeholder)] hover:text-[color:var(--color-primary-foreground)] transition-colors">
            <Home className="w-5 h-5" />
          </button>
          <button className="w-8 h-8 flex items-center justify-center text-[color:var(--color-placeholder)] hover:text-[color:var(--color-primary-foreground)] transition-colors">
            <Book className="w-5 h-5" />
          </button>
          <button className="w-8 h-8 flex items-center justify-center text-[color:var(--color-placeholder)] hover:text-[color:var(--color-primary-foreground)] transition-colors">
            <BarChart3 className="w-5 h-5" />
          </button>
          <button className="w-8 h-8 flex items-center justify-center text-[color:var(--color-placeholder)] hover:text-[color:var(--color-primary-foreground)] transition-colors">
            <User className="w-5 h-5" />
          </button>
          <button className="w-8 h-8 flex items-center justify-center text-[color:var(--color-placeholder)] hover:text-[color:var(--color-primary-foreground)] transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        <div className="h-[60px] bg-[color:var(--color-card)] border-b border-[color:var(--color-border-strong)] flex items-center justify-end px-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={handleManageClick}
              className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] hover:text-[color:var(--color-brand)] transition-colors"
            >
              Manage
            </button>
            <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-placeholder)]">Learner</span>
            <div className="w-8 h-8 bg-[color:var(--color-brand)] rounded-full flex items-center justify-center">
              <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] text-[color:var(--color-primary-foreground)]">U</span>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto bg-[color:var(--color-surface)]">
          <div className="max-w-7xl mx-auto px-6 py-6">
            {/* Page Title */}
            <h1 className="font-[family:var(--font-family-bold)] text-[length:var(--text-2xl)] text-[color:var(--color-foreground)] leading-[38.4px] mb-6">
              Courses
            </h1>

            {/* Search and Controls */}
            <div className="flex items-center gap-4 mb-6">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[color:var(--color-placeholder)]" />
                <input
                  type="text"
                  placeholder="Search your courses"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-[color:var(--color-border-strong)] rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-base)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)] bg-[color:var(--color-card)]"
                />
              </div>
              
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="px-4 py-2 border border-[color:var(--color-border-strong)] rounded-lg font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors flex items-center gap-2 bg-[color:var(--color-card)]"
              >
                Newest
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 12l-4-4h8l-4 4z"/>
                </svg>
              </button>
              
              <button className="p-2 border border-[color:var(--color-border-strong)] rounded-lg hover:bg-[color:var(--color-surface)] transition-colors bg-[color:var(--color-card)]">
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M2 3h12v2H2V3zm0 3h12v2H2V6zm0 3h12v2H2V9z"/>
                </svg>
              </button>
              
              <button className="p-2 border border-[color:var(--color-border-strong)] rounded-lg hover:bg-[color:var(--color-surface)] transition-colors bg-[color:var(--color-card)]">
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M1 2h3v3H1V2zm5 0h3v3H6V2zm5 0h3v3h-3V2zM1 6h3v3H1V6zm5 0h3v3H6V6zm5 0h3v3h-3V6zM1 10h3v3H1v-3zm5 0h3v3H6v-3zm5 0h3v3h-3v-3z"/>
                </svg>
              </button>
              
              <button
                onClick={handleNewCourse}
                className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-4 py-2 rounded-lg font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] hover:bg-[color:var(--color-brand-hover)] transition-colors"
              >
                New course
              </button>
            </div>

            {/* Course Grid */}
            {filteredCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredCourses.map((course) => (
                  <div key={course.id} className="bg-[color:var(--color-card)] rounded-lg shadow-sm border border-[color:var(--color-border-strong)] overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
                    <div className="aspect-video relative">
                      <ImageWithFallback
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-full h-full object-cover"
                      />
                      {course.isLive && (
                        <div className="absolute top-2 left-2">
                          <span className="inline-flex items-center px-2 py-1 rounded text-[length:var(--text-xs)] font-[family:var(--font-family-bold)] bg-[color:var(--color-info-light)] text-[color:var(--color-info)] border border-[color:var(--color-info)]">
                            LIVE
                          </span>
                        </div>
                      )}
                    </div>
                    
                    <div className="p-4">
                      <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] mb-2">
                        {course.title}
                      </h3>
                      
                      <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] mb-3">
                        {course.organization}
                      </p>
                      
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1">
                            <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-4xl)] text-[color:var(--color-foreground)]">
                              {course.enrollments}
                            </span>
                            <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)]">
                              Enrollments this month
                            </span>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className="flex items-baseline gap-1">
                            <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-4xl)] text-[color:var(--color-foreground)]">
                              {course.rating.toFixed(2)}
                            </span>
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`w-3 h-3 ${i < Math.floor(course.rating) ? 'text-[color:var(--color-warning)] fill-current' : 'text-[color:var(--color-muted)]'}`} 
                                />
                              ))}
                            </div>
                          </div>
                          <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)]">
                            Course rating
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-[color:var(--color-surface)] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-[color:var(--color-placeholder)]" />
                </div>
                <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)] mb-2">
                  No courses found
                </h3>
                <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)] mb-6">
                  {searchTerm 
                    ? "Try adjusting your search to find courses."
                    : "Get started by creating your first course."
                  }
                </p>
                <button
                  onClick={handleNewCourse}
                  className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-6 py-2 rounded-lg font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] hover:bg-[color:var(--color-brand-hover)] transition-colors"
                >
                  Create new course
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[color:var(--color-foreground)] text-[color:var(--color-primary-foreground)] py-4">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-8">
                <a href="#" className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-placeholder)] hover:text-[color:var(--color-primary-foreground)] transition-colors">Get the app</a>
                <a href="#" className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-placeholder)] hover:text-[color:var(--color-primary-foreground)] transition-colors">Help and Support</a>
                <a href="#" className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-placeholder)] hover:text-[color:var(--color-primary-foreground)] transition-colors">Privacy policy</a>
                <a href="#" className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-placeholder)] hover:text-[color:var(--color-primary-foreground)] transition-colors">Cookie settings</a>
              </div>
              
              <button className="flex items-center gap-2 px-3 py-1 border border-[color:var(--color-muted-foreground)] rounded text-[length:var(--text-sm)] font-[family:var(--font-family-regular)] hover:border-[color:var(--color-primary-foreground)] transition-colors">
                🌐 English
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}