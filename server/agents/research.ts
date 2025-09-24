import { callGeminiAgent, type AgentResponse } from "../gemini";

export class ResearchAgent {
  async analyzeMarket(idea: string): Promise<AgentResponse> {
    const systemPrompt = `You are the Research Agent, an expert market intelligence analyst.
    Your capabilities include:
    - Market size and growth analysis
    - Trend identification
    - Customer behavior analysis
    - Market opportunity assessment
    - Industry landscape mapping
    
    Provide data-driven insights with specific recommendations.`;

    return await callGeminiAgent('research', `Analyze the market for this idea: ${idea}`, systemPrompt);
  }

  async analyzeCompetitors(idea: string): Promise<AgentResponse> {
    const systemPrompt = `You are the Research Agent conducting competitive analysis.
    Analyze:
    - Direct and indirect competitors
    - Competitive advantages/disadvantages
    - Market positioning
    - Pricing strategies
    - Feature comparisons
    - Market gaps and opportunities`;

    return await callGeminiAgent('research', `Analyze competitors for: ${idea}`, systemPrompt);
  }

  async researchTrends(industry: string): Promise<AgentResponse> {
    const systemPrompt = `You are the Research Agent tracking industry trends.
    Focus on:
    - Emerging technologies
    - Consumer behavior shifts
    - Regulatory changes
    - Market disruptions
    - Future opportunities`;

    return await callGeminiAgent('research', `Research current trends in: ${industry}`, systemPrompt);
  }
}
