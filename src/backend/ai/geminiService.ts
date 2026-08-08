import { GoogleGenAI, Type } from '@google/genai';
import {
  AiAnalysisResult,
  CustomerIntent,
  CustomerObjection,
  CustomerSentiment,
  NextBestAction,
  ProductKnowledge,
} from '../../types';
import { searchKnowledgeBase } from '../rag/ragEngine';
import { analyzeConversationFallback } from './fallbackAnalyzer';
import { runSelfCheckGuardrails } from './selfCheckGuard';

function cleanJsonString(str: string): string {
  return str
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/, '')
    .replace(/\s*```$/, '')
    .trim();
}

export async function analyzeConversationWithGemini(
  transcript: string,
  customKb?: ProductKnowledge[]
): Promise<AiAnalysisResult> {
  const startTime = Date.now();
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.trim() === '') {
    console.log('[AI Engine] GEMINI_API_KEY not configured or placeholder. Using fallback rule-based analyzer.');
    return analyzeConversationFallback(transcript, customKb);
  }

  // 1. RAG Knowledge Retrieval
  const searchResults = searchKnowledgeBase(transcript, 3, customKb);
  const matchedArticles = searchResults.map((r) => r.article);
  const kbContext = matchedArticles
    .map((a) => `[ID: ${a.id}] ${a.title} (${a.source_section}): ${a.content}`)
    .join('\n\n');

  try {
    console.log(`[AI Engine] Analyzing conversation with Gemini 3.6 Flash (transcript len: ${transcript.length})...`);
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const systemInstruction = `
You are an expert AI Voice Co-Pilot for Inside Sales, assisting sales agents selling a Pay-in-3 Zero-Cost EMI affordability product.
Analyze the customer conversation transcript alongside the provided Approved Product Knowledge Base context.

STRICT COMPLIANCE RULES:
- You must ONLY recommend sales script answers supported by the provided Approved Knowledge Base.
- NEVER invent or promise custom interest rates, loan approvals, credit limits, or fee waivers.
- If the customer asks for guaranteed loan approval, custom waivers, or financial promises, set human_review_required = true.

CATEGORIES FOR STRUCTURED OUTPUT:
1. Intent: INTERESTED, PRODUCT_INQUIRY, PRICE_CONCERN, TRUST_CONCERN, ELIGIBILITY_CONCERN, KYC_ISSUE, ONBOARDING_ISSUE, NOT_INTERESTED, FOLLOW_UP_REQUIRED
2. Sentiment: POSITIVE, NEUTRAL, NEGATIVE, FRUSTRATED, CONFUSED
3. Objection: COST, HIDDEN_CHARGES, ELIGIBILITY, TRUST, KYC, DOCUMENTATION, PRODUCT_UNDERSTANDING, TIMING, NONE
4. Next Best Action: EXPLAIN_PRODUCT, CLARIFY_PRICING, EXPLAIN_KYC, SEND_ONBOARDING, SCHEDULE_FOLLOWUP, ESCALATE_HUMAN, STOP_SELLING
5. Recommendation: Concise, highly actionable 2-3 sentence talking point for the sales agent to address the customer's question directly.
6. Confidence: Floating number between 0.0 and 1.0.
7. Dropoff Risk: LOW, MEDIUM, or HIGH.
`;

    const userPrompt = `
CONVERSATION TRANSCRIPT:
"${transcript}"

APPROVED KNOWLEDGE BASE CONTEXT:
${kbContext}

Analyze the conversation and return structured output.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.2,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            intent: { type: Type.STRING },
            sentiment: { type: Type.STRING },
            objection: { type: Type.STRING },
            recommendation: { type: Type.STRING },
            next_best_action: { type: Type.STRING },
            confidence: { type: Type.NUMBER },
            dropoff_risk: { type: Type.STRING },
            source: { type: Type.STRING },
            reasoning: { type: Type.STRING },
          },
          required: [
            'intent',
            'sentiment',
            'objection',
            'recommendation',
            'next_best_action',
            'confidence',
          ],
        },
      },
    });

    const rawText = response.text;
    if (!rawText) {
      throw new Error('Empty response from Gemini API');
    }

    const cleaned = cleanJsonString(rawText);
    const parsed = JSON.parse(cleaned);

    // Validate enum casts safely
    const intent: CustomerIntent = (parsed.intent as CustomerIntent) || 'PRODUCT_INQUIRY';
    const sentiment: CustomerSentiment = (parsed.sentiment as CustomerSentiment) || 'NEUTRAL';
    const objection: CustomerObjection = (parsed.objection as CustomerObjection) || 'NONE';
    const nextBestAction: NextBestAction =
      (parsed.next_best_action as NextBestAction) || 'EXPLAIN_PRODUCT';
    const confidence = typeof parsed.confidence === 'number' ? parsed.confidence : 0.88;
    const dropoffRisk = (parsed.dropoff_risk as 'LOW' | 'MEDIUM' | 'HIGH') || 'LOW';

    // Run Self-Check Guardrails
    const guardResult = runSelfCheckGuardrails(
      parsed.recommendation || '',
      confidence,
      matchedArticles,
      transcript
    );

    const topArticle = matchedArticles[0];
    const sourceString = topArticle
      ? `${topArticle.source} (${topArticle.source_section})`
      : 'Pay-in-3 Official KB';

    const elapsed = Date.now() - startTime;
    console.log(`[AI Engine] Gemini analysis completed successfully in ${elapsed}ms. Intent: ${intent}, Action: ${nextBestAction}`);

    return {
      intent,
      sentiment,
      objection,
      recommendation: guardResult.sanitized_recommendation,
      next_best_action: nextBestAction,
      confidence,
      source: sourceString,
      source_section: topArticle?.source_section,
      human_review_required: guardResult.human_review_required,
      self_check_passed: guardResult.passed,
      dropoff_risk: dropoffRisk,
      reasoning: parsed.reasoning || (guardResult.flagged_reasons.length ? guardResult.flagged_reasons.join('; ') : 'Analyzed via Gemini 3.6 Flash & verified against Pay-in-3 KB.'),
      matched_kb_articles: matchedArticles,
    };
  } catch (err: any) {
    console.error(`[AI Engine Error] Gemini analysis failed: ${err.message}. Falling back to deterministic analyzer.`);
    return analyzeConversationFallback(transcript, customKb);
  }
}
