import { useState } from "react";
import { X, Check } from "lucide-react";
import svgPaths from "../imports/svg-hwfx8rwqzt";

interface CourseChangeLicenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: {
    id: string;
    name: string;
    licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null;
    licensePool: string;
  };
  course: {
    id: string;
    name: string;
  };
  userLicensePool: {
    id: string;
    name: string;
    availableLicenses: Record<string, number>;
  };
  onUpdateLicense: (courseId: string, licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null) => void;
}

// Icons for radio buttons
const RadioFilled = () => (
  <div className="size-6">
    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
      <g>
        <path d={svgPaths.p16e15180} fill="var(--brand)" />
        <path d={svgPaths.p7ec2d00} fill="var(--foreground)" />
      </g>
    </svg>
  </div>
);

const RadioEmpty = () => (
  <div className="size-6">
    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
      <g>
        <path d={svgPaths.p7ec2d00} fill="var(--muted-foreground)" />
      </g>
    </svg>
  </div>
);

const CheckIcon = () => (
  <div className="size-4">
    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
      <g>
        <path d={svgPaths.p3a76b200} fill="white" />
      </g>
    </svg>
  </div>
);

const CloseIcon = () => (
  <div className="size-6 cursor-pointer">
    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
      <g>
        <path d={svgPaths.p17303f00} fill="var(--foreground)" />
      </g>
    </svg>
  </div>
);

export function CourseChangeLicenseModal({ 
  isOpen, 
  onClose, 
  user, 
  course, 
  userLicensePool,
  onUpdateLicense 
}: CourseChangeLicenseModalProps) {
  const [selectedLicense, setSelectedLicense] = useState<'Enterprise' | 'AI Readiness' | 'AI Growth' | null>(user.licenseType);
  const [notifyUser, setNotifyUser] = useState(true);

  if (!isOpen) return null;

  const licenseOptions = [
    {
      type: 'Enterprise' as const,
      description: 'Full access to all courses, advanced analytics and premium support with unlimited learning paths',
      available: userLicensePool.availableLicenses['Enterprise'] || 0
    },
    {
      type: 'AI Readiness' as const,
      description: 'Full access to all courses, advanced analytics and premium support with unlimited learning paths',
      available: userLicensePool.availableLicenses['AI Readiness'] || 0
    },
    {
      type: 'AI Growth' as const,
      description: 'Full access to all courses, advanced analytics and premium support with unlimited learning paths',
      available: userLicensePool.availableLicenses['AI Growth'] || 0
    }
  ];

  const handleConfirmChange = () => {
    if (selectedLicense && selectedLicense !== user.licenseType) {
      onUpdateLicense(course.id, selectedLicense);
      onClose();
    }
  };

  const handleClose = () => {
    setSelectedLicense(user.licenseType);
    setNotifyUser(true);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-primary/75 flex items-center justify-center z-50">
      <div className="bg-[color:var(--color-card)] rounded-2xl w-full max-w-[600px] mx-4 max-h-[90vh] overflow-hidden">
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-4xl)] text-[color:var(--color-foreground)] leading-[28.8px]">
              Change license for {user.name}
            </h2>
            <button onClick={handleClose} className="hover:bg-[color:var(--color-surface)] rounded p-1 transition-colors">
              <CloseIcon />
            </button>
          </div>

          {/* Course Info */}
          <div className="bg-[color:var(--color-surface)] rounded-lg p-4">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-[color:var(--color-brand)] rounded-full"></div>
              <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                Course: {course.name}
              </span>
            </div>
            <div className="mt-2 text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] font-[family:var(--font-family-regular)]">
              Showing available licenses in {userLicensePool.name}
            </div>
          </div>

          {/* License Options */}
          <div className="space-y-4">
            {licenseOptions.map((option) => {
              const isSelected = selectedLicense === option.type;
              const isCurrent = user.licenseType === option.type;
              const isDisabled = option.available === 0;
              
              return (
                <div
                  key={option.type}
                  className={`relative h-[116px] w-full rounded-lg border transition-colors ${
                    isDisabled 
                      ? 'bg-[color:var(--color-surface)] border-[color:var(--color-border-strong)] cursor-not-allowed opacity-60'
                      : isSelected 
                        ? 'bg-[color:var(--color-brand-muted)] border-[color:var(--color-brand)] cursor-pointer' 
                        : 'bg-[color:var(--color-card)] border-[color:var(--color-border-strong)] hover:border-[color:var(--color-placeholder)] cursor-pointer'
                  }`}
                  onClick={() => !isDisabled && setSelectedLicense(option.type)}
                >
                  {/* Current badge */}
                  {isCurrent && (
                    <div className="absolute top-[42px] right-4 bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-3 py-1.5 rounded flex items-center gap-1 h-7">
                      <CheckIcon />
                      <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] leading-[14.4px] tracking-[0.2px]">
                        Current
                      </span>
                    </div>
                  )}

                  {/* Radio button */}
                  <div className="absolute left-4 top-[15px]">
                    {isDisabled ? (
                      <div className="size-6 bg-[color:var(--color-border-strong)] rounded-full border-2 border-[color:var(--color-border-strong)]"></div>
                    ) : isSelected ? (
                      <RadioFilled />
                    ) : (
                      <RadioEmpty />
                    )}
                  </div>

                  {/* Content */}
                  <div className="absolute left-12 top-4 w-[318px] space-y-1">
                    <div className={`font-[family:var(--font-family-bold)] text-[length:var(--text-base)] leading-[19.2px] ${
                      isDisabled 
                        ? 'text-[color:var(--color-placeholder)]'
                        : isSelected 
                          ? 'text-[color:var(--color-brand)]' 
                          : 'text-[color:var(--color-foreground)]'
                    }`}>
                      {option.type}
                    </div>
                    <div className={`font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] leading-[19.6px] h-10 ${
                      isDisabled ? 'text-[color:var(--color-placeholder)]' : 'text-[color:var(--color-foreground)]'
                    }`}>
                      {option.description}
                    </div>
                    <div className={`font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] leading-[16.8px] h-3.5 ${
                      isDisabled 
                        ? 'text-[color:var(--color-destructive)]'
                        : option.available <= 5 
                          ? 'text-[color:var(--color-warning)]'
                          : 'text-[color:var(--color-muted-foreground)]'
                    }`}>
                      {isDisabled 
                        ? `No licenses available in ${userLicensePool.name}`
                        : `${option.available} license${option.available !== 1 ? 's' : ''} available in ${userLicensePool.name}`
                      }
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Notification Checkbox */}
          <div className="border-t border-[color:var(--color-border-strong)] pt-4">
            <div className="flex items-center gap-3">
              <div className="relative">
                <input
                  type="checkbox"
                  id="notify-user"
                  checked={notifyUser}
                  onChange={(e) => setNotifyUser(e.target.checked)}
                  className="w-4 h-4 text-[color:var(--color-brand)] bg-[color:var(--color-card)] border-[color:var(--color-border-strong)] rounded focus:ring-[color:var(--color-brand)] focus:ring-2 focus:ring-offset-0 accent-[var(--brand)] cursor-pointer"
                />
              </div>
              <label 
                htmlFor="notify-user" 
                className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px] cursor-pointer"
              >
                Notify user when the license is changed
              </label>
            </div>
          </div>

          {/* Learn more link */}
          <div className="h-[30px] flex items-center">
            <a 
              href="#" 
              className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-brand)] leading-[22.4px] underline hover:no-underline"
            >
              Learn more about licenses
            </a>
          </div>

          {/* Action Buttons */}
          <div className="border-t border-[color:var(--color-border-strong)] pt-4 flex items-center justify-end gap-3">
            <button
              onClick={handleClose}
              className="px-4 py-2 border border-[color:var(--color-border-strong)] text-[color:var(--color-foreground)] rounded-lg font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[18.2px] hover:bg-[color:var(--color-surface)] transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmChange}
              disabled={!selectedLicense || selectedLicense === user.licenseType || (licenseOptions.find(opt => opt.type === selectedLicense)?.available || 0) === 0}
              className={`px-4 py-2 rounded-lg font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] leading-[18.2px] transition-colors ${
                selectedLicense && 
                selectedLicense !== user.licenseType && 
                (licenseOptions.find(opt => opt.type === selectedLicense)?.available || 0) > 0
                  ? 'bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] hover:bg-[color:var(--color-brand-hover)]'
                  : 'bg-[color:var(--color-accent)] text-[color:var(--color-placeholder)] cursor-not-allowed'
              }`}
            >
              Save changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}