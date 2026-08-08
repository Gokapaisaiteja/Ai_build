import { ProductKnowledge } from '../../types';
import { APPROVED_PRODUCT_KNOWLEDGE } from './knowledgeBase';

export interface RagSearchResult {
  article: ProductKnowledge;
  score: number;
  snippet: string;
}

/**
 * Clean and tokenize text for vector/keyword similarity matching
 */
function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2);
}

/**
 * Compute cosine-like term similarity score between transcript text and product KB article
 */
export function searchKnowledgeBase(
  query: string,
  limit: number = 3,
  customKb?: ProductKnowledge[]
): RagSearchResult[] {
  const kbList = customKb && customKb.length > 0 ? customKb : APPROVED_PRODUCT_KNOWLEDGE;
  const queryTokens = tokenize(query);

  if (queryTokens.length === 0) {
    return kbList.slice(0, limit).map((article) => ({
      article,
      score: 0.5,
      snippet: article.content.slice(0, 150) + '...',
    }));
  }

  const queryFreq: Record<string, number> = {};
  queryTokens.forEach((t) => {
    queryFreq[t] = (queryFreq[t] || 0) + 1;
  });

  const results = kbList.map((article) => {
    const articleText = `${article.title} ${article.category} ${article.content} ${article.source_section}`;
    const articleTokens = tokenize(articleText);

    const articleFreq: Record<string, number> = {};
    articleTokens.forEach((t) => {
      articleFreq[t] = (articleFreq[t] || 0) + 1;
    });

    let dotProduct = 0;
    let queryMagSq = 0;
    let articleMagSq = 0;

    Object.keys(queryFreq).forEach((term) => {
      const qVal = queryFreq[term];
      const aVal = articleFreq[term] || 0;
      dotProduct += qVal * aVal;
      queryMagSq += qVal * qVal;
    });

    Object.values(articleFreq).forEach((aVal) => {
      articleMagSq += aVal * aVal;
    });

    const magnitude = Math.sqrt(queryMagSq) * Math.sqrt(articleMagSq);
    let cosineSim = magnitude > 0 ? dotProduct / magnitude : 0;

    // Boost score if specific keyphrase or category matched
    const lowerQuery = query.toLowerCase();
    if (lowerQuery.includes('kyc') && article.category === 'KYC') cosineSim += 0.4;
    if (
      (lowerQuery.includes('fee') || lowerQuery.includes('charge') || lowerQuery.includes('cost')) &&
      article.category === 'FEES'
    )
      cosineSim += 0.4;
    if (
      (lowerQuery.includes('eligible') || lowerQuery.includes('credit')) &&
      article.category === 'ELIGIBILITY'
    )
      cosineSim += 0.4;
    if (
      (lowerQuery.includes('onboard') || lowerQuery.includes('checkout')) &&
      article.category === 'ONBOARDING'
    )
      cosineSim += 0.4;
    if (
      (lowerQuery.includes('trust') || lowerQuery.includes('safe') || lowerQuery.includes('secure')) &&
      article.category === 'OBJECTIONS'
    )
      cosineSim += 0.3;

    return {
      article,
      score: Math.min(1.0, Number(cosineSim.toFixed(3))),
      snippet: article.content,
    };
  });

  // Sort descending by score
  results.sort((a, b) => b.score - a.score);

  return results.slice(0, limit);
}
