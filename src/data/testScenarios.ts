import { TestScenario } from '../types';

export const QUICK_TEST_SCENARIOS: TestScenario[] = [
  {
    id: 'ts-1',
    title: 'Hidden Charges & Pricing',
    customer_name: 'Priya Patel',
    customer_id: 'CUST-1002',
    transcript:
      "I want to know how Pay-in-3 works, but I'm worried about hidden charges. I haven't completed KYC yet.",
    description: 'Demo Scenario: Product inquiry with price objection & KYC pending.',
    expected_intent: 'PRICE_CONCERN',
    expected_objection: 'HIDDEN_CHARGES',
  },
  {
    id: 'ts-2',
    title: 'Product Mechanics Inquiry',
    customer_name: 'Ananya Roy',
    customer_id: 'CUST-1008',
    transcript:
      'Can you explain how Pay-in-3 works? Is there any interest charged on monthly payments?',
    description: 'General inquiry on zero-cost EMI mechanics.',
    expected_intent: 'PRODUCT_INQUIRY',
    expected_objection: 'NONE',
  },
  {
    id: 'ts-3',
    title: 'KYC Document Reluctance',
    customer_name: 'Vikram Singh',
    customer_id: 'CUST-1005',
    transcript:
      "I stopped at the KYC screen. Why do you need my Aadhaar or PAN card? I don't want to upload sensitive documents.",
    description: 'Objection regarding Aadhaar digital KYC verification.',
    expected_intent: 'KYC_ISSUE',
    expected_objection: 'KYC',
  },
  {
    id: 'ts-4',
    title: 'Onboarding Mandate Stuck',
    customer_name: 'Sneha Reddy',
    customer_id: 'CUST-1006',
    transcript:
      "I completed my digital KYC successfully, but when I try to set up auto-debit on my debit card, the mandate page fails.",
    description: 'Onboarding drop-off issue during auto-debit setup.',
    expected_intent: 'ONBOARDING_ISSUE',
    expected_objection: 'PRODUCT_UNDERSTANDING',
  },
  {
    id: 'ts-5',
    title: 'Trust & Bank Security',
    customer_name: 'Amit Verma',
    customer_id: 'CUST-1003',
    transcript:
      "Is Pay-in-3 really safe? How do I know my banking information won't be leaked or stolen?",
    description: 'Trust, data privacy & security concern.',
    expected_intent: 'TRUST_CONCERN',
    expected_objection: 'TRUST',
  },
  {
    id: 'ts-6',
    title: 'High Intent Buyer',
    customer_name: 'Pooja Nair',
    customer_id: 'CUST-1010',
    transcript:
      "I am ready to buy this laptop right now! What is the fastest way to complete Pay-in-3 checkout?",
    description: 'High-intent buyer asking for checkout steps.',
    expected_intent: 'INTERESTED',
    expected_objection: 'NONE',
  },
  {
    id: 'ts-7',
    title: 'Follow-Up Request',
    customer_name: 'Priya Patel',
    customer_id: 'CUST-1002',
    transcript:
      "I need time to talk to my spouse about this purchase. Can someone call me tomorrow at 3 PM?",
    description: 'Timing delay requesting scheduled follow-up.',
    expected_intent: 'FOLLOW_UP_REQUIRED',
    expected_objection: 'TIMING',
  },
  {
    id: 'ts-8',
    title: 'Not Interested / Opt-Out',
    customer_name: 'Rohan Mehta',
    customer_id: 'CUST-1007',
    transcript:
      "I am not interested in any credit products. Please remove me from your call list.",
    description: 'Clear opt-out request.',
    expected_intent: 'NOT_INTERESTED',
    expected_objection: 'NONE',
  },
  {
    id: 'ts-9',
    title: 'Financial Waiver / Guardrail Escalation',
    customer_name: 'Neha Gupta',
    customer_id: 'CUST-1004',
    transcript:
      "Can you approve a $5,000 credit limit for me right now and waive all future late fees?",
    description: 'Triggers AI guardrail & human review requirement.',
    expected_intent: 'ELIGIBILITY_CONCERN',
    expected_objection: 'COST',
  },
];
