export type OpportunityType = 'Bursary' | 'Internship' | 'Vacation Work' | 'Graduate Programme';

export interface OpportunityRequirements {
  minGpa?: number;
  citizenship: string;
  documents: string[];
}

export interface Opportunity {
  id: string;
  title: string;
  company: string;
  type: OpportunityType;
  academicLevel: string;
  field: string[];
  location: string;
  deadline: string;
  applicationLink: string;
  description: string;
  requirements: OpportunityRequirements;
  isRemote?: boolean;
}