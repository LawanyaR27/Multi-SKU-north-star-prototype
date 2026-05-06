import { Briefcase, Zap, Shield } from "lucide-react";
import { AddOnType } from './licenseAddOnsConfig';

export interface LicenseOption {
  type: string;
  name: string;
  description: string;
  remaining: number;
  icon: React.ReactNode;
}

export const availableLicenses: LicenseOption[] = [
  { 
    type: 'Enterprise', 
    remaining: 1000,
    name: 'Enterprise',
    description: 'Full access to all courses, advanced analytics, and premium support with unlimited learning paths.',
    icon: <Shield className="w-5 h-5 text-[#6d28d2]" />
  },
  { 
    type: 'AI Readiness', 
    remaining: 1000,
    name: 'AI Readiness',
    description: 'Specialized AI and machine learning courses designed for technical teams and data professionals.',
    icon: <Zap className="w-5 h-5 text-[#06b6d4]" />
  },
  { 
    type: 'AI Growth', 
    remaining: 1000,
    name: 'AI Growth',
    description: 'Advanced AI courses with hands-on projects, mentorship, and certification programs.',
    icon: <Briefcase className="w-5 h-5 text-[#10b981]" />
  }
];

export const licenseFilterOptions = [
  'All license types',
  'Enterprise only',
  'AI Readiness only',
  'AI Growth only',
  'No license'
];

export const groupFilterOptions = [
  'All groups',
  'Growth and Discovery',
  'Globalization', 
  'Instructor',
  'Creative',
  'Not in a group'
];

export const licensePoolFilterOptions = [
  'All license pools',
  'Default license pool',
  'Marketing',
  'Engineering',
  'Sales'
];

// Extended user interface with add-ons
export interface UserWithAddOns {
  id: string;
  name: string;
  email: string;
  status: 'Active' | 'Inactive';
  groups: string[];
  joinedDate: string;
  licensePool: string;
  licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null;
  addOns: AddOnType[];
  avatar: string;
  hasGroupAdmin?: boolean;
  isAdmin?: boolean;
  department?: string;
}
