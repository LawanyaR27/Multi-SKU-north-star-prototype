import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

interface CreateLearningPathModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNext: (pathData: {
    name: string;
    description: string;
    privacyType: 'public' | 'private';
  }) => void;
}

export function CreateLearningPathModal({ isOpen, onClose, onNext }: CreateLearningPathModalProps) {
  const [pathName, setPathName] = useState('');
  const [description, setDescription] = useState('');
  const [privacyType, setPrivacyType] = useState<'public' | 'private'>('private');

  const handleNext = () => {
    if (!pathName.trim()) {
      return;
    }

    onNext({
      name: pathName,
      description,
      privacyType,
    });

    // Reset form
    setPathName('');
    setDescription('');
    setPrivacyType('private');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-primary/50 flex items-center justify-center z-50">
      <div className="bg-[color:var(--color-card)] rounded-lg w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[color:var(--color-border-strong)]">
          <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-xl)] text-[color:var(--color-foreground)]">
            Create Learning Path
          </h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          <div className="space-y-6">
            {/* Basic Information */}
            <div className="space-y-4">
              <div>
                <label className="block font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] mb-2">
                  Learning path name
                </label>
                <Input
                  value={pathName}
                  onChange={(e) => setPathName(e.target.value)}
                  placeholder="Enter learning path name"
                  className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] border-[color:var(--color-border-strong)]"
                />
              </div>

              <div>
                <label className="block font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] mb-2">
                  Description
                </label>
                <Textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Enter a description for your learning path"
                  className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] border-[color:var(--color-border-strong)] min-h-[80px]"
                />
              </div>
            </div>

            {/* Privacy Options */}
            <div>
              <label className="block font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] mb-4">
                Privacy
              </label>
              <div className="space-y-3">
                <label className="flex items-start space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="privacy"
                    value="public"
                    checked={privacyType === 'public'}
                    onChange={(e) => setPrivacyType('public')}
                    className="mt-1 w-4 h-4 text-[color:var(--color-brand)] border-[color:var(--color-border-strong)] focus:ring-[color:var(--color-brand)]"
                  />
                  <div>
                    <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                      Public
                    </div>
                    <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)]">
                      Make this learning path publicly discoverable
                    </div>
                  </div>
                </label>
                
                <label className="flex items-start space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="privacy"
                    value="private"
                    checked={privacyType === 'private'}
                    onChange={(e) => setPrivacyType('private')}
                    className="mt-1 w-4 h-4 text-[color:var(--color-brand)] border-[color:var(--color-border-strong)] focus:ring-[color:var(--color-brand)]"
                  />
                  <div>
                    <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                      Private
                    </div>
                    <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)]">
                      Make this learning path available only to assigned learners
                    </div>
                  </div>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-[color:var(--color-border-strong)]">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={handleNext}
            disabled={!pathName.trim()}
            className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] hover:bg-[color:var(--color-brand-hover)]"
          >
            Next: Add content
          </Button>
        </div>
      </div>
    </div>
  );
}