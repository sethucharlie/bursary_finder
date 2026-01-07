import { Opportunity } from '@/lib/types';

export const OPPORTUNITIES: Opportunity[] = [
  {
    id: '1',
    title: 'Future Tech Leaders Bursary 2026',
    company: 'Azania Bank',
    type: 'Bursary',
    academicLevel: 'Undergraduate',
    field: ['Computer Science', 'Information Systems', 'Informatics', 'Data Science'],
    location: 'Sandton, Johannesburg',
    deadline: '2025-09-30',
    applicationLink: 'https://example.com/apply-azania',
    description: 'A comprehensive bursary covering full tuition, university accommodation, text book allowance, and a monthly stipend. Includes vacation work opportunities.',
    isRemote: false,
    requirements: {
      minGpa: 65, // Representing 65% Aggregate
      citizenship: 'South African Citizen',
      documents: [
        'Certified ID Copy', 
        'Grade 12 Certificate', 
        'Full Academic Transcript', 
        'Proof of Registration'
      ]
    }
  },
  {
    id: '2',
    title: 'Retail Operations Internship',
    company: 'ShopRite Group',
    type: 'Internship',
    academicLevel: 'Graduate',
    field: ['Logistics', 'Supply Chain Management', 'Retail Business Management'],
    location: 'Brackenfell, Cape Town',
    deadline: '2025-11-15',
    applicationLink: 'https://example.com/apply-retail',
    description: 'A 12-month rotation program for graduates looking to enter the FMCG sector. Gain experience in distribution, floor management, and procurement.',
    isRemote: false,
    requirements: {
      minGpa: 60, // Representing 60% Aggregate
      citizenship: 'South African Citizen',
      documents: [
        'Certified ID Copy', 
        'Academic Transcript', 
        'CV',
        'Letter of Motivation'
      ]
    }
  },
  {
    id: '3',
    title: 'Software Dev Vacation Work',
    company: 'BBD Software Solutions',
    type: 'Vacation Work',
    academicLevel: 'Undergraduate (2nd/3rd Year)',
    field: ['Computer Science', 'Software Engineering'],
    location: 'Menlyn, Pretoria',
    deadline: '2025-08-01',
    applicationLink: 'https://example.com/apply-vac',
    description: 'Spend your June/July holidays building real software. You will be placed in a squad and assigned a mentor. Great opportunity to secure a grad offer.',
    isRemote: true,
    requirements: {
      minGpa: 70, // Representing 70% Aggregate
      citizenship: 'South African Citizen or Permanent Resident',
      documents: [
        'Certified ID Copy', 
        'Latest Academic Results'
      ]
    }
  },
  {
    id: '4',
    title: 'Civil Engineering Graduate Programme',
    company: 'Infrastructure SA',
    type: 'Graduate Programme',
    academicLevel: 'Honours/4th Year',
    field: ['Civil Engineering', 'Construction Management'],
    location: 'Umhlanga, KZN',
    deadline: '2025-10-31',
    applicationLink: 'https://example.com/apply-eng',
    description: 'Join our 2-year candidate engineer program. We provide mentorship towards ECSA professional registration and exposure to large-scale infrastructure projects.',
    isRemote: false,
    requirements: {
      minGpa: 60, 
      citizenship: 'South African Citizen',
      documents: [
        'Certified ID Copy', 
        'Full Academic Record', 
        'Driver\'s License Code B',
        'ECSA Student Registration Proof'
      ]
    }
  },
  {
    id: '5',
    title: 'Actuarial Science Bursary',
    company: 'Old Mutual',
    type: 'Bursary',
    academicLevel: 'Undergraduate',
    field: ['Actuarial Science', 'Statistics', 'Mathematics'],
    location: 'Pinelands, Cape Town',
    deadline: '2025-07-30',
    applicationLink: 'https://example.com/apply-actuary',
    description: 'We are looking for the sharpest minds. Covers 100% of university costs plus support for actuarial board exams.',
    isRemote: false,
    requirements: {
      minGpa: 75, // Representing 75% Aggregate
      citizenship: 'South African Citizen',
      documents: [
        'Certified ID Copy', 
        'Grade 11/12 Results (if entering)', 
        'University Transcript'
      ]
    }
  }
];