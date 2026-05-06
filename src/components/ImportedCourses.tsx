import { useState } from 'react';
import { Search, MoreHorizontal } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ImportCourseModal } from './ImportCourseModal';
import { BuyLicensesModal } from './BuyLicensesModal';
import { toast } from "sonner@2.0.3";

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

interface ImportedCoursesProps {
  importedCourses: ImportedCourse[];
  onImportCourse: (courseData: { url: string; categories: string[] }) => void;
  onBuyLicenses: (courseId: string, numberOfLicenses: number) => void;
}

export function ImportedCourses({ importedCourses, onImportCourse, onBuyLicenses }: ImportedCoursesProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [isBuyLicensesModalOpen, setIsBuyLicensesModalOpen] = useState(false);
  const [selectedCourseForPurchase, setSelectedCourseForPurchase] = useState<{
    id: string;
    title: string;
    costPerLicense: number;
  } | null>(null);

  const filteredCourses = importedCourses.filter(course =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleBuyLicenses = (courseId: string) => {
    const course = importedCourses.find(c => c.id === courseId);
    if (course && !course.isFree) {
      const getPriceForCourse = (title: string) => {
        if (title.toLowerCase().includes('masterclass') || title.toLowerCase().includes('advanced')) {
          return 2979;
        }
        if (title.toLowerCase().includes('garden') || title.toLowerCase().includes('cooking')) {
          return 1999;
        }
        if (title.toLowerCase().includes('knot')) {
          return 1499;
        }
        return 2499;
      };

      setSelectedCourseForPurchase({
        id: course.id,
        title: course.title,
        costPerLicense: getPriceForCourse(course.title)
      });
      setIsBuyLicensesModalOpen(true);
    }
  };

  const handleConfirmPurchase = (courseId: string, numberOfLicenses: number) => {
    onBuyLicenses(courseId, numberOfLicenses);
  };

  const handleCourseImported = (courseData: {
    url: string;
    categories: string[];
  }) => {
    onImportCourse(courseData);
  };

  return (
    <div className="max-w-7xl ml-[16px] mr-auto space-y-6 px-[24px] py-[21px]">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="font-[family:var(--font-family-bold)] text-[length:var(--text-2xl)] text-[color:var(--color-foreground)] leading-[38.4px]">
          Imported courses
        </h1>
        <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)] leading-[22.4px]">
          Expand the collection of content available to your users by importing courses from Udemy.com.{" "}
          <a href="#" className="text-[color:var(--color-brand)] underline hover:no-underline">
            Find out more
          </a>
        </p>
      </div>

      {/* Search and Import */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[color:var(--color-placeholder)]" />
          <input
            type="text"
            placeholder="Search courses"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-[color:var(--color-border-strong)] rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)] bg-[color:var(--color-card)]"
          />
        </div>
        
        <button
          onClick={() => setIsImportModalOpen(true)}
          className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-4 py-2 rounded-lg font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] hover:bg-[color:var(--color-brand-hover)] transition-colors"
        >
          Import course
        </button>
      </div>

      {/* Courses Table */}
      <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg overflow-hidden">
        {/* Table Header */}
        <div className="bg-[color:var(--color-surface)] border-b border-[color:var(--color-border-strong)] px-6 py-3">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-5">
              <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                Course name
              </span>
            </div>
            <div className="col-span-2 text-center">
              <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                Enrollments
              </span>
            </div>
            <div className="col-span-3 text-center">
              <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                Licenses remaining
              </span>
            </div>
            <div className="col-span-2"></div>
          </div>
        </div>

        {/* Table Body */}
        <div className="divide-y divide-[color:var(--color-border-strong)]">
          {filteredCourses.map((course) => (
            <div key={course.id} className="px-6 py-4 hover:bg-[color:var(--color-surface)] transition-colors">
              <div className="grid grid-cols-12 gap-4 items-center">
                {/* Course Info */}
                <div className="col-span-5 flex items-center gap-3">
                  <div className="w-16 h-9 flex-shrink-0 rounded overflow-hidden">
                    <ImageWithFallback
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] truncate">
                      {course.title}
                    </h3>
                    <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] mt-1">
                      Imported on {course.importedDate}
                    </p>
                  </div>
                </div>

                {/* Enrollments */}
                <div className="col-span-2 text-center">
                  <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]">
                    {course.enrollments}
                  </span>
                </div>

                {/* Licenses Remaining */}
                <div className="col-span-3 text-center">
                  <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]">
                    {course.licensesRemaining}
                  </span>
                </div>

                {/* Actions */}
                <div className="col-span-2 flex items-center justify-end gap-2">
                  {course.isFree ? (
                    <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
                      Free course
                    </span>
                  ) : (
                    <button
                      onClick={() => handleBuyLicenses(course.id)}
                      className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-3 py-1.5 rounded font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] hover:bg-[color:var(--color-brand-hover)] transition-colors"
                    >
                      Buy licenses
                    </button>
                  )}
                  
                  <button className="p-1.5 hover:bg-[color:var(--color-surface)] rounded transition-colors">
                    <MoreHorizontal className="w-4 h-4 text-[color:var(--color-muted-foreground)]" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredCourses.length === 0 && (
          <div className="px-6 py-12 text-center">
            <div className="w-16 h-16 bg-[color:var(--color-surface)] rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-[color:var(--color-placeholder)]" />
            </div>
            <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)] mb-2">
              No courses found
            </h3>
            <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)] mb-6">
              {searchTerm 
                ? "Try adjusting your search to find courses."
                : "Import your first course from Udemy.com to get started."
              }
            </p>
            {!searchTerm && (
              <button
                onClick={() => setIsImportModalOpen(true)}
                className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-6 py-2 rounded-lg font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] hover:bg-[color:var(--color-brand-hover)] transition-colors"
              >
                Import course
              </button>
            )}
          </div>
        )}
      </div>

      {/* Import Course Modal */}
      <ImportCourseModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        onImport={handleCourseImported}
      />

      {/* Buy Licenses Modal */}
      <BuyLicensesModal
        isOpen={isBuyLicensesModalOpen}
        onClose={() => setIsBuyLicensesModalOpen(false)}
        course={selectedCourseForPurchase}
        onConfirmPurchase={handleConfirmPurchase}
      />
    </div>
  );
}
