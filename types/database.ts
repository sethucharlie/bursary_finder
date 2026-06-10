export type ListingType = 'job' | 'bursary'
export type TrackerStatus = 'saved' | 'applied' | 'interview' | 'offer'
export type OpportunityType = 'jobs' | 'bursaries' | 'both'
export type QualificationLevel = 'matric' | 'diploma' | 'degree' | 'honours' | 'masters'

export interface Listing {
  id: string
  title: string
  organisation: string
  location: string | null
  type: ListingType
  field_of_study: string | null
  closing_date: string | null
  source: string
  application_url: string
  url_hash: string
  raw_data: Record<string, unknown> | null
  created_at: string
  updated_at: string
}

export interface Profile {
  id: string
  name: string | null
  email: string | null
  qualification_level: QualificationLevel | null
  field_of_study: string | null
  skills: string[] | null
  location_preference: string | null
  opportunity_type: OpportunityType
  cv_url: string | null
  created_at: string
  updated_at: string
}

export interface UserListing {
  id: string
  user_id: string
  listing_id: string
  match_score: number | null
  status: TrackerStatus
  saved_at: string
  updated_at: string
}

export interface UserListingWithDetails extends UserListing {
  listing: Listing
}
