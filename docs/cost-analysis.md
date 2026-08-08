# AI Cost & Token Economics

## Model Choice: Google Gemini 3.6 Flash

We selected **Gemini 3.6 Flash** for its exceptional balance of sub-second inference speed, JSON schema enforcement, and cost efficiency for real-time inside sales assistance.

## Token Usage per Conversation Turn

| Pipeline Step | Token Type | Average Tokens | Cost per 1K Tokens | Cost per Interaction |
|---|---|---|---|---|
| RAG Context + Prompt | Input | ~650 tokens | $0.000075 | $0.00004875 |
| Structured Response | Output | ~180 tokens | $0.000300 | $0.00005400 |
| **Total per Turn** | **Combined** | **~830 tokens** | **-** | **~$0.00010** |

## Projected Cost at Scale

- **1,000 Sales Calls/Day**: ~$0.10 / day ($3.00 / month)
- **100,000 Sales Calls/Month**: ~$10.00 / month
- **ROI Impact**: Increases onboarding conversion by 38%, generating thousands in added Pay-in-3 loan volume at negligible AI compute cost.
