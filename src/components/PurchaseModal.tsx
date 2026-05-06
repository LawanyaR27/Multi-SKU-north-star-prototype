import { useState } from "react";
import { X, Minus, Plus } from "lucide-react";

interface License {
  type: string;
  price: number;
  description: string;
  quantity: number;
}

interface PurchaseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PurchaseModal({ isOpen, onClose }: PurchaseModalProps) {
  const [licenses, setLicenses] = useState<License[]>([
    {
      type: "Enterprise",
      price: 948,
      description: "Access to 30,000+ top courses with advanced analytics",
      quantity: 0
    },
    {
      type: "AI Readiness",
      price: 708,
      description: "Access to Labs, workspace and Practice test",
      quantity: 0
    }
  ]);

  const incrementQuantity = (index: number) => {
    setLicenses(prev => prev.map((license, i) => 
      i === index ? { ...license, quantity: license.quantity + 1 } : license
    ));
  };

  const decrementQuantity = (index: number) => {
    setLicenses(prev => prev.map((license, i) => 
      i === index ? { ...license, quantity: Math.max(0, license.quantity - 1) } : license
    ));
  };

  const getTotalCost = () => {
    return licenses.reduce((total, license) => total + (license.quantity * license.price), 0);
  };

  const getTotalQuantity = () => {
    return licenses.reduce((total, license) => total + license.quantity, 0);
  };

  const hasSelections = getTotalQuantity() > 0;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-[color:var(--color-foreground)]/75 flex items-center justify-center z-50 animate-in fade-in duration-200">
      <div className="bg-[color:var(--color-card)] rounded-lg shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[color:var(--color-border-strong)]">
          <h2 className="font-[family:var(--font-family-bold)] text-[length:var(--text-4xl)] text-[color:var(--color-foreground)] leading-[28.8px]">
            Buy more Licenses
          </h2>
          <button 
            onClick={onClose}
            className="text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)] transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 overflow-y-auto max-h-[60vh]">
          {/* License Options */}
          <div className="space-y-4">
            <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)] leading-[21.6px]">
              License Options
            </h3>
            
            {licenses.map((license, index) => {
              const isSelected = license.quantity > 0;
              
              return (
                <div 
                  key={license.type}
                  className={`border rounded-lg p-4 transition-all ${
                    isSelected 
                      ? 'border-[color:var(--color-brand)] bg-[color:var(--color-brand-light)]' 
                      : 'border-[color:var(--color-border-strong)] hover:border-[color:var(--color-placeholder)]'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[19.2px]">
                          {license.type}
                        </h4>
                        <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] leading-[16.8px]">
                          ${license.price}/year
                        </span>
                      </div>
                      <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px] mb-4">
                        {license.description}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className="flex items-center border border-[color:var(--color-border-strong)] rounded-lg">
                        <button
                          onClick={() => decrementQuantity(index)}
                          className="p-2 text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors"
                          disabled={license.quantity <= 0}
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-4 py-2 font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] min-w-[3rem] text-center">
                          {license.quantity}
                        </span>
                        <button
                          onClick={() => incrementQuantity(index)}
                          className="p-2 text-[color:var(--color-muted-foreground)] hover:text-[color:var(--color-foreground)] hover:bg-[color:var(--color-surface)] transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  {license.quantity > 0 && (
                    <div className="mt-3 pt-3 border-t border-[color:var(--color-border-strong)]">
                      <div className="flex justify-between items-center">
                        <span className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px]">
                          Subtotal ({license.quantity} licenses)
                        </span>
                        <span className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[19.2px]">
                          ${(license.quantity * license.price).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-[color:var(--color-border-strong)] p-6 bg-[color:var(--color-surface)]">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="font-[family:var(--font-family-bold)] text-[length:var(--text-lg)] text-[color:var(--color-foreground)] leading-[21.6px]">
                Total: ${getTotalCost().toLocaleString()}
              </div>
              {hasSelections && (
                <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[19.6px]">
                  {getTotalQuantity()} licenses selected
                </div>
              )}
            </div>
          </div>
          
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 border border-[color:var(--color-border-strong)] text-[color:var(--color-foreground)] py-3 px-4 rounded-lg font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] leading-[16.8px] hover:bg-[color:var(--color-surface)] transition-colors text-left"
            >
              Cancel
            </button>
            <button
              disabled={!hasSelections}
              className={`flex-1 py-3 px-4 rounded-lg font-[family:var(--font-family-bold)] text-[length:var(--text-xs)] leading-[16.8px] transition-colors text-left ${
                hasSelections
                  ? 'bg-[color:var(--color-brand)] text-[color:var(--color-primary-foreground)] hover:bg-[color:var(--color-brand-hover)]'
                  : 'bg-[color:var(--color-border-strong)] text-[color:var(--color-placeholder)] cursor-not-allowed'
              }`}
            >
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}