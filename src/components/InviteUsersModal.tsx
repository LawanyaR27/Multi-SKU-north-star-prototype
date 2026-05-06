import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Search, Info, Check, User } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Checkbox } from './ui/checkbox';
import RadioEmpty from '../imports/RadioEmpty-115-1017';
import { mockTeams } from '../data/mockTeams';
import { toast } from 'sonner@2.0.3';
import svgPaths from '../imports/svg-4nzq3oda6o';

interface InviteUsersModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInviteUsers?: (inviteData: {
    emails: string[];
    licensePool: string;
    licenseType: string;
    groups: string[];
    language: string;
    customMessage: string;
  }) => void;
}

export function InviteUsersModal({ isOpen, onClose, onInviteUsers = () => {} }: InviteUsersModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [emails, setEmails] = useState(['', '', '']);
  const [licensePool, setLicensePool] = useState('Default license pool');
  const [licenseType, setLicenseType] = useState('Enterprise');
  const [selectedGroups, setSelectedGroups] = useState<string[]>([]);
  const [language, setLanguage] = useState('English');
  const [customMessage, setCustomMessage] = useState('Good news! Lawanya has invited you to the Test Udemy Business account');
  const [groupSearch, setGroupSearch] = useState('');

  const availableLicensePools = [
    'Default license pool',
    'Marketing',
    'Engineering',
    'Sales'
  ];

  const availableLicenseTypes = [
    { id: 'enterprise', name: 'Enterprise', description: 'Full access to all courses, advanced analytics, and premium support.', available: 1000 },
    { id: 'ai-readiness', name: 'AI Readiness', description: 'Specialized AI and machine learning courses for technical teams.', available: 200 },
    { id: 'ai-growth', name: 'AI Growth', description: 'Advanced AI courses with hands-on projects and mentorship.', available: 100 }
  ];

  const availableLanguages = ['English', 'Spanish', 'Japanese', 'Indonesia'];

  const availableGroups = mockTeams.map(team => team.name);

  const filteredGroups = availableGroups.filter(group => 
    group.toLowerCase().includes(groupSearch.toLowerCase())
  );

  const handleEmailChange = (index: number, value: string) => {
    const newEmails = [...emails];
    newEmails[index] = value;
    setEmails(newEmails);
  };

  const addEmailField = () => {
    setEmails([...emails, '']);
  };

  const removeEmailField = (index: number) => {
    if (emails.length > 3) {
      const newEmails = emails.filter((_, i) => i !== index);
      setEmails(newEmails);
    }
  };

  const handleGroupToggle = (groupName: string) => {
    setSelectedGroups(prev => 
      prev.includes(groupName) 
        ? prev.filter(g => g !== groupName)
        : [...prev, groupName]
    );
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    const validEmails = emails.filter(email => email.trim() !== '');
    
    onInviteUsers({
      emails: validEmails,
      licensePool,
      licenseType,
      groups: selectedGroups,
      language,
      customMessage
    });

    // Show success toast
    toast.success("Invitations sent successfully", {
      description: `${validEmails.length} invitation${validEmails.length === 1 ? '' : 's'} sent to users. They will receive an email with instructions to join.`,
    });
    
    // Close modal
    onClose();
  };

  const isNextDisabled = () => {
    switch (currentStep) {
      case 1:
        return emails.filter(email => email.trim() !== '').length === 0;
      case 2:
        return !licensePool || !licenseType;
      case 3:
        return false; // Groups are optional
      case 4:
        return false;
      default:
        return false;
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="box-border content-stretch flex flex-col gap-4 items-start justify-start p-0 relative shrink-0 w-full max-w-[550px]">
            {/* Title and Email Fields */}
            <div className="box-border content-stretch flex flex-col gap-4 items-start justify-start p-0 relative shrink-0 w-full">
              <div className="flex flex-col font-[family:var(--font-family-bold)] justify-center leading-[0] not-italic relative shrink-0 text-[color:var(--color-foreground)] text-[length:var(--text-sm)] w-full">
                <p className="block leading-[1.2]">Type the emails of people you want to invite to udemy</p>
              </div>
              
              {/* Email Input Fields */}
              <div className="box-border content-stretch flex flex-col gap-3 items-start justify-start p-0 relative shrink-0 w-full">
                {emails.map((email, index) => (
                  <div key={index} className="box-border content-stretch flex gap-3 items-center justify-start p-0 relative shrink-0 w-full">
                    {/* Avatar */}
                    <div className="relative rounded-[100px] shrink-0 size-12">
                      <div className="absolute inset-0">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" role="presentation" viewBox="0 0 48 48">
                          <circle
                            cx="24"
                            cy="24"
                            fill="var(--primary)"
                            r="23.5"
                            stroke="var(--border-strong)"
                          />
                        </svg>
                      </div>
                      <div className="absolute inset-1/4 overflow-clip">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                          <g id="person">
                            <path d={svgPaths.p3b6e240} fill="white" />
                          </g>
                        </svg>
                      </div>
                    </div>
                    
                    {/* Input Field */}
                    <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start flex-1 p-0 relative">
                      <div className="bg-[color:var(--color-card)] h-12 relative rounded shrink-0 w-full">
                        <div className="flex flex-row items-center h-full overflow-clip relative w-full">
                          <div className="box-border content-stretch flex gap-4 items-center justify-start h-full px-4 py-2 relative w-full">
                            <input
                              type="email"
                              value={email}
                              onChange={(e) => handleEmailChange(index, e.target.value)}
                              placeholder="Type user email"
                              className="font-[family:var(--font-family-regular)] flex-1 text-[color:var(--color-muted-foreground)] text-[length:var(--text-base)] bg-transparent border-none outline-none w-full"
                              style={{ lineHeight: 1.4 }}
                            />
                          </div>
                        </div>
                        <div
                          aria-hidden="true"
                          className="absolute border border-[color:var(--color-placeholder)] border-solid inset-[-0.5px] pointer-events-none rounded-[4.5px]"
                        />
                      </div>
                    </div>
                    
                    {/* Remove button for extra fields */}
                    {emails.length > 3 && (
                      <button
                        type="button"
                        onClick={() => removeEmailField(index)}
                        className="text-[color:var(--color-placeholder)] hover:text-[color:var(--color-muted-foreground)] p-1 shrink-0"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
            
            {/* Add Another User Button */}
            {emails.length < 10 && (
              <div className="relative rounded shrink-0 w-full mt-2">
                <div className="flex flex-row items-center justify-end overflow-clip relative w-full">
                  <button
                    type="button"
                    onClick={addEmailField}
                    className="box-border content-stretch flex gap-1 items-center justify-end px-1 py-2 relative"
                  >
                    <div className="relative shrink-0 size-4">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                        <g id="expand-plus">
                          <path d={svgPaths.p2d1bf80} fill="var(--brand)" />
                        </g>
                      </svg>
                    </div>
                    <div className="flex flex-col font-[family:var(--font-family-bold)] justify-center leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[color:var(--color-brand)] text-[length:var(--text-sm)] text-nowrap ml-1">
                      <p className="block leading-[1.2] whitespace-pre">
                        Add another user
                      </p>
                    </div>
                  </button>
                </div>
              </div>
            )}
          </div>
        );

      case 2:
        return (
          <div className="space-y-6 w-full max-w-[550px]">
            <div>
              <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-xl)] text-[color:var(--color-foreground)] leading-[24px] mb-2">
                Manage licenses
              </h3>
              <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)] leading-[22.4px] mb-6">
                Please choose what license pool the new users will be allocated
              </p>
              
              <div className="space-y-6">
                <div>
                  <Label className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] mb-3 block">
                    License Pool
                  </Label>
                  <Select value={licensePool} onValueChange={setLicensePool}>
                    <SelectTrigger className="w-full h-12 text-[length:var(--text-base)]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {availableLicensePools.map((pool) => (
                        <SelectItem key={pool} value={pool}>
                          {pool}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Label className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)]">
                      Select license add on
                    </Label>
                    <Info className="w-4 h-4 text-[color:var(--color-placeholder)]" />
                  </div>
                  
                  <RadioGroup value={licenseType} onValueChange={setLicenseType} className="space-y-3">
                    {availableLicenseTypes.map((license) => (
                      <div key={license.id} className="flex items-start space-x-3 p-3 border border-[color:var(--color-border-strong)] rounded-lg hover:border-[color:var(--color-brand)] transition-colors">
                        <RadioGroupItem
                          value={license.name}
                          id={license.id}
                          className="mt-1"
                        />
                        <div className="flex-1 space-y-1">
                          <Label htmlFor={license.id} className="font-[family:var(--font-family-bold)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] cursor-pointer">
                            {license.name}
                          </Label>
                          <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-muted-foreground)] leading-[16.8px]">
                            {license.description}
                          </p>
                          <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-xs)] text-[color:var(--color-placeholder)] leading-[16.8px]">
                            {license.available} licenses available
                          </p>
                        </div>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6 w-full max-w-[550px]">
            <div>
              <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] leading-[24px] mb-2">
                Add selected users to groups
              </h3>
              <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-muted-foreground)] leading-[22.4px] mb-4">
                Organize learners into teams and project groups, then assign specific content to each group. Learners can be part of multiple groups simultaneously
              </p>

              <div className="bg-[color:var(--color-info-light)] border border-[color:var(--color-info)] rounded-lg p-3 mb-4" style={{ borderColor: 'var(--info)', opacity: 0.9 }}>
                <div className="flex items-start gap-2">
                  <Info className="w-4 h-4 text-[color:var(--color-info)] mt-0.5 flex-shrink-0" />
                  <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)]">
                    This list excludes Okta managed groups. Manage membership of these groups through Okta.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[color:var(--color-placeholder)]" />
                  <Input
                    type="text"
                    placeholder="Search groups"
                    value={groupSearch}
                    onChange={(e) => setGroupSearch(e.target.value)}
                    className="pl-10 font-[family:var(--font-family-regular)] text-[length:var(--text-base)] h-12"
                  />
                </div>

                <div className="space-y-2 max-h-[150px] overflow-y-auto">
                  {filteredGroups.map((group) => (
                    <div key={group} className="flex items-center space-x-3 p-2 hover:bg-[color:var(--color-surface)] rounded transition-colors">
                      <Checkbox
                        id={group}
                        checked={selectedGroups.includes(group)}
                        onCheckedChange={() => handleGroupToggle(group)}
                      />
                      <Label htmlFor={group} className="font-[family:var(--font-family-regular)] text-[length:var(--text-sm)] text-[color:var(--color-foreground)] cursor-pointer flex-1">
                        {group}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6 w-full max-w-[550px]">
            <div>
              <h3 className="font-[family:var(--font-family-bold)] text-[length:var(--text-xl)] text-[color:var(--color-foreground)] leading-[24px] mb-2">
                Add a custom message
              </h3>
              <p className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)] leading-[22.4px] mb-4">
                The following message will be included in the invitation email that will be sent to the new users.
              </p>

              <div className="space-y-4">
                <div>
                  <Label className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] mb-3 block">
                    Invite language
                  </Label>
                  <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger className="w-full h-12 text-[length:var(--text-base)]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {availableLanguages.map((lang) => (
                        <SelectItem key={lang} value={lang}>
                          {lang}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="font-[family:var(--font-family-bold)] text-[length:var(--text-base)] text-[color:var(--color-foreground)] mb-3 block">
                    Custom Message
                  </Label>
                  <Textarea
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    placeholder="Enter your custom message"
                    className="min-h-[100px] font-[family:var(--font-family-regular)] text-[length:var(--text-base)] p-4"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (!isOpen) return null;

  // Header Component
  const HeaderMinimal = () => (
    <div className="bg-[color:var(--color-card)] h-[76px] relative shrink-0 w-full" style={{ boxShadow: 'var(--shadow-sm)' }}>
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-center flex flex-wrap gap-6 h-[76px] items-center justify-start px-6 py-0 relative w-full">
          {/* Title Space */}
          <div className="basis-0 box-border content-stretch flex gap-6 grow items-center justify-start min-h-px min-w-px p-0 relative shrink-0">
            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
              <div className="[grid-area:1_/_1] flex flex-col font-[family:var(--font-family-bold)] justify-center ml-0 mt-[11px] not-italic relative text-[color:var(--color-foreground)] text-[length:var(--text-lg)] text-nowrap translate-y-[-50%]">
                <p className="block leading-[1.2] whitespace-pre">Invite new users</p>
              </div>
            </div>
          </div>
          
          {/* Close Button */}
          <div className="box-border content-stretch flex gap-1 items-center justify-center overflow-clip px-1 py-[14.5px] relative rounded shrink-0">
            <button onClick={onClose} className="relative shrink-0 size-5">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                <g id="close">
                  <path d={svgPaths.p9642f00} fill="var(--brand)" />
                </g>
              </svg>
            </button>
          </div>
          
          {/* Progress */}
          <div className="absolute bottom-0 box-border content-stretch flex h-1 items-start justify-start left-0 p-0 right-0">
            <div className="basis-0 box-border content-stretch flex gap-2.5 grow h-full items-center justify-start min-h-px min-w-px p-0 relative shrink-0">
              <div className="basis-0 box-border content-stretch flex flex-col grow h-full items-start justify-start min-h-px min-w-px p-0 relative rounded-[100000px] shrink-0">
                <div className="basis-0 bg-[color:var(--color-brand)] grow min-h-px min-w-px opacity-20 shrink-0 w-full" />
                <div 
                  className="absolute bg-[color:var(--color-brand)] bottom-0 left-0 rounded-br-[100000px] rounded-tr-[100000px] top-0 transition-all duration-300"
                  style={{ right: `${100 - (currentStep / 4) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Bottom Panel Component  
  const BottomPanel = () => (
    <div className="h-[72px] relative shrink-0 w-full">
      <div className="absolute bg-[color:var(--color-card)] inset-0" style={{ boxShadow: 'var(--shadow-sm-up)' }} />
      
      {/* Previous Button - left aligned (only for steps 2-4) */}
      {currentStep > 1 && (
        <div className="absolute border border-[color:var(--color-brand)] box-border content-stretch flex gap-1 items-center justify-center overflow-clip px-3 py-[14.5px] left-6 rounded top-1/2 translate-y-[-50%]">
          <button
            onClick={handlePrevious}
            className="font-[family:var(--font-family-bold)] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[color:var(--color-brand)] text-[length:var(--text-base)] text-nowrap"
          >
            <p className="[text-overflow:inherit] block leading-[1.2] overflow-inherit whitespace-pre">
              Previous
            </p>
          </button>
        </div>
      )}
      
      {/* Step indicator - centered */}
      <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="font-[family:var(--font-family-regular)] text-[length:var(--text-base)] text-[color:var(--color-muted-foreground)]">
          Step {currentStep} of 4
        </div>
      </div>
      
      {/* Next/Send Button - right aligned */}
      <div className="absolute bg-[color:var(--color-brand)] box-border content-stretch flex gap-1 items-center justify-center overflow-clip px-3 py-[14.5px] right-6 rounded top-1/2 translate-y-[-50%]">
        <button
          onClick={currentStep === 4 ? handleSubmit : handleNext}
          disabled={isNextDisabled()}
          className="font-[family:var(--font-family-bold)] leading-[0] not-italic overflow-ellipsis overflow-hidden relative shrink-0 text-[color:var(--color-primary-foreground)] text-[length:var(--text-base)] text-nowrap disabled:opacity-50"
        >
          <p className="[text-overflow:inherit] block leading-[1.2] overflow-inherit whitespace-pre">
            {currentStep === 4 ? 'Send invitations' : 'Next'}
          </p>
        </button>
      </div>
    </div>
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[600px] h-[600px] overflow-hidden p-0 rounded-2xl">
        <DialogTitle className="sr-only">
          Invite new users
        </DialogTitle>
        <DialogDescription className="sr-only">
          Invite new users to your Udemy Business account through a 4-step process including email input, license selection, group assignment, and custom message creation.
        </DialogDescription>
        
        <div className="bg-[color:var(--color-card)] box-border content-stretch flex flex-col items-center justify-start overflow-hidden p-0 relative rounded-2xl size-full">
          <HeaderMinimal />
          
          {/* Main Body */}
          <div className="relative shrink-0 w-full flex-1 overflow-y-auto min-h-0">
            <div className="flex flex-col items-center justify-start relative w-full h-full">
              <div className="box-border content-stretch flex flex-col gap-2.5 items-center justify-start px-6 py-6 relative w-full">
                {renderStepContent()}
              </div>
            </div>
          </div>
          
          <BottomPanel />
        </div>
      </DialogContent>
    </Dialog>
  );
}