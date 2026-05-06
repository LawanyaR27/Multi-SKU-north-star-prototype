export interface User {
  id: string;
  name: string;
  email: string;
  initials: string;
  avatar?: string;
  license?: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null;
  lastActive?: string;
  role?: string;
  department?: string;
}

export interface Team {
  id: string;
  name: string;
  color: string;
  memberIds: string[];
}

export interface TeamSummary {
  teamName: string;
  userCount: number;
  color: string;
}

// Generate 50 users with sample license assignments
export const mockUsers: User[] = [
  // Growth and Discovery Team (12 users) - Mix of Enterprise and AI licenses
  { id: '1', name: 'Alice Johnson', email: 'alice.johnson@company.com', initials: 'AJ', license: 'Enterprise', lastActive: '2 hours ago', role: 'Product Manager', department: 'Growth and Discovery' },
  { id: '2', name: 'Bob Smith', email: 'bob.smith@company.com', initials: 'BS', license: 'AI Readiness', lastActive: '1 day ago', role: 'Data Analyst', department: 'Growth and Discovery' },
  { id: '3', name: 'Charlie Brown', email: 'charlie.brown@company.com', initials: 'CB', license: 'AI Growth', lastActive: '3 hours ago', role: 'UX Designer', department: 'Growth and Discovery' },
  { id: '4', name: 'Diana Prince', email: 'diana.prince@company.com', initials: 'DP', license: 'AI Growth', lastActive: '5 hours ago', role: 'Marketing Specialist', department: 'Growth and Discovery' },
  { id: '5', name: 'Ethan Hunt', email: 'ethan.hunt@company.com', initials: 'EH', license: 'Enterprise', lastActive: '1 hour ago', role: 'Growth Hacker', department: 'Growth and Discovery' },
  { id: '6', name: 'Fiona Gallagher', email: 'fiona.gallagher@company.com', initials: 'FG', license: 'AI Growth', lastActive: '4 hours ago', role: 'Business Analyst', department: 'Growth and Discovery' },
  { id: '7', name: 'George Washington', email: 'george.washington@company.com', initials: 'GW', license: 'AI Readiness', lastActive: '2 days ago', role: 'Product Owner', department: 'Growth and Discovery' },
  { id: '8', name: 'Hannah Montana', email: 'hannah.montana@company.com', initials: 'HM', license: 'Enterprise', lastActive: '6 hours ago', role: 'User Researcher', department: 'Growth and Discovery' },
  { id: '9', name: 'Ian Malcolm', email: 'ian.malcolm@company.com', initials: 'IM', license: 'AI Growth', lastActive: '3 days ago', role: 'Data Scientist', department: 'Growth and Discovery' },
  { id: '10', name: 'Jane Austin', email: 'jane.austin@company.com', initials: 'JA', license: 'AI Growth', lastActive: '1 day ago', role: 'Content Strategist', department: 'Growth and Discovery' },
  { id: '11', name: 'Kevin Hart', email: 'kevin.hart@company.com', initials: 'KH', license: null, lastActive: '5 hours ago', role: 'Marketing Manager', department: 'Growth and Discovery' },
  { id: '12', name: 'Luna Lovegood', email: 'luna.lovegood@company.com', initials: 'LL', license: 'Enterprise', lastActive: '2 hours ago', role: 'Product Designer', department: 'Growth and Discovery' },

  // Globalization Team (13 users) - Primarily Enterprise with some Pro
  { id: '13', name: 'Michael Jordan', email: 'michael.jordan@company.com', initials: 'MJ', license: 'Enterprise', lastActive: '1 hour ago', role: 'Localization Manager', department: 'Globalization' },
  { id: '14', name: 'Nina Simone', email: 'nina.simone@company.com', initials: 'NS', license: 'AI Growth', lastActive: '3 hours ago', role: 'Translation Coordinator', department: 'Globalization' },
  { id: '15', name: 'Oscar Wilde', email: 'oscar.wilde@company.com', initials: 'OW', license: 'Enterprise', lastActive: '2 days ago', role: 'Cultural Consultant', department: 'Globalization' },
  { id: '16', name: 'Priya Sharma', email: 'priya.sharma@company.com', initials: 'PS', license: 'AI Growth', lastActive: '4 hours ago', role: 'International Marketing', department: 'Globalization' },
  { id: '17', name: 'Quinn Fabray', email: 'quinn.fabray@company.com', initials: 'QF', license: 'Enterprise', lastActive: '1 day ago', role: 'Global Content Manager', department: 'Globalization' },
  { id: '18', name: 'Rachel Green', email: 'rachel.green@company.com', initials: 'RG', license: 'AI Growth', lastActive: '6 hours ago', role: 'Regional Specialist', department: 'Globalization' },
  { id: '19', name: 'Steve Rogers', email: 'steve.rogers@company.com', initials: 'SR', license: 'Enterprise', lastActive: '2 hours ago', role: 'Compliance Officer', department: 'Globalization' },
  { id: '20', name: 'Tina Turner', email: 'tina.turner@company.com', initials: 'TT', license: 'AI Growth', lastActive: '5 hours ago', role: 'Market Researcher', department: 'Globalization' },
  { id: '21', name: 'Uma Thurman', email: 'uma.thurman@company.com', initials: 'UT', license: 'Enterprise', lastActive: '3 hours ago', role: 'Project Manager', department: 'Globalization' },
  { id: '22', name: 'Victor Hugo', email: 'victor.hugo@company.com', initials: 'VH', license: 'AI Growth', lastActive: '1 day ago', role: 'Content Translator', department: 'Globalization' },
  { id: '23', name: 'Wanda Maximoff', email: 'wanda.maximoff@company.com', initials: 'WM', license: null, lastActive: '4 hours ago', role: 'Localization Engineer', department: 'Globalization' },
  { id: '24', name: 'Xavier Charles', email: 'xavier.charles@company.com', initials: 'XC', license: 'Enterprise', lastActive: '2 days ago', role: 'Global Strategy Lead', department: 'Globalization' },
  { id: '25', name: 'Yuki Tanaka', email: 'yuki.tanaka@company.com', initials: 'YT', license: 'AI Growth', lastActive: '1 hour ago', role: 'Regional Coordinator', department: 'Globalization' },

  // Instructor Team (12 users) - Heavy focus on AI licenses for learning
  { id: '26', name: 'Zoe Barnes', email: 'zoe.barnes@company.com', initials: 'ZB', license: 'AI Readiness', lastActive: '3 hours ago', role: 'Senior Instructor', department: 'Instructor' },
  { id: '27', name: 'Adam Smith', email: 'adam.smith@company.com', initials: 'AS', license: 'AI Growth', lastActive: '2 hours ago', role: 'Curriculum Designer', department: 'Instructor' },
  { id: '28', name: 'Betty White', email: 'betty.white@company.com', initials: 'BW', license: 'AI Growth', lastActive: '1 day ago', role: 'Learning Specialist', department: 'Instructor' },
  { id: '29', name: 'Carl Jung', email: 'carl.jung@company.com', initials: 'CJ', license: 'AI Readiness', lastActive: '5 hours ago', role: 'Educational Psychologist', department: 'Instructor' },
  { id: '30', name: 'Dolly Parton', email: 'dolly.parton@company.com', initials: 'DP', license: 'AI Growth', lastActive: '4 hours ago', role: 'Training Manager', department: 'Instructor' },
  { id: '31', name: 'Eddie Murphy', email: 'eddie.murphy@company.com', initials: 'EM', license: 'Enterprise', lastActive: '6 hours ago', role: 'Content Creator', department: 'Instructor' },
  { id: '32', name: 'Florence Nightingale', email: 'florence.nightingale@company.com', initials: 'FN', license: 'AI Readiness', lastActive: '2 days ago', role: 'Learning Analytics', department: 'Instructor' },
  { id: '33', name: 'Gordon Ramsay', email: 'gordon.ramsay@company.com', initials: 'GR', license: 'AI Growth', lastActive: '1 hour ago', role: 'Skills Assessment', department: 'Instructor' },
  { id: '34', name: 'Helen Keller', email: 'helen.keller@company.com', initials: 'HK', license: 'AI Growth', lastActive: '3 hours ago', role: 'Accessibility Specialist', department: 'Instructor' },
  { id: '35', name: 'Isaac Newton', email: 'isaac.newton@company.com', initials: 'IN', license: 'AI Readiness', lastActive: '1 day ago', role: 'Course Developer', department: 'Instructor' },
  { id: '36', name: 'Julia Child', email: 'julia.child@company.com', initials: 'JC', license: null, lastActive: '5 hours ago', role: 'Learning Experience Designer', department: 'Instructor' },
  { id: '37', name: 'Kanye West', email: 'kanye.west@company.com', initials: 'KW', license: 'AI Growth', lastActive: '2 hours ago', role: 'Instructional Designer', department: 'Instructor' },

  // Creative Team (13 users) - Mix of Pro and AI Growth for creative skills
  { id: '38', name: 'Leonardo DaVinci', email: 'leonardo.davinci@company.com', initials: 'LD', license: 'AI Growth', lastActive: '4 hours ago', role: 'Creative Director', department: 'Creative' },
  { id: '39', name: 'Maya Angelou', email: 'maya.angelou@company.com', initials: 'MA', license: 'AI Growth', lastActive: '1 day ago', role: 'Brand Designer', department: 'Creative' },
  { id: '40', name: 'Pablo Picasso', email: 'pablo.picasso@company.com', initials: 'PP', license: 'AI Growth', lastActive: '3 hours ago', role: 'Visual Designer', department: 'Creative' },
  { id: '41', name: 'Oprah Winfrey', email: 'oprah.winfrey@company.com', initials: 'OW', license: 'AI Growth', lastActive: '6 hours ago', role: 'Content Producer', department: 'Creative' },
  { id: '42', name: 'Robin Williams', email: 'robin.williams@company.com', initials: 'RW', license: 'AI Growth', lastActive: '2 hours ago', role: 'Video Editor', department: 'Creative' },
  { id: '43', name: 'Salvador Dali', email: 'salvador.dali@company.com', initials: 'SD', license: 'AI Growth', lastActive: '1 hour ago', role: 'Art Director', department: 'Creative' },
  { id: '44', name: 'Toni Morrison', email: 'toni.morrison@company.com', initials: 'TM', license: 'AI Growth', lastActive: '5 hours ago', role: 'Copywriter', department: 'Creative' },
  { id: '45', name: 'Vincent Van Gogh', email: 'vincent.vangogh@company.com', initials: 'VV', license: 'AI Growth', lastActive: '3 days ago', role: 'Graphic Designer', department: 'Creative' },
  { id: '46', name: 'Walt Disney', email: 'walt.disney@company.com', initials: 'WD', license: 'AI Growth', lastActive: '2 days ago', role: 'Animation Director', department: 'Creative' },
  { id: '47', name: 'Zaha Hadid', email: 'zaha.hadid@company.com', initials: 'ZH', license: 'AI Growth', lastActive: '1 day ago', role: 'UI/UX Designer', department: 'Creative' },
  { id: '48', name: 'Andy Warhol', email: 'andy.warhol@company.com', initials: 'AW', license: 'AI Growth', lastActive: '4 hours ago', role: 'Digital Artist', department: 'Creative' },
  { id: '49', name: 'Frida Kahlo', email: 'frida.kahlo@company.com', initials: 'FK', license: null, lastActive: '2 hours ago', role: 'Illustrator', department: 'Creative' },
  { id: '50', name: 'Georgia O\'Keeffe', email: 'georgia.okeefe@company.com', initials: 'GO', license: 'AI Growth', lastActive: '6 hours ago', role: 'Creative Strategist', department: 'Creative' },

  // Users not in any group (10 users) - Mixed licenses and some unassigned
  { id: '51', name: 'Albert Einstein', email: 'albert.einstein@company.com', initials: 'AE', license: 'Enterprise', lastActive: '1 hour ago', role: 'Consultant', department: 'Independent' },
  { id: '52', name: 'Marie Curie', email: 'marie.curie@company.com', initials: 'MC', license: 'AI Readiness', lastActive: '3 hours ago', role: 'Research Scientist', department: 'Independent' },
  { id: '53', name: 'Nikola Tesla', email: 'nikola.tesla@company.com', initials: 'NT', license: 'AI Growth', lastActive: '2 days ago', role: 'Innovation Lead', department: 'Independent' },
  { id: '54', name: 'Ada Lovelace', email: 'ada.lovelace@company.com', initials: 'AL', license: 'AI Readiness', lastActive: '5 hours ago', role: 'Technology Advisor', department: 'Independent' },
  { id: '55', name: 'Stephen Hawking', email: 'stephen.hawking@company.com', initials: 'SH', license: 'AI Growth', lastActive: '1 day ago', role: 'Strategy Consultant', department: 'Independent' },
  { id: '56', name: 'Jane Goodall', email: 'jane.goodall@company.com', initials: 'JG', license: null, lastActive: '4 hours ago', role: 'Behavioral Analyst', department: 'Independent' },
  { id: '57', name: 'Charles Darwin', email: 'charles.darwin@company.com', initials: 'CD', license: 'Enterprise', lastActive: '6 hours ago', role: 'Research Consultant', department: 'Independent' },
  { id: '58', name: 'Katherine Johnson', email: 'katherine.johnson@company.com', initials: 'KJ', license: 'AI Readiness', lastActive: '2 hours ago', role: 'Data Consultant', department: 'Independent' },
  { id: '59', name: 'Alan Turing', email: 'alan.turing@company.com', initials: 'AT', license: 'AI Growth', lastActive: '1 day ago', role: 'AI Consultant', department: 'Independent' },
  { id: '60', name: 'Rosalind Franklin', email: 'rosalind.franklin@company.com', initials: 'RF', license: null, lastActive: '3 hours ago', role: 'Quality Assurance', department: 'Independent' },
];

