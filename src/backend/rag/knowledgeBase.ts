import { ProductKnowledge } from '../../types';

export const APPROVED_PRODUCT_KNOWLEDGE: ProductKnowledge[] = [
  {
    id: 'kb-101',
    title: 'Pay-in-3 Product Overview & Mechanics',
    category: 'OVERVIEW',
    content:
      'Pay-in-3 is a zero-cost EMI (Equated Monthly Installment) affordability solution allowing customers to split any checkout total into 3 equal monthly payments. Example: A $300 purchase is paid as $100 today at checkout, $100 in 30 days, and $100 in 60 days. There is zero interest (0% APR) and zero hidden fee when payments are completed on schedule.',
    source: 'Pay-in-3 Official Product Guide v2.4',
    source_section: 'Section 1.1: Core Product Architecture',
    version: 'v2.4',
    created_at: '2026-01-10T08:00:00Z',
    updated_at: '2026-01-10T08:00:00Z',
  },
  {
    id: 'kb-102',
    title: 'Eligibility Requirements & Credit Criteria',
    category: 'ELIGIBILITY',
    content:
      'To be eligible for Pay-in-3: Customer must be at least 21 years old, possess a valid government-issued photo ID (PAN / Aadhaar), hold an active bank account with a debit card or UPI mandate, and have a verifiable minimum monthly income of $1,000 (or local equivalent ₹25,000). Pre-approval checks are soft credit inquiries that do not impact credit score.',
    source: 'Pay-in-3 Official Product Guide v2.4',
    source_section: 'Section 2.3: Underwriting & Eligibility Criteria',
    version: 'v2.4',
    created_at: '2026-01-10T08:00:00Z',
    updated_at: '2026-01-10T08:00:00Z',
  },
  {
    id: 'kb-103',
    title: 'Complete Fee Schedule & Zero Hidden Charges Policy',
    category: 'FEES',
    content:
      'Pay-in-3 is 100% zero cost for the customer. Zero interest rate (0% APR), zero account setup fee, zero transaction fee, and zero annual subscription fee. If a payment installment is missed, a 5-day grace period is granted automatically. If unpaid after the 5-day grace period, a flat late fee of $5 (or 2% of installment amount, whichever is lower) applies. Sales agents are strictly prohibited from promising custom fee waivers.',
    source: 'Pay-in-3 Fee Transparency Policy 2026',
    source_section: 'Section 3.1: Transparent Pricing & Fee Schedule',
    version: 'v2.4',
    created_at: '2026-01-10T08:00:00Z',
    updated_at: '2026-01-10T08:00:00Z',
  },
  {
    id: 'kb-104',
    title: 'KYC Verification & Identity Security Process',
    category: 'KYC',
    content:
      'KYC (Know Your Customer) is a mandatory 2-minute digital verification required by central financial regulations. The customer completes KYC via Aadhaar OTP or secure document scan. No physical paperwork is required. Sensitive documents are encrypted with AES-256 and never shared with third parties. Completing KYC unlocks instant pre-approved credit lines up to $3,000.',
    source: 'Pay-in-3 Compliance & KYC Manual v1.8',
    source_section: 'Section 4.2: Digital KYC Protocols',
    version: 'v2.4',
    created_at: '2026-01-10T08:00:00Z',
    updated_at: '2026-01-10T08:00:00Z',
  },
  {
    id: 'kb-105',
    title: 'Step-by-Step Onboarding & Checkout Integration',
    category: 'ONBOARDING',
    content:
      'Onboarding Flow: 1. Select Pay-in-3 at merchant checkout. 2. Enter mobile number and verify via 6-digit OTP. 3. Complete 60-second digital KYC verification. 4. Set up auto-debit (UPI AutoPay / Debit Card e-NACH). 5. Pay 1st installment (33.3%). Order confirmed immediately. The remaining 2 installments auto-debit on day 30 and day 60.',
    source: 'Pay-in-3 Customer Onboarding Standard Operating Procedure',
    source_section: 'Section 5.0: Customer Journey Workflow',
    version: 'v2.4',
    created_at: '2026-01-10T08:00:00Z',
    updated_at: '2026-01-10T08:00:00Z',
  },
  {
    id: 'kb-106',
    title: 'Key Customer Benefits & Affordability Value Prop',
    category: 'BENEFITS',
    content:
      'Pay-in-3 enables higher purchasing power without straining monthly cash flow. Benefits: 0% Interest, zero credit card required, instant 60-second approval, auto-debit convenience, builds positive credit history upon timely repayments, and no collateral or long-term commitment.',
    source: 'Pay-in-3 Value Proposition Manual',
    source_section: 'Section 1.4: Consumer Value Pillars',
    version: 'v2.4',
    created_at: '2026-01-10T08:00:00Z',
    updated_at: '2026-01-10T08:00:00Z',
  },
  {
    id: 'kb-107',
    title: 'Handling Price & Hidden Charges Objections',
    category: 'OBJECTIONS',
    content:
      'Objection Response: "I understand your caution regarding hidden charges! Pay-in-3 is legally certified as a zero-cost EMI product. There are $0 setup fees, $0 interest, and $0 annual fees. You pay exact invoice total divided by 3. You will receive an itemized schedule in your app before signing auto-debit."',
    source: 'Pay-in-3 Sales Scripting & Objection Playbook',
    source_section: 'Playbook 2A: Price & Charge Objections',
    version: 'v2.4',
    created_at: '2026-01-10T08:00:00Z',
    updated_at: '2026-01-10T08:00:00Z',
  },
  {
    id: 'kb-108',
    title: 'Handling Trust & Security Objections',
    category: 'OBJECTIONS',
    content:
      'Objection Response: "We completely respect your concern for data security. Pay-in-3 is backed by top RBI/regulated banking partners and holds ISO-27001 & PCI-DSS certifications. Over 500,000 satisfied customers use Pay-in-3 monthly across leading e-commerce platforms."',
    source: 'Pay-in-3 Sales Scripting & Objection Playbook',
    source_section: 'Playbook 2B: Trust & Compliance Objections',
    version: 'v2.4',
    created_at: '2026-01-10T08:00:00Z',
    updated_at: '2026-01-10T08:00:00Z',
  },
  {
    id: 'kb-109',
    title: 'Frequently Asked Questions (FAQs)',
    category: 'FAQS',
    content:
      'Q: Can I pay off all 3 installments early? A: Yes, full early foreclosure is permitted at any time with $0 penalty. Q: What happens if my debit card expires? A: You can update payment methods anytime in the Pay-in-3 customer app. Q: Is credit score checked? A: A soft bureau check is performed that does not lower your credit score.',
    source: 'Pay-in-3 Official FAQs 2026',
    source_section: 'Section 6.1: Customer Self-Service FAQs',
    version: 'v2.4',
    created_at: '2026-01-10T08:00:00Z',
    updated_at: '2026-01-10T08:00:00Z',
  },
  {
    id: 'kb-110',
    title: 'Compliance Guardrails & Mandatory Disclosures',
    category: 'COMPLIANCE',
    content:
      'Sales agents must ALWAYS provide clear disclosure that Pay-in-3 is a credit facility requiring timely repayment. Agents must NEVER guarantee credit limits, alter fee terms, or advise customers to bypass mandatory KYC. Unapproved claims automatically trigger compliance review.',
    source: 'Pay-in-3 Regulatory Compliance Code of Conduct',
    source_section: 'Section 8.0: Agent Ethics & Disclosures',
    version: 'v2.4',
    created_at: '2026-01-10T08:00:00Z',
    updated_at: '2026-01-10T08:00:00Z',
  },
];
