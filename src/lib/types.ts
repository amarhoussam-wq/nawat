export type Locale = 'ar' | 'fr' | 'en';

export type InitiativeStatus = 'proposed' | 'in_progress' | 'completed';

export type SubmissionCategory =
  | 'concern'
  | 'initiative'
  | 'activity'
  | 'idea'
  | 'participation';

export type SubmissionStatus =
  | 'New'
  | 'Under Review'
  | 'Accepted for Further Study'
  | 'Completed'
  | 'Rejected';

export type ContactStatus = 'unread' | 'read' | 'replied' | 'archived';

export interface Program {
  id: string;
  slug: string;
  order_index: number;
  title_ar: string;
  title_fr: string;
  title_en: string;
  subtitle_ar: string;
  subtitle_fr: string;
  subtitle_en: string;
  description_ar: string;
  description_fr: string;
  description_en: string;
  details_ar: string[];
  details_fr: string[];
  details_en: string[];
  icon: string;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Initiative {
  id: string;
  slug: string;
  status: InitiativeStatus;
  program_slug: string;
  title_ar: string;
  title_fr: string;
  title_en: string;
  summary_ar: string;
  summary_fr: string;
  summary_en: string;
  description_ar: string;
  description_fr: string;
  description_en: string;
  image_url: string | null;
  location: string;
  target_date: string | null;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface Activity {
  id: string;
  title_ar: string;
  title_fr: string;
  title_en: string;
  description_ar: string;
  description_fr: string;
  description_en: string;
  event_date: string;
  location: string;
  image_url: string | null;
  status: 'upcoming' | 'completed';
  created_at: string;
  updated_at: string;
}

export interface YouthSubmission {
  id: string;
  category: SubmissionCategory;
  title: string;
  description: string;
  submitter_name: string | null;
  submitter_email: string | null;
  submitter_phone: string | null;
  is_anonymous: boolean;
  status: SubmissionStatus;
  admin_notes: string;
  created_at: string;
  updated_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: ContactStatus;
  created_at: string;
}

export interface LocalizedText {
  ar: string;
  fr: string;
  en: string;
}

export interface FounderProfile {
  name: LocalizedText;
  role: LocalizedText;
  location: LocalizedText;
  bio: LocalizedText;
  education: LocalizedText;
  professional_background: LocalizedText;
  digital_innovation: LocalizedText;
  projects_achievements: LocalizedText;
  community_activities: LocalizedText;
  youth_vision: LocalizedText;
}

export interface SiteContactInfo {
  email: string;
  location_ar: string;
  location_fr: string;
  location_en: string;
  facebook_url: string;
  instagram_url: string;
  linkedin_url: string;
  x_url: string;
}

export interface AdminStats {
  totalInitiatives: number;
  proposedInitiatives: number;
  inProgressInitiatives: number;
  completedInitiatives: number;
  totalPrograms: number;
  totalActivities: number;
  totalSubmissions: number;
  newSubmissions: number;
  totalMessages: number;
  unreadMessages: number;
}
