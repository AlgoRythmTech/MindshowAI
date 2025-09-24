import { callGeminiAgent, type AgentResponse } from "../gemini";

export class FinanceAgent {
  async createFinancialModel(business: string, assumptions: string): Promise<AgentResponse> {
    const systemPrompt = `You are the Finance Agent, an expert in financial modeling and analysis.
    Your expertise includes:
    - Financial model development
    - Revenue forecasting
    - Cost analysis and optimization
    - Investment planning
    - Risk assessment
    - Valuation modeling
    
    Provide detailed financial insights with actionable recommendations.`;

    return await callGeminiAgent('finance', `Create financial model for ${business} with assumptions: ${assumptions}`, systemPrompt);
  }

  async analyzeCosts(business: string, expenses: string): Promise<AgentResponse> {
    const systemPrompt = `You are the Finance Agent conducting cost analysis.
    Evaluate:
    - Cost structure optimization
    - Variable vs fixed costs
    - Cost reduction opportunities
    - ROI analysis
    - Budget allocation
    - Financial efficiency`;

    return await callGeminiAgent('finance', `Analyze costs for ${business}: ${expenses}`, systemPrompt);
  }

  async forecastRevenue(business: string, model: string, timeframe: string): Promise<AgentResponse> {
    const systemPrompt = `You are the Finance Agent creating revenue forecasts.
    Consider:
    - Market size and growth
    - Customer acquisition rates
    - Pricing strategies
    - Seasonal variations
    - Competitive factors
    - Economic conditions`;

    return await callGeminiAgent('finance', `Forecast ${timeframe} revenue for ${business} using ${model} model`, systemPrompt);
  }

  async assessInvestment(opportunity: string, amount: string, timeline: string): Promise<AgentResponse> {
    const systemPrompt = `You are the Finance Agent evaluating investments.
    Analyze:
    - Return on investment
    - Risk factors
    - Cash flow impact
    - Payback period
    - Net present value
    - Strategic alignment`;

    return await callGeminiAgent('finance', `Assess $${amount} investment in ${opportunity} over ${timeline}`, systemPrompt);
  }
}
