export type UserProfileType = 'student' | 'parent' | 'teacher' | 'other';
export type SubscriptionStatus = 'active' | 'expired' | 'cancelled' | 'pending';
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'cancelled';
export type PaymentProvider = 'mtn_momo' | 'orange_money';
export type DownloadType = 'exam' | 'correction';
export type AdminRole = 'admin' | 'moderator' | 'super_admin';

export interface UserProfile {
  id: string;
  email: string;
  full_name?: string;
  profile_type: UserProfileType;
  preferred_language: 'en' | 'fr';
  created_at: string;
  updated_at: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  description?: string;
  price_monthly: number; // in cents
  price_annual: number; // in cents
  features: string[];
  max_downloads_per_month?: number; // -1 for unlimited
  offline_access: boolean;
  created_at: string;
  updated_at: string;
}

export interface UserSubscription {
  id: string;
  user_id: string;
  plan_id: string;
  status: SubscriptionStatus;
  starts_at: string;
  expires_at: string;
  auto_renew: boolean;
  downloads_used: number;
  created_at: string;
  updated_at: string;
  plan?: SubscriptionPlan;
}

export interface Payment {
  id: string;
  user_id: string;
  subscription_id: string;
  provider: PaymentProvider;
  provider_transaction_id?: string;
  amount: number; // in cents
  currency: string;
  status: PaymentStatus;
  provider_response?: Record<string, any>;
  retry_count: number;
  created_at: string;
  updated_at: string;
}

export interface AcademicYear {
  id: string;
  year: string;
  is_current: boolean;
  created_at: string;
}

export interface Section {
  id: string;
  name: string;
  code: string;
  created_at: string;
}

export interface Establishment {
  id: string;
  name: string;
  type?: string;
  location?: string;
  created_at: string;
}

export interface Class {
  id: string;
  name: string;
  level: number;
  section_id: string;
  created_at: string;
  section?: Section;
}

export interface ExamPeriod {
  id: string;
  name: string;
  code: string;
  created_at: string;
}

export interface ExamType {
  id: string;
  name: string;
  code: string;
  created_at: string;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  created_at: string;
}

export interface Exam {
  id: string;
  title: string;
  year_id: string;
  section_id: string;
  establishment_id: string;
  class_id: string;
  period_id: string;
  type_id: string;
  subject_id: string;
  duration_minutes?: number;
  coefficient?: number;
  total_questions?: number;
  total_points?: number;
  file_url?: string;
  preview_url?: string;
  requires_subscription: boolean;
  created_at: string;
  updated_at: string;
  // Relations
  year?: AcademicYear;
  section?: Section;
  establishment?: Establishment;
  class?: Class;
  period?: ExamPeriod;
  type?: ExamType;
  subject?: Subject;
  corrections?: ExamCorrection[];
}

export interface ExamCorrection {
  id: string;
  exam_id: string;
  title: string;
  file_url: string;
  file_size?: number;
  requires_subscription: boolean;
  created_at: string;
  updated_at: string;
  exam?: Exam;
}

export interface UserDownload {
  id: string;
  user_id: string;
  exam_id?: string;
  correction_id?: string;
  download_type: DownloadType;
  downloaded_at: string;
}

export interface UserFavorite {
  id: string;
  user_id: string;
  exam_id: string;
  created_at: string;
  exam?: Exam;
}

export interface AdminUser {
  id: string;
  user_id: string;
  role: AdminRole;
  permissions: string[];
  created_at: string;
  updated_at: string;
  user?: UserProfile;
}

export interface AuditLog {
  id: string;
  user_id?: string;
  action: string;
  table_name: string;
  record_id?: string;
  old_data?: Record<string, any>;
  new_data?: Record<string, any>;
  created_at: string;
}

// Filter types for exam search
export interface ExamFilters {
  year_id?: string;
  section_id?: string;
  establishment_id?: string;
  class_id?: string;
  period_id?: string;
  type_id?: string;
  subject_id?: string;
  search?: string;
}

// API Response types
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  per_page: number;
  total_pages: number;
}

// Payment request types
export interface PaymentRequest {
  plan_id: string;
  provider: PaymentProvider;
  phone_number: string;
  billing_period: 'monthly' | 'annual';
}

export interface PaymentCallbackData {
  transaction_id: string;
  status: PaymentStatus;
  amount: number;
  currency: string;
  provider_data: Record<string, any>;
}