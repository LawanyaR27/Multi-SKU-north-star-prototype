import { Edit2, MoreHorizontal } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface AddContentToLearningPathProps {
  pathData: {
    name: string;
    description: string;
    privacyType: 'public' | 'private';
  };
  onBack: () => void;
  onDone: () => void;
}

export function AddContentToLearningPath({ pathData, onBack, onDone }: AddContentToLearningPathProps) {
  const { name, description, privacyType } = pathData;

  return (
    <div className="min-h-screen bg-[color:var(--color-background)]">
      {/* Header */}
      <div className="bg-[color:var(--color-background)] border-b border-[color:var(--color-border-strong)] px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Left side - Logo and nav */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[color:var(--color-brand)] rounded text-[color:var(--color-destructive-foreground)] flex items-center justify-center font-[family:var(--font-family-bold)] text-[length:var(--text-sm)]">
                test
              </div>
              <nav className="flex items-center gap-6 ml-4">
                <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                  Explore
                </span>
                <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                  Learning paths
                </span>
              </nav>
            </div>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-md mx-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for anything"
                className="w-full px-4 py-2 border border-[color:var(--color-border-strong)] rounded-md font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] focus:outline-none focus:ring-2 focus:ring-[color:var(--color-brand)] focus:border-transparent"
              />
            </div>
          </div>

          {/* Right side - nav items */}
          <div className="flex items-center gap-6">
            <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">Teach</span>
            <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">Manage</span>
            <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">My learning</span>
            <div className="w-8 h-8 bg-[color:var(--color-primary)] rounded-full text-[color:var(--color-primary-foreground)] flex items-center justify-center font-[family:var(--font-family-bold)] text-[length:var(--text-xs)]">
              N
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-8 pb-64">
        {/* Learning Path Title */}
        <div className="flex items-center gap-3 mb-4">
          <h1 className="font-[family:var(--font-family-bold)] text-[length:var(--text-2xl)] text-[color:var(--color-foreground)] leading-[38.4px]">
            {name || 'Test'}
          </h1>
          <Button variant="ghost" size="sm" className="text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)]">
            <Edit2 className="w-4 h-4" />
          </Button>
        </div>

        {/* Description */}
        <div className="flex items-center gap-3 mb-6">
          <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)]">
            {description || 'test'}
          </p>
          <Button variant="ghost" size="sm" className="text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)]">
            <Edit2 className="w-4 h-4" />
          </Button>
        </div>

        {/* Meta Information */}
        <div className="flex items-center gap-4 mb-8 pb-6 border-b border-[color:var(--color-border-strong)]">
          <div className="flex items-center gap-2">
            <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
              Editor:
            </span>
            <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
              Lawanya Ramachandran
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)]">
              Duration:
            </span>
            <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
              0m
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] capitalize">
              {privacyType}
            </span>
            <div className="w-2 h-2 bg-[color:var(--color-foreground)] rounded-full"></div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between mb-12">
          <div>
            {/* Empty space for alignment */}
          </div>
          <div className="flex items-center gap-3">
            <Button 
              className="bg-[color:var(--color-brand)] text-[color:var(--color-destructive-foreground)] hover:bg-[color:var(--color-brand-hover)] font-[family:var(--font-family-bold)] text-[length:var(--text-sm)]"
              onClick={onDone}
            >
              Done
            </Button>
            <Button variant="ghost" size="sm" className="text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)]">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Add Content Section */}
        <div className="text-center">
          <div className="mb-6">
            <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-xl)] text-[color:var(--color-foreground)] mb-4">
              Add content to your learning path
            </h2>
            <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)] max-w-2xl mx-auto mb-4">
              Paths can include courses and links to anything on the web. Need help choosing courses for your path?{" "}
              <a href="#" className="text-[color:var(--color-brand)] underline hover:no-underline">
                See our recommended courses
              </a>
            </p>
          </div>

          {/* Illustration */}
          <div className="mb-8">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=300&h=200&fit=crop&crop=center"
              alt="Add content illustration"
              className="w-64 h-48 mx-auto object-cover rounded-lg"
            />
          </div>

          {/* Add Content Button */}
          <Button 
            className="bg-[color:var(--color-brand)] text-[color:var(--color-destructive-foreground)] hover:bg-[color:var(--color-brand-hover)] font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] px-6 py-3"
          >
            Add content
          </Button>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-[color:var(--color-primary)] text-[color:var(--color-primary-foreground)] py-12 mt-16 fixed bottom-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-4 gap-8">
            <div>
              <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] mb-4">Get the app</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-border-strong)] hover:text-[color:var(--color-primary-foreground)]">
                    About us
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] mb-4">Help and Support</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-border-strong)] hover:text-[color:var(--color-primary-foreground)]">
                    Terms
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] mb-4">Privacy policy</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-border-strong)] hover:text-[color:var(--color-primary-foreground)]">
                    Cookie settings
                  </a>
                </li>
                <li>
                  <a href="#" className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-border-strong)] hover:text-[color:var(--color-primary-foreground)]">
                    Sitemap
                  </a>
                </li>
                <li>
                  <a href="#" className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-border-strong)] hover:text-[color:var(--color-primary-foreground)]">
                    Accessibility statement
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-[color:var(--color-primary-foreground)] text-[color:var(--color-primary)] rounded flex items-center justify-center font-[family:var(--font-family-bold)] text-[length:var(--text-xs)]">
                  u
                </div>
                <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)]">
                  business
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-border-strong)]">
                  &copy; 2025 Udemy, Inc.
                </span>
                <select className="bg-transparent border border-[color:var(--color-border-strong)] rounded px-2 py-1 font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-border-strong)]">
                  <option value="en">English</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
