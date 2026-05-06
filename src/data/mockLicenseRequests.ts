export interface LicenseRequest {
  id: string;
  name: string;
  email: string;
  avatar: string;
  status: 'pending' | 'approved' | 'rejected' | 'auto-approved';
  source: 'Labs' | 'Assessments' | 'Course' | 'Learning paths';
  requestDate: string;
  requestedLicenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth';
  department?: string;
}

export const mockLicenseRequests: LicenseRequest[] = [
  {
    id: 'req-1',
    name: 'Aaron Parker',
    email: 'aaron.parker@udemy.com',
    avatar: 'AP',
    status: 'pending',
    source: 'Labs',
    requestDate: '12/07/2024',
    requestedLicenseType: 'Enterprise',
    department: 'Engineering'
  },
  {
    id: 'req-2',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@udemy.com',
    avatar: 'SJ',
    status: 'pending',
    source: 'Assessments',
    requestDate: '02/07/2024',
    requestedLicenseType: 'AI Readiness',
    department: 'Marketing'
  },
  {
    id: 'req-3',
    name: 'Mike Chen',
    email: 'mike.chen@udemy.com',
    avatar: 'MC',
    status: 'pending',
    source: 'Course',
    requestDate: '28/06/2024',
    requestedLicenseType: 'Enterprise',
    department: 'Design'
  },
  {
    id: 'req-4',
    name: 'Emma Wilson',
    email: 'emma.wilson@udemy.com',
    avatar: 'EW',
    status: 'pending',
    source: 'Learning paths',
    requestDate: '25/06/2024',
    requestedLicenseType: 'AI Readiness',
    department: 'Product'
  },
  {
    id: 'req-5',
    name: 'David Brown',
    email: 'david.brown@udemy.com',
    avatar: 'DB',
    status: 'pending',
    source: 'Labs',
    requestDate: '20/06/2024',
    requestedLicenseType: 'Enterprise',
    department: 'Sales'
  },
  {
    id: 'req-6',
    name: 'Lisa Taylor',
    email: 'lisa.taylor@udemy.com',
    avatar: 'LT',
    status: 'pending',
    source: 'Assessments',
    requestDate: '15/06/2024',
    requestedLicenseType: 'AI Readiness',
    department: 'HR'
  },
  // Adding more to reach 24 requests
  {
    id: 'req-7',
    name: 'John Smith',
    email: 'john.smith@udemy.com',
    avatar: 'JS',
    status: 'pending',
    source: 'Course',
    requestDate: '10/06/2024',
    requestedLicenseType: 'Enterprise',
    department: 'Finance'
  },
  {
    id: 'req-8',
    name: 'Maria Garcia',
    email: 'maria.garcia@udemy.com',
    avatar: 'MG',
    status: 'auto-approved',
    source: 'Learning paths',
    requestDate: '05/06/2024',
    requestedLicenseType: 'Enterprise',
    department: 'Operations'
  },
  {
    id: 'req-9',
    name: 'Robert Lee',
    email: 'robert.lee@udemy.com',
    avatar: 'RL',
    status: 'rejected',
    source: 'Labs',
    requestDate: '01/06/2024',
    requestedLicenseType: 'AI Growth',
    department: 'Research'
  },
  {
    id: 'req-10',
    name: 'Jennifer White',
    email: 'jennifer.white@udemy.com',
    avatar: 'JW',
    status: 'pending',
    source: 'Assessments',
    requestDate: '28/05/2024',
    requestedLicenseType: 'Enterprise',
    department: 'Customer Success'
  },
  {
    id: 'req-11',
    name: 'Alex Thompson',
    email: 'alex.thompson@udemy.com',
    avatar: 'AT',
    status: 'pending',
    source: 'Course',
    requestDate: '25/05/2024',
    requestedLicenseType: 'Enterprise',
    department: 'Engineering'
  },
  {
    id: 'req-12',
    name: 'Rachel Kim',
    email: 'rachel.kim@udemy.com',
    avatar: 'RK',
    status: 'pending',
    source: 'Learning paths',
    requestDate: '22/05/2024',
    requestedLicenseType: 'AI Readiness',
    department: 'Data Science'
  },
  {
    id: 'req-13',
    name: 'Mark Davis',
    email: 'mark.davis@udemy.com',
    avatar: 'MD',
    status: 'pending',
    source: 'Labs',
    requestDate: '20/05/2024',
    requestedLicenseType: 'Enterprise',
    department: 'Quality Assurance'
  },
  {
    id: 'req-14',
    name: 'Nancy Rodriguez',
    email: 'nancy.rodriguez@udemy.com',
    avatar: 'NR',
    status: 'approved',
    source: 'Assessments',
    requestDate: '18/05/2024',
    requestedLicenseType: 'Enterprise',
    department: 'Legal'
  },
  {
    id: 'req-15',
    name: 'Kevin Wilson',
    email: 'kevin.wilson@udemy.com',
    avatar: 'KW',
    status: 'pending',
    source: 'Course',
    requestDate: '15/05/2024',
    requestedLicenseType: 'AI Growth',
    department: 'Business Development'
  },
  {
    id: 'req-16',
    name: 'Amy Chang',
    email: 'amy.chang@udemy.com',
    avatar: 'AC',
    status: 'pending',
    source: 'Learning paths',
    requestDate: '12/05/2024',
    requestedLicenseType: 'Enterprise',
    department: 'UX Design'
  },
  {
    id: 'req-17',
    name: 'Steven Miller',
    email: 'steven.miller@udemy.com',
    avatar: 'SM',
    status: 'rejected',
    source: 'Labs',
    requestDate: '10/05/2024',
    requestedLicenseType: 'Enterprise',
    department: 'IT Support'
  },
  {
    id: 'req-18',
    name: 'Catherine Brown',
    email: 'catherine.brown@udemy.com',
    avatar: 'CB',
    status: 'pending',
    source: 'Assessments',
    requestDate: '08/05/2024',
    requestedLicenseType: 'AI Readiness',
    department: 'Content Strategy'
  },
  {
    id: 'req-19',
    name: 'Daniel Martinez',
    email: 'daniel.martinez@udemy.com',
    avatar: 'DM',
    status: 'pending',
    source: 'Course',
    requestDate: '05/05/2024',
    requestedLicenseType: 'Enterprise',
    department: 'DevOps'
  },
  {
    id: 'req-20',
    name: 'Helen Wu',
    email: 'helen.wu@udemy.com',
    avatar: 'HW',
    status: 'auto-approved',
    source: 'Learning paths',
    requestDate: '03/05/2024',
    requestedLicenseType: 'Enterprise',
    department: 'Partnerships'
  },
  {
    id: 'req-21',
    name: 'Brian Johnson',
    email: 'brian.johnson@udemy.com',
    avatar: 'BJ',
    status: 'pending',
    source: 'Labs',
    requestDate: '01/05/2024',
    requestedLicenseType: 'AI Growth',
    department: 'Security'
  },
  {
    id: 'req-22',
    name: 'Olivia Green',
    email: 'olivia.green@udemy.com',
    avatar: 'OG',
    status: 'pending',
    source: 'Assessments',
    requestDate: '28/04/2024',
    requestedLicenseType: 'Enterprise',
    department: 'Analytics'
  },
  {
    id: 'req-23',
    name: 'Thomas Anderson',
    email: 'thomas.anderson@udemy.com',
    avatar: 'TA',
    status: 'rejected',
    source: 'Course',
    requestDate: '25/04/2024',
    requestedLicenseType: 'Enterprise',
    department: 'Compliance'
  },
  {
    id: 'req-24',
    name: 'Jessica Liu',
    email: 'jessica.liu@udemy.com',
    avatar: 'JL',
    status: 'pending',
    source: 'Learning paths',
    requestDate: '22/04/2024',
    requestedLicenseType: 'AI Readiness',
    department: 'Product Marketing'
  }
];

// Helper function to get total requests count
export const getTotalRequestsCount = (): number => {
  return mockLicenseRequests.length;
};

// Helper function to get pending requests count
export const getPendingRequestsCount = (): number => {
  return mockLicenseRequests.filter(request => request.status === 'pending').length;
};