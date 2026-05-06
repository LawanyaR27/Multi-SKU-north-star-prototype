import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import svgPaths from '../imports/svg-gypjirt9v';

interface AllocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAllocate: (amount: number) => void;
  licenseType: string;
  availableInDefault: number;
  poolName: string;
}

export function AllocationModal({
  isOpen,
  onClose,
  onAllocate,
  licenseType,
  availableInDefault,
  poolName
}: AllocationModalProps) {
  const [allocationAmount, setAllocationAmount] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const amount = parseInt(allocationAmount);
    
    // Validation
    if (isNaN(amount) || amount <= 0) {
      setError('Please enter a valid number greater than 0');
      return;
    }
    
    if (amount > availableInDefault) {
      setError(`Cannot allocate more than ${availableInDefault} available licenses`);
      return;
    }
    
    // Clear error and proceed with allocation
    setError('');
    onAllocate(amount);
    handleClose();
  };

  const handleClose = () => {
    setAllocationAmount('');
    setError('');
    onClose();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setAllocationAmount(value);
    
    // Clear error when user starts typing
    if (error) {
      setError('');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px] bg-[color:var(--color-card)]">
        <DialogHeader>
          <DialogTitle className="font-[family-name:var(--font-family-bold)] text-[length:var(--text-xl)] text-foreground leading-[24px]">
            Allocate {licenseType} license to {poolName}
          </DialogTitle>
          <DialogDescription className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-lg)] text-muted-foreground leading-[25.2px]">
            Move {licenseType.toLowerCase()} licenses from the default license pool to {poolName}.
          </DialogDescription>
        </DialogHeader>
        
        <div className="box-border content-stretch flex flex-col gap-6 items-start justify-start p-0 relative size-full py-4">
          {/* Pool Information Container */}
          <div className="bg-surface relative rounded-lg shrink-0 w-full">
            <div
              aria-hidden="true"
              className="absolute border border-border-strong border-solid inset-0 pointer-events-none rounded-lg"
            />
            <div className="relative size-full">
              <div className="box-border content-stretch flex flex-col gap-6 items-start justify-start p-[16px] relative w-full">
                
                {/* Allocating from */}
                <div className="box-border content-stretch flex flex-col gap-[9px] items-start justify-start p-0 relative shrink-0 w-full">
                  <div className="font-[family-name:var(--font-family-bold)] leading-[0] not-italic relative shrink-0 text-muted-foreground text-[length:var(--text-sm)] text-left w-full">
                    <p className="block leading-[1.2]">Allocating from</p>
                  </div>
                  
                  {/* Default pool select */}
                  <div className="bg-card max-w-[800px] relative rounded shrink-0 w-full">
                    <div
                      aria-hidden="true"
                      className="absolute border border-placeholder border-solid inset-[-0.5px] pointer-events-none rounded-[4.5px]"
                    />
                    <div className="flex flex-row items-center max-w-inherit relative size-full">
                      <div className="box-border content-stretch flex flex-row gap-2 items-center justify-start max-w-inherit px-3 py-[9px] relative w-full">
                        <div className="basis-0 box-border content-stretch flex flex-row gap-2 grow items-center justify-start min-h-px min-w-px p-0 relative shrink-0">
                          <div className="basis-0 flex flex-col font-[family-name:var(--font-family-regular)] grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-muted-foreground text-[length:var(--text-base)] text-left">
                            <p className="block leading-[1.4]">Default license pool</p>
                          </div>
                          <div className="relative shrink-0 size-5">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                              <g>
                                <path d={svgPaths.p341a9300} fill="var(--foreground)" />
                              </g>
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="font-[family-name:var(--font-family-regular)] leading-[0] not-italic relative shrink-0 text-muted-foreground text-[length:var(--text-sm)] text-left w-full">
                    <p className="block leading-[1.4]">{licenseType} licenses left : {availableInDefault.toLocaleString()}</p>
                  </div>
                </div>

                {/* Allocating to */}
                <div className="box-border content-stretch flex flex-col gap-[9px] items-start justify-start p-0 relative shrink-0 w-full">
                  <div className="font-[family-name:var(--font-family-bold)] leading-[0] not-italic relative shrink-0 text-muted-foreground text-[length:var(--text-sm)] text-left w-full">
                    <p className="block leading-[1.2]">Allocating to</p>
                  </div>
                  
                  {/* Target pool select (disabled) */}
                  <div className="bg-surface max-w-[800px] relative rounded shrink-0 w-full">
                    <div
                      aria-hidden="true"
                      className="absolute border border-border-strong border-solid inset-[-0.5px] pointer-events-none rounded-[4.5px]"
                    />
                    <div className="flex flex-row items-center max-w-inherit relative size-full">
                      <div className="box-border content-stretch flex flex-row gap-2 items-center justify-start max-w-inherit px-3 py-[9px] relative w-full">
                        <div className="basis-0 box-border content-stretch flex flex-row gap-2 grow items-center justify-start min-h-px min-w-px p-0 relative shrink-0">
                          <div className="basis-0 flex flex-col font-[family-name:var(--font-family-regular)] grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-muted-foreground text-[length:var(--text-base)] text-left">
                            <p className="block leading-[1.4]">{poolName}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>

          {/* Input Section */}
          <div className="box-border content-stretch flex flex-col gap-[9px] items-start justify-start p-0 relative shrink-0 w-full">
            <div className="font-[family-name:var(--font-family-bold)] leading-[0] not-italic relative shrink-0 text-muted-foreground text-[length:var(--text-sm)] text-left w-full">
              <p className="block leading-[1.2]">Number of {licenseType} licenses to allocate</p>
            </div>
            
            <div className="bg-surface max-w-[800px] relative rounded shrink-0 w-full">
              <div
                aria-hidden="true"
                className="absolute border border-border-strong border-solid inset-[-0.5px] pointer-events-none rounded-[4.5px]"
              />
              <div className="flex flex-row items-center max-w-inherit relative size-full">
                <div className="box-border content-stretch flex flex-row gap-2 items-center justify-start max-w-inherit px-3 py-[9px] relative w-full">
                  <div className="basis-0 box-border content-stretch flex flex-row gap-2 grow items-center justify-start min-h-px min-w-px p-0 relative shrink-0">
                    <div className="basis-0 flex flex-col font-[family-name:var(--font-family-regular)] grow justify-center leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-muted-foreground text-[length:var(--text-base)] text-left w-full">
                      <input
                        type="number"
                        min="1"
                        max={availableInDefault}
                        value={allocationAmount}
                        onChange={handleInputChange}
                        placeholder="Enter quantity"
                        className="w-full bg-transparent border-none outline-none text-foreground placeholder-muted-foreground font-[family-name:var(--font-family-regular)] text-[length:var(--text-base)] leading-[1.4]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {error && (
              <p className="font-[family-name:var(--font-family-regular)] text-[length:var(--text-sm)] text-destructive leading-[1.4]">
                {error}
              </p>
            )}
          </div>
        </div>

        <DialogFooter className="flex gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            className="font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] border-border-strong text-muted-foreground hover:bg-surface"
          >
            Cancel
          </Button>
          <Button
            onClick={(e) => {
              e.preventDefault();
              handleSubmit(e as any);
            }}
            disabled={!allocationAmount || parseInt(allocationAmount) <= 0 || parseInt(allocationAmount) > availableInDefault}
            className="bg-brand text-[color:var(--color-primary-foreground)] font-[family-name:var(--font-family-bold)] text-[length:var(--text-sm)] hover:bg-brand-hover disabled:bg-border-strong disabled:text-placeholder"
          >
            Allocate licenses
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}