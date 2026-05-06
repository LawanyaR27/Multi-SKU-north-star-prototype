import { useState } from 'react';
import { X, Plus } from 'lucide-react';

interface LearningPath {
  id: string;
  name: string;
  selected: boolean;
}

interface AddToLearningPathModalProps {
  isOpen: boolean;
  onClose: () => void;
  courseName: string;
  licenseType: string;
}

export function AddToLearningPathModal({ isOpen, onClose, courseName, licenseType }: AddToLearningPathModalProps) {
  const [learningPaths, setLearningPaths] = useState<LearningPath[]>([
    { id: '1', name: 'Creating UX for Digital Products', selected: false },
    { id: '2', name: 'CPE testing', selected: false },
    { id: '3', name: 'Product Design Skill Enhancement', selected: false },
    { id: '4', name: 'Product Designer - Advanced', selected: false },
    { id: '5', name: 'Frontend Development Fundamentals', selected: false },
  ]);

  const [showCreateInput, setShowCreateInput] = useState(false);
  const [newPathName, setNewPathName] = useState('');
  const [enableLicenseRequest, setEnableLicenseRequest] = useState(false);

  const handlePathToggle = (pathId: string) => {
    setLearningPaths(prev => 
      prev.map(path => 
        path.id === pathId 
          ? { ...path, selected: !path.selected }
          : path
      )
    );
  };

  const handleCreateNewPath = () => {
    if (newPathName.trim()) {
      const newPath: LearningPath = {
        id: Date.now().toString(),
        name: newPathName.trim(),
        selected: true
      };
      
      setLearningPaths(prev => [newPath, ...prev]);
      setNewPathName('');
      setShowCreateInput(false);
    }
  };

  const handleCreateInputKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCreateNewPath();
    }
  };

  const handleAddToPaths = () => {
    const selectedPaths = learningPaths.filter(path => path.selected);
    console.log('Adding course to learning paths:', {
      courseName,
      selectedPaths,
      enableLicenseRequest
    });
    
    // In a real implementation, you would call an API here
    onClose();
  };

  const handleCancel = () => {
    // Reset all selections
    setLearningPaths(prev => prev.map(path => ({ ...path, selected: false })));
    setNewPathName('');
    setShowCreateInput(false);
    setEnableLicenseRequest(false);
    onClose();
  };

  const selectedCount = learningPaths.filter(path => path.selected).length;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-[color:var(--color-foreground)]/75 flex items-center justify-center z-50">
      <div className="bg-[color:var(--color-card)] rounded-lg w-full max-w-2xl max-h-[90vh] overflow-hidden m-4">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[color:var(--color-border-strong)]">
          <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)] leading-[21.6px]">
            Add to learning path
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-[color:var(--color-surface)] rounded transition-colors"
          >
            <X className="w-5 h-5 text-[color:var(--color-muted-foreground)]" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Title */}
          <div className="space-y-2">
            <h3 className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[22.4px]">
              Which learning path would you like this course to be added to?
            </h3>
          </div>

          {/* Disclaimer */}
          <div className="p-4 bg-[color:var(--color-surface)] rounded-lg border border-[color:var(--color-border-strong)]">
            <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px]">
              This course belongs to a <span className="font-[family:var(--font-family-bold)]">{licenseType}</span> license and learning paths are public. 
              Certain license users may not be able to have access to this course.
            </p>
            
            <div className="mt-3">
              <label className="flex items-start gap-2">
                <input
                  type="checkbox"
                  checked={enableLicenseRequest}
                  onChange={(e) => setEnableLicenseRequest(e.target.checked)}
                  className="w-4 h-4 text-[color:var(--color-brand)] border-[color:var(--color-border-strong)] rounded focus:ring-[color:var(--color-brand)] mt-0.5"
                />
                <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">
                  If you want them to ask request for this course, click this checkbox so they can send you license request
                </span>
              </label>
            </div>
          </div>

          {/* Learning Paths List */}
          <div className="space-y-2">
            <div className="border border-[color:var(--color-border-strong)] rounded-lg max-h-48 overflow-y-auto">
              {learningPaths.map((path) => (
                <div
                  key={path.id}
                  className="flex items-center gap-3 p-4 hover:bg-[color:var(--color-surface)] transition-colors border-b border-[color:var(--color-border-strong)] last:border-b-0"
                >
                  <input
                    type="checkbox"
                    checked={path.selected}
                    onChange={() => handlePathToggle(path.id)}
                    className="w-4 h-4 text-[color:var(--color-brand)] border-[color:var(--color-border-strong)] rounded focus:ring-[color:var(--color-brand)]"
                  />
                  <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[22.4px] flex-1">
                    {path.name}
                  </span>
                </div>
              ))}
            </div>

            {/* Create New Path Section */}
            {showCreateInput ? (
              <div className="flex gap-2 mt-3">
                <input
                  type="text"
                  value={newPathName}
                  onChange={(e) => setNewPathName(e.target.value)}
                  onKeyPress={handleCreateInputKeyPress}
                  placeholder="Type the name of the new learning path here"
                  className="flex-1 px-3 py-2 border border-[color:var(--color-border-strong)] rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-base)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)]"
                  autoFocus
                />
                <button
                  onClick={handleCreateNewPath}
                  disabled={!newPathName.trim()}
                  className="bg-[color:var(--color-brand)] text-[color:var(--color-destructive-foreground)] px-4 py-2 rounded font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] hover:bg-[color:var(--color-brand-hover)] transition-colors disabled:bg-[color:var(--color-placeholder)] disabled:cursor-not-allowed"
                >
                  Create path
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowCreateInput(true)}
                className="flex items-center gap-2 text-[color:var(--color-brand)] font-[family:var(--font-family-regular)] text-[length:var(--text-base)] leading-[22.4px] hover:text-[color:var(--color-brand-hover)] transition-colors mt-3"
              >
                <Plus className="w-4 h-4" />
                Create new path
              </button>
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
          <button
            onClick={handleAddToPaths}
            disabled={selectedCount === 0}
            className="bg-[color:var(--color-brand)] text-[color:var(--color-destructive-foreground)] px-4 py-2 rounded font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] hover:bg-[color:var(--color-brand-hover)] transition-colors disabled:bg-[color:var(--color-placeholder)] disabled:cursor-not-allowed"
          >
            Add to path
          </button>
        </div>
      </div>
    </div>
  );
}