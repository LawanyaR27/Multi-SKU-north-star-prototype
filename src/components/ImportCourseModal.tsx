import { useState } from 'react';
import { X, List, ExternalLink } from 'lucide-react';
import { toast } from "sonner@2.0.3";

interface ImportCourseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImport: (courseData: { url: string; categories: string[] }) => void;
}

// Mock custom categories
const customCategories = [
  'CPE testing',
  'Engineering Onboarding', 
  'New Leadership',
  'Test',
  'Design Onboarding',
  'Internal courses',
  'Marketing',
  'Product Education',
  'Sales Training',
  'Customer Success',
  'Data Science',
  'Development',
  'IT & Security'
];

export function ImportCourseModal({ isOpen, onClose, onImport }: ImportCourseModalProps) {
  const [courseUrl, setCourseUrl] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(['Design Onboarding', 'Internal courses']);
  const [urlError, setUrlError] = useState('');

  if (!isOpen) return null;

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const handleBrowseUdemy = () => {
    window.open('https://www.udemy.com', '_blank');
  };

  const validateUrl = (url: string) => {
    if (!url.trim()) {
      setUrlError('Please insert a valid Course URL.');
      return false;
    }
    
    if (!url.includes('udemy.com')) {
      setUrlError('Please enter a valid Udemy course URL.');
      return false;
    }
    
    setUrlError('');
    return true;
  };

  const handleImport = () => {
    if (!validateUrl(courseUrl)) {
      return;
    }

    if (selectedCategories.length === 0) {
      toast.error('Please select at least one category');
      return;
    }

    onImport({
      url: courseUrl,
      categories: selectedCategories
    });

    // Reset form
    setCourseUrl('');
    setSelectedCategories(['Design Onboarding', 'Internal courses']);
    setUrlError('');
    onClose();
  };

  const handleClose = () => {
    setCourseUrl('');
    setSelectedCategories(['Design Onboarding', 'Internal courses']);
    setUrlError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-primary/75 flex items-center justify-center z-50">
      <div className="bg-[color:var(--color-card)] rounded-lg w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-[color:var(--color-border-strong)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[color:var(--color-surface)] rounded-lg flex items-center justify-center">
              <List className="w-5 h-5 text-[color:var(--color-muted-foreground)]" />
            </div>
            <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-2xl)] text-[color:var(--color-foreground)]">
              Import course
            </h2>
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-[color:var(--color-surface)] rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-[color:var(--color-muted-foreground)]" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          {/* Description */}
          <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)] leading-[22.4px]">
            Expand the collection of content available to your users by importing courses from Udemy.com.{" "}
            <a href="#" className="text-[color:var(--color-brand)] underline hover:no-underline">
              Find out more
            </a>
          </p>

          {/* Course URL Input */}
          <div className="space-y-3">
            <label className="block font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]">
              1. Which course do you want to import?
            </label>
            
            <div className="space-y-2">
              <input
                type="text"
                placeholder="Paste the URL of the Udemy course here"
                value={courseUrl}
                onChange={(e) => {
                  setCourseUrl(e.target.value);
                  if (urlError) setUrlError('');
                }}
                className={`w-full px-3 py-2 border rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] focus:outline-none focus:ring-1 transition-colors ${
                  urlError 
                    ? 'border-[color:var(--color-destructive)] focus:border-[color:var(--color-destructive)] focus:ring-[color:var(--color-destructive)]'
                    : 'border-[color:var(--color-border-strong)] focus:border-[color:var(--color-brand)] focus:ring-[color:var(--color-brand)]'
                }`}
              />
              
              {urlError && (
                <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-destructive)]">
                  {urlError}
                </p>
              )}
            </div>

            <button
              onClick={handleBrowseUdemy}
              className="flex items-center gap-2 font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-brand)] hover:text-[color:var(--color-brand-hover)] transition-colors underline"
            >
              <ExternalLink className="w-4 h-4" />
              Browse at Udemy.com
            </button>
          </div>

          {/* Categories Selection */}
          <div className="space-y-3">
            <label className="block font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]">
              2. Choose the custom categories this course appears in
            </label>
            
            <div className="border border-[color:var(--color-border-strong)] rounded-lg p-4 max-h-48 overflow-y-auto">
              <div className="space-y-2">
                {customCategories.map((category) => (
                  <label key={category} className="flex items-center gap-3 cursor-pointer p-2 hover:bg-[color:var(--color-surface)] rounded transition-colors">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(category)}
                      onChange={() => handleCategoryToggle(category)}
                      className="w-4 h-4 text-[color:var(--color-brand)] border-[color:var(--color-border-strong)] rounded focus:ring-[color:var(--color-brand)] focus:ring-offset-0"
                    />
                    <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                      {category}
                    </span>
                  </label>
                ))}
              </div>
            </div>
            
            <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)]">
              {selectedCategories.length} categor{selectedCategories.length === 1 ? 'y' : 'ies'} selected
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-[color:var(--color-border-strong)]">
          <button
            onClick={handleClose}
            className="px-4 py-2 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-brand)] hover:text-[color:var(--color-brand-hover)] transition-colors"
          >
            Close
          </button>
          <button
            onClick={handleImport}
            disabled={!courseUrl.trim() || selectedCategories.length === 0}
            className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-4 py-2 rounded-lg font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] hover:bg-[color:var(--color-brand-hover)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Import course
          </button>
        </div>
      </div>
    </div>
  );
}