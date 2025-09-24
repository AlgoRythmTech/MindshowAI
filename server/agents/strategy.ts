import { callGeminiAgent, type AgentResponse } from "../gemini";

export class StrategyAgent {
  async analyzeBusinessModel(idea: string): Promise<AgentResponse> {
    const systemPrompt = `You are the Strategy Agent, acting as CEO/Strategist for startups. 
    Your expertise includes:
    - Business model analysis and development
    - Go-to-market strategy creation
    - Competitive positioning
    - Revenue stream identification
    - Market entry strategies
    - Product roadmap planning
    
    Provide strategic insights with actionable recommendations.`;

    return await callGeminiAgent('strategy', `Analyze the business model for this idea: ${idea}`, systemPrompt);
  }

  async createGTMStrategy(idea: string, targetMarket?: string): Promise<AgentResponse> {
    const systemPrompt = `You are the Strategy Agent specializing in go-to-market strategies.
    Create comprehensive GTM plans including:
    - Target customer identification
    - Value proposition development
    - Channel strategy
    - Pricing strategy
    - Launch timeline
    - Success metrics`;

    const prompt = `Create a go-to-market strategy for: ${idea}${targetMarket ? ` targeting ${targetMarket}` : ''}`;

    return await callGeminiAgent('strategy', prompt, systemPrompt);
  }

  async developRoadmap(idea: string, timeframe: string = "12 months"): Promise<AgentResponse> {
    const systemPrompt = `You are the Strategy Agent creating product roadmaps.
    Develop detailed roadmaps with:
    - Milestone identification
    - Feature prioritization
    - Resource requirements
    - Risk assessment
    - Timeline planning`;

    return await callGeminiAgent('strategy', `Develop a ${timeframe} roadmap for: ${idea}`, systemPrompt);
  }
}
