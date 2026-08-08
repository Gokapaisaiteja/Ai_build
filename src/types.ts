/**
 * Shared Type Definitions for AI Voice Co-Pilot for Inside Sales
 */

export type InterestStatus =
  | 'INTERESTED'
  | 'HIGH_INTENT'
  | 'PRICE_CONCERN'
  | 'TRUST_CONCERN'
  | 'KYC_PENDING'
  | 'ONBOARDING_PENDING'
  | 'NOT_INTERESTED'
  | 'CONFUSED'
  | 'INQUIRY';

export type KycStatus = 'NOT_STARTED' | 'PENDING' | 'VERIFIED' | 'FAILED';

export type OnboardingStatus = 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED' | 'DROPPED_OFF';

export type FollowupStatus = 'NONE' | 'SCHEDULED' | 'COMPLETED' | 'OVERDUE' | 'CANCELLED';

export type CustomerIntent =
  | 'INTERESTED'
  | 'PRODUCT_INQUIRY'
  | 'PRICE_CONCERN'
  | 'TRUST_CONCERN'
  | 'ELIGIBILITY_CONCERN'
  | 'KYC_ISSUE'
  | 'ONBOARDING_ISSUE'
  | 'NOT_INTERESTED'
  | 'FOLLOW_UP_REQUIRED';

export type CustomerSentiment = 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE' | 'FRUSTRATED' | 'CONFUSED';

export type CustomerObjection =
  | 'COST'
  | 'HIDDEN_CHARGES'
  | 'ELIGIBILITY'
  | 'TRUST'
  | 'KYC'
  | 'DOCUMENTATION'
  | 'PRODUCT_UNDERSTANDING'
  | 'TIMING'
  | 'NONE';

export type NextBestAction =
  | 'EXPLAIN_PRODUCT'
  | 'CLARIFY_PRICING'
  | 'EXPLAIN_KYC'
  | 'SEND_ONBOARDING'
  | 'SCHEDULE_FOLLOWUP'
  | 'ESCALATE_HUMAN'
  | 'STOP_SELLING';

export interface Customer {
  id: string;
  customer_id: string;
  name: string;
  phone: string;
  email: string;
  interest_status: InterestStatus;
  kyc_status: KycStatus;
  onboarding_status: OnboardingStatus;
  followup_status: FollowupStatus;
  product_interest: string;
  created_at: string;
  updated_at: string;
}

export interface SalesAgent {
  id: string;
  agent_id: string;
  name: string;
  email: string;
  created_at: string;
}

export interface Session {
  id: string;
  session_id: string;
  customer_id: string;
  agent_id: string;
  consent_given: boolean;
  ai_assisted: boolean;
  status: 'ACTIVE' | 'COMPLETED' | 'TERMINATED';
  started_at: string;
  ended_at?: string;
}

export interface Interaction {
  id: string;
  customer_id: string;
  session_id: string;
  transcript: string;
  intent: CustomerIntent;
  sentiment: CustomerSentiment;
  objection: CustomerObjection;
  recommendation: string;
  next_best_action: NextBestAction;
  confidence: number; // 0.0 - 1.0
  human_review_required: boolean;
  created_at: string;
}

export interface Followup {
  id: string;
  customer_id: string;
  reason: string;
  scheduled_time: string;
  status: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';
  notes: string;
  created_at: string;
  updated_at: string;
}

export type KbCategory =
  | 'OVERVIEW'
  | 'ELIGIBILITY'
  | 'BENEFITS'
  | 'FEES'
  | 'KYC'
  | 'ONBOARDING'
  | 'FAQS'
  | 'OBJECTIONS'
  | 'COMPLIANCE';

export interface ProductKnowledge {
  id: string;
  title: string;
  category: KbCategory;
  content: string;
  source: string;
  source_section: string;
  version: string;
  created_at: string;
  updated_at: string;
}

export interface AuditLog {
  id: string;
  user_id: string;
  action: string;
  entity: string;
  entity_id: string;
  details: string;
  timestamp: string;
}

export interface AiAnalysisResult {
  intent: CustomerIntent;
  sentiment: CustomerSentiment;
  objection: CustomerObjection;
  recommendation: string;
  next_best_action: NextBestAction;
  confidence: number;
  source: string;
  source_section?: string;
  human_review_required: boolean;
  self_check_passed: boolean;
  dropoff_risk?: 'LOW' | 'MEDIUM' | 'HIGH';
  reasoning?: string;
  flagged_terms?: string[];
  matched_kb_articles?: ProductKnowledge[];
}

export interface TestScenario {
  id: string;
  title: string;
  customer_name: string;
  customer_id: string;
  transcript: string;
  description: string;
  expected_intent: CustomerIntent;
  expected_objection: CustomerObjection;
}