export const mockTeams: Team[] = [
  {
    id: 'growth-discovery',
    name: 'Growth and Discovery',
    color: 'bg-blue-500',
    memberIds: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12']
  },
  {
    id: 'globalization',
    name: 'Globalization',
    color: 'bg-green-500',
    memberIds: ['13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25']
  },
  {
    id: 'instructor',
    name: 'Instructor',
    color: 'bg-purple-500',
    memberIds: ['26', '27', '28', '29', '30', '31', '32', '33', '34', '35', '36', '37']
  },
  {
    id: 'creative',
    name: 'Creative',
    color: 'bg-orange-500',
    memberIds: ['38', '39', '40', '41', '42', '43', '44', '45', '46', '47', '48', '49', '50']
  }
];

export function getTeamSummaries(): TeamSummary[] {
  return mockTeams.map(team => ({
    teamName: team.name,
    userCount: team.memberIds.length,
    color: team.color
  }));
}

// Utility functions for license management
export function getUsersByLicenseType(licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null): User[] {
  return mockUsers.filter(user => user.license === licenseType);
}

export function assignLicenseToUser(userId: string, licenseType: 'Enterprise' | 'AI Readiness' | 'AI Growth' | null): void {
  const user = mockUsers.find(u => u.id === userId);
  if (user) {
    user.license = licenseType;
  }
}

export function getLicenseUtilizationStats() {
  const stats = {
    Enterprise: { assigned: 0, total: 1000 },
    'AI Readiness': { assigned: 0, total: 1000 },
    'AI Growth': { assigned: 0, total: 1000 }
  };

  mockUsers.forEach(user => {
    if (user.license && stats[user.license]) {
      stats[user.license].assigned++;
    }
  });

  return stats;
}