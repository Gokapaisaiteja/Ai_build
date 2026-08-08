import {
  AiAnalysisResult,
  CustomerIntent,
  CustomerObjection,
  CustomerSentiment,
  NextBestAction,
  ProductKnowledge,
} from '../../types';
import { searchKnowledgeBase } from '../rag/ragEngine';
import { runSelfCheckGuardrails } from './selfCheckGuard';

export function analyzeConversationFallback(
  transcript: string,
  customKb?: ProductKnowledge[]
): AiAnalysisResult {
  const text = transcript.toLowerCase();

  // RAG Search
  const searchResults = searchKnowledgeBase(transcript, 3, customKb);
  const topMatch = searchResults[0];

  // Intent Detection
  let intent: CustomerIntent = 'PRODUCT_INQUIRY';
  if (text.includes('hidden charge') || text.includes('extra fee') || text.includes('cost')) {
    intent = 'PRICE_CONCERN';
  } else if (text.includes('kyc') || text.includes('aadhaar') || text.includes('document')) {
    intent = 'KYC_ISSUE';
  } else if (text.includes('onboard') || text.includes('checkout') || text.includes('finish')) {
    intent = 'ONBOARDING_ISSUE';
  } else if (text.includes('trust') || text.includes('scam') || text.includes('safe') || text.includes('legit')) {
    intent = 'TRUST_CONCERN';
  } else if (text.includes('eligible') || text.includes('qualify') || text.includes('salary')) {
    intent = 'ELIGIBILITY_CONCERN';
  } else if (text.includes('not interested') || text.includes('no thanks') || text.includes('stop calling')) {
    intent = 'NOT_INTERESTED';
  } else if (text.includes('call me later') || text.includes('tomorrow') || text.includes('think about it')) {
    intent = 'FOLLOW_UP_REQUIRED';
  } else if (
    text.includes('want to buy') ||
    text.includes('sign me up') ||
    text.includes('how do i start') ||
    text.includes('ready')
  ) {
    intent = 'INTERESTED';
  }

  // Sentiment Detection
  let sentiment: CustomerSentiment = 'NEUTRAL';
  if (text.includes('great') || text.includes('awesome') || text.includes('ready') || text.includes('love')) {
    sentiment = 'POSITIVE';
  } else if (text.includes('frustrated') || text.includes('angry') || text.includes('annoyed') || text.includes('scam')) {
    sentiment = 'FRUSTRATED';
  } else if (text.includes('confused') || text.includes('don\'t understand') || text.includes('what do you mean')) {
    sentiment = 'CONFUSED';
  } else if (text.includes('worried') || text.includes('concerned') || text.includes('no thanks')) {
    sentiment = 'NEGATIVE';
  }

  // Objection Detection
  let objection: CustomerObjection = 'NONE';
  if (text.includes('hidden charge') || text.includes('extra fee')) {
    objection = 'HIDDEN_CHARGES';
  } else if (text.includes('cost') || text.includes('expensive') || text.includes('price')) {
    objection = 'COST';
  } else if (text.includes('kyc') || text.includes('paperwork') || text.includes('aadhaar')) {
    objection = 'KYC';
  } else if (text.includes('trust') || text.includes('safe') || text.includes('secure')) {
    objection = 'TRUST';
  } else if (text.includes('eligible') || text.includes('credit score')) {
    objection = 'ELIGIBILITY';
  } else if (text.includes('later') || text.includes('tomorrow') || text.includes('need time')) {
    objection = 'TIMING';
  } else if (text.includes('don\'t understand') || text.includes('confused')) {
    objection = 'PRODUCT_UNDERSTANDING';
  }

  // Next Best Action
  let nextBestAction: NextBestAction = 'EXPLAIN_PRODUCT';
  if (intent === 'PRICE_CONCERN') nextBestAction = 'CLARIFY_PRICING';
  else if (intent === 'KYC_ISSUE') nextBestAction = 'EXPLAIN_KYC';
  else if (intent === 'ONBOARDING_ISSUE') nextBestAction = 'SEND_ONBOARDING';
  else if (intent === 'FOLLOW_UP_REQUIRED') nextBestAction = 'SCHEDULE_FOLLOWUP';
  else if (intent === 'NOT_INTERESTED') nextBestAction = 'STOP_SELLING';
  else if (text.includes('guarantee') || text.includes('manager')) nextBestAction = 'ESCALATE_HUMAN';

  // Recommendation generation based on top RAG article
  let recommendation = '';
  if (objection === 'HIDDEN_CHARGES') {
    recommendation =
      'Reassure customer that Pay-in-3 is 100% Zero Cost with $0 interest, $0 setup fee, and $0 hidden charges when paid on schedule. Explain that total checkout cost is simply split into 3 equal parts (33.3% today, 33.3% in 30 days, 33.4% in 60 days).';
  } else if (objection === 'KYC' || intent === 'KYC_ISSUE') {
    recommendation =
      'Explain that digital KYC takes only 60 seconds with Aadhaar OTP or ID upload. Reassure that no physical paperwork is needed, data is AES-256 encrypted, and verification is mandatory for buyer protection.';
  } else if (intent === 'ONBOARDING_ISSUE') {
    recommendation =
      'Guide customer to complete auto-debit setup via UPI AutoPay or Debit Card. Send instant SMS onboarding link directly to their mobile.';
  } else if (intent === 'TRUST_CONCERN') {
    recommendation =
      'Highlight Pay-in-3 ISO-27001 certification, regulated bank partner backing, and 500,000+ satisfied monthly buyers across top retail merchants.';
  } else {
    recommendation =
      topMatch?.article.content ||
      'Pay-in-3 allows splitting your total purchase into 3 equal monthly payments with zero interest and zero fees when paid on time.';
  }

  // Dropoff risk
  let dropoffRisk: 'LOW' | 'MEDIUM' | 'HIGH' = 'LOW';
  if (intent === 'KYC_ISSUE' || intent === 'PRICE_CONCERN' || sentiment === 'FRUSTRATED') {
    dropoffRisk = 'HIGH';
  } else if (intent === 'FOLLOW_UP_REQUIRED' || objection === 'TIMING' || sentiment === 'CONFUSED') {
    dropoffRisk = 'MEDIUM';
  }

  const confidence = Math.min(0.95, Math.max(0.72, topMatch ? topMatch.score + 0.35 : 0.75));

  // Run Self-Check Guardrails
  const guardResult = runSelfCheckGuardrails(
    recommendation,
    confidence,
    searchResults.map((r) => r.article),
    transcript
  );

  return {
    intent,
    sentiment,
    objection,
    recommendation: guardResult.sanitized_recommendation,
    next_best_action: nextBestAction,
    confidence,
    source: topMatch ? `${topMatch.article.source} (${topMatch.article.source_section})` : 'Pay-in-3 Knowledge Base',
    source_section: topMatch?.article.source_section,
    human_review_required: guardResult.human_review_required,
    self_check_passed: guardResult.passed,
    dropoff_risk: dropoffRisk,
    reasoning: guardResult.flagged_reasons.length > 0 ? guardResult.flagged_reasons.join('; ') : 'Deterministic rule-based analysis verified against approved product KB.',
    matched_kb_articles: searchResults.map((r) => r.article),
  };
}
