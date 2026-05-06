import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Checkbox } from "./ui/checkbox";

interface User {
  id: string;
  name: string;
  email: string;
  licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null;
  avatar: string;
}

interface AutoAssignRulesModalProps {
  isOpen: boolean;
  onClose: () => void;
  contentType: 'Course' | 'Path' | 'Lab' | 'Assessment' | 'Badge';
  users?: User[];
  onCreateRule: (ruleData: {
    contentName: string;
    contentType: 'Course' | 'Path' | 'Lab' | 'Assessment' | 'Badge';
    assignedTo: string[];
    message: string;
    dueDate: string | null;
  }) => void;
}

export function AutoAssignRulesModal({ isOpen, onClose, contentType, users = [], onCreateRule }: AutoAssignRulesModalProps) {
  const [formData, setFormData] = useState({
    contentName: '',
    assignedTo: [] as string[],
    message: '',
    dueDate: null as string | null
  });

  const handleSubmit = () => {
    onCreateRule({
      contentName: formData.contentName,
      contentType,
      assignedTo: formData.assignedTo,
      message: formData.message,
      dueDate: formData.dueDate
    });
    onClose();
    // Reset form
    setFormData({
      contentName: '',
      assignedTo: [],
      message: '',
      dueDate: null
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-[color:var(--color-foreground)]/75 flex items-center justify-center z-50">
      <div className="bg-[color:var(--color-card)] rounded-lg w-full max-w-2xl max-h-[90vh] overflow-hidden m-4">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[color:var(--color-border-strong)]">
          <div className="space-y-2">
            <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-xl)] text-[color:var(--color-foreground)] leading-[28.8px]">
              Create auto-assign rule
            </h2>
            <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)] leading-[22.4px]">
              Create a new auto-assign rule for {contentType.toLowerCase()}s.
            </p>
          </div>
          
          <button
            onClick={onClose}
            className="p-1 hover:bg-[color:var(--color-surface)] rounded transition-colors"
          >
            <X className="w-5 h-5 text-[color:var(--color-muted-foreground)]" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Content Name */}
          <div className="space-y-2">
            <Label className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
              {contentType} name *
            </Label>
            <input
              type="text"
              value={formData.contentName}
              onChange={(e) => setFormData(prev => ({ ...prev, contentName: e.target.value }))}
              placeholder={`Enter ${contentType.toLowerCase()} name`}
              className="w-full px-3 py-2 border border-[color:var(--color-border-strong)] rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-base)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)]"
            />
          </div>

          {/* Assigned To */}
          <div className="space-y-2">
            <Label className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
              Assign to groups *
            </Label>
            <div className="space-y-2">
              {['Development Team', 'Marketing Team', 'Sales Team', 'HR Team'].map((group) => (
                <div key={group} className="flex items-center gap-2">
                  <Checkbox
                    id={group}
                    checked={formData.assignedTo.includes(group)}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setFormData(prev => ({ ...prev, assignedTo: [...prev.assignedTo, group] }));
                      } else {
                        setFormData(prev => ({ ...prev, assignedTo: prev.assignedTo.filter(g => g !== group) }));
                      }
                    }}
                    className="data-[state=checked]:bg-[color:var(--color-brand)] data-[state=checked]:border-[color:var(--color-brand)]"
                  />
                  <Label htmlFor={group} className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                    {group}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Message */}
          <div className="space-y-2">
            <Label className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
              Message (optional)
            </Label>
            <Textarea
              value={formData.message}
              onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
              placeholder="Add a custom message for learners..."
              rows={4}
              className="resize-none font-[family:var(--font-family-regular)] text-[length:var(--text-base)] focus:border-[color:var(--color-brand)] focus:ring-[color:var(--color-brand)]"
            />
          </div>

          {/* Due Date */}
          <div className="space-y-2">
            <Label className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
              Due date (optional)
            </Label>
            <select
              value={formData.dueDate || ''}
              onChange={(e) => setFormData(prev => ({ ...prev, dueDate: e.target.value || null }))}
              className="w-full px-3 py-2 border border-[color:var(--color-border-strong)] rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-base)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)]"
            >
              <option value="">No due date</option>
              <option value="After 7 days">After 7 days</option>
              <option value="After 14 days">After 14 days</option>
              <option value="After 30 days">After 30 days</option>
              <option value="After 60 days">After 60 days</option>
              <option value="After 90 days">After 90 days</option>
            </select>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-[color:var(--color-border-strong)]">
          <Button
            variant="outline"
            onClick={onClose}
            className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)]"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!formData.contentName || formData.assignedTo.length === 0}
            className="bg-[color:var(--color-brand)] hover:bg-[color:var(--color-brand-hover)] disabled:bg-[color:var(--color-placeholder)] disabled:cursor-not-allowed font-[family:var(--font-family-bold)] text-[length:var(--text-sm)]"
          >
            Create rule
          </Button>
        </div>
      </div>
    </div>
  );
}