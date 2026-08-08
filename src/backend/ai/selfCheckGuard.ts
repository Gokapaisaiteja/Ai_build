import { AiAnalysisResult, ProductKnowledge } from '../../types';

export interface GuardrailCheckResult {
  passed: boolean;
  human_review_required: boolean;
  flagged_reasons: string[];
  sanitized_recommendation: string;
}

const BANNED_HALLUCINATED_TERMS = [
  'guarantee approval',
  'guaranteed credit limit',
  'i approve your loan',
  'i will waive your interest',
  '100% approval rate',
  'no kyc needed ever',
  'cashback $500',
  'free iphone',
  'custom discount rate',
];

const FINALLY_SENSITIVE_KEYWORDS = [
  'approve credit',
  'reject credit',
  'approve loan',
  'guarantee limit',
  'waive late fee',
  'change interest rate',
  'bypass kyc',
];

export function runSelfCheckGuardrails(
  rawRecommendation: string,
  confidence: number,
  matchedArticles: ProductKnowledge[],
  transcript: string
): GuardrailCheckResult {
  const flaggedReasons: string[] = [];
  let humanReviewRequired = false;
  let passed = true;
  let sanitizedRecommendation = rawRecommendation;

  const lowerRec = rawRecommendation.toLowerCase();
  const lowerTranscript = transcript.toLowerCase();

  // 1. Check for banned or hallucinated financial terms
  BANNED_HALLUCINATED_TERMS.forEach((term) => {
    if (lowerRec.includes(term)) {
      passed = false;
      humanReviewRequired = true;
      flaggedReasons.push(`AI generated prohibited financial term: "${term}"`);
    }
  });

  // 2. Check for credit/financial decision requests
  FINALLY_SENSITIVE_KEYWORDS.forEach((keyword) => {
    if (lowerTranscript.includes(keyword) || lowerRec.includes(keyword)) {
      humanReviewRequired = true;
      flaggedReasons.push(`Sensitive financial decision or waiver request detected: "${keyword}"`);
    }
  });

  // 3. Confidence threshold check
  if (confidence < 0.65) {
    passed = false;
    humanReviewRequired = true;
    flaggedReasons.push(`Low AI confidence score (${confidence.toFixed(2)} < 0.65 threshold)`);
  }

  // 4. Source KB availability check
  if (!matchedArticles || matchedArticles.length === 0) {
    passed = false;
    humanReviewRequired = true;
    flaggedReasons.push('No matching approved product knowledge articles found');
  }

  // 5. If guardrails failed or human review required for financial decision, sanitize output
  if (!passed || lowerRec.includes('guarantee') || lowerRec.includes('unsupported')) {
    sanitizedRecommendation =
      'Information not available in the approved product knowledge base or requires financial approval. Human verification required.';
    humanReviewRequired = true;
  }

  return {
    passed,
    human_review_required: humanReviewRequired,
    flagged_reasons: flaggedReasons,
    sanitized_recommendation: sanitizedRecommendation,
  };
}
