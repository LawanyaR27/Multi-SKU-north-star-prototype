import { useState } from "react";
import { Minus, Plus, X } from "lucide-react";

interface PurchasePanelProps {
  licenseType: string;
  onClose: () => void;
  basePrice: number;
}

export function PurchasePanel({ licenseType, onClose, basePrice }: PurchasePanelProps) {
  const [quantity, setQuantity] = useState(3);

  const pricePerUser = basePrice;
  const totalPrice = quantity * pricePerUser;

  const handleQuantityChange = (value: string) => {
    const num = parseInt(value);
    if (!isNaN(num) && num >= 1) {
      setQuantity(num);
    }
  };

  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => prev > 1 ? prev - 1 : 1);

  return (
    <div className="bg-[color:var(--color-card)] border border-[color:var(--color-border-strong)] rounded-lg p-6 space-y-6 animate-in slide-in-from-right duration-300 w-full h-fit relative">
      {/* Close Icon */}
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)] transition-colors"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Header */}
      <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[19.2px] pr-8">
        Add {licenseType} license
      </h3>

      {/* Quantity Selector */}
      <div className="space-y-3">
        <label className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px]">
          Enter quantity
        </label>
        <div className="flex items-center border border-[color:var(--color-border-strong)] rounded-lg w-fit">
          <button
            onClick={decrementQuantity}
            className="p-2 text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors disabled:opacity-50"
            disabled={quantity <= 1}
          >
            <Minus className="w-4 h-4" />
          </button>
          <input
            type="number"
            value={quantity}
            onChange={(e) => handleQuantityChange(e.target.value)}
            min="1"
            className="w-12 text-center border-0 outline-none font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] bg-transparent py-2"
          />
          <button
            onClick={incrementQuantity}
            className="p-2 text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Pricing Display */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px]">
            Per license
          </span>
          <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[19.6px]">
            ${pricePerUser} / year
          </span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[19.2px]">
            Total
          </span>
          <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)] leading-[21.6px]">
            ${totalPrice}
          </span>
        </div>
      </div>

      {/* Proceed to Checkout Button */}
      <button className="w-full bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] py-3 px-4 rounded font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] leading-[16.8px] hover:bg-[color:var(--color-brand-hover)] transition-colors text-left">
        Proceed to checkout
      </button>
    </div>
  );
}
