import { useState } from 'react';
import { X } from 'lucide-react';

interface BuyLicensesModalProps {
  isOpen: boolean;
  onClose: () => void;
  course: {
    id: string;
    title: string;
    costPerLicense: number;
  } | null;
  onConfirmPurchase: (courseId: string, numberOfLicenses: number) => void;
}

export function BuyLicensesModal({ isOpen, onClose, course, onConfirmPurchase }: BuyLicensesModalProps) {
  const [numberOfLicenses, setNumberOfLicenses] = useState(1);

  if (!isOpen || !course) return null;

  const totalCost = course.costPerLicense * numberOfLicenses;

  const handleConfirmPurchase = () => {
    onConfirmPurchase(course.id, numberOfLicenses);
    setNumberOfLicenses(1);
    onClose();
  };

  const handleClose = () => {
    setNumberOfLicenses(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-primary/75 flex items-center justify-center z-50">
      <div className="bg-[color:var(--color-card)] rounded-lg w-full max-w-md mx-4 p-6">
        {/* Modal Header */}
        <div className="flex items-start justify-between mb-6">
          <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-4xl)] text-[color:var(--color-foreground)] leading-[28.8px]">
            Buy licenses
          </h2>
          <button
            onClick={handleClose}
            className="p-1 hover:bg-[color:var(--color-surface)] rounded transition-colors"
          >
            <X className="w-5 h-5 text-[color:var(--color-muted-foreground)]" />
          </button>
        </div>

        {/* Course Info */}
        <div className="mb-6">
          <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)] mb-2">
            Course:
          </div>
          <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)] leading-[21.6px]">
            {course.title}
          </div>
        </div>

        {/* Cost per License */}
        <div className="mb-6">
          <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)] mb-2">
            Cost per license:
          </div>
          <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-4xl)] text-[color:var(--color-foreground)] leading-[28.8px]">
            ₹{course.costPerLicense.toLocaleString()}
          </div>
        </div>

        {/* Number of Licenses */}
        <div className="mb-6">
          <label className="block font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)] mb-2">
            Number of licenses:
          </label>
          <input
            type="number"
            min="1"
            value={numberOfLicenses}
            onChange={(e) => setNumberOfLicenses(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-full max-w-[200px] px-3 py-2 border border-[color:var(--color-border-strong)] rounded-lg font-[family:var(--font-family-regular)] text-[length:var(--text-base)] focus:outline-none focus:border-[color:var(--color-brand)] focus:ring-1 focus:ring-[color:var(--color-brand)]"
          />
        </div>

        {/* Total Cost */}
        <div className="mb-8">
          <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)] mb-2">
            Total cost:
          </div>
          <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-4xl)] text-[color:var(--color-foreground)] leading-[28.8px]">
            ₹{totalCost.toLocaleString()}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3">
          <button
            onClick={handleClose}
            className="px-4 py-2 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-brand)] hover:text-[color:var(--color-brand-hover)] transition-colors"
          >
            Close
          </button>
          <button
            onClick={handleConfirmPurchase}
            className="bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] px-6 py-2 rounded-lg font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] hover:bg-[color:var(--color-brand-hover)] transition-colors"
          >
            Confirm purchase
          </button>
        </div>
      </div>
    </div>
  );
}