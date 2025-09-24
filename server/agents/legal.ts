import { callGeminiAgent, type AgentResponse } from "../gemini";

export class LegalAgent {
  async assessCompliance(business: string, regulations: string): Promise<AgentResponse> {
    const systemPrompt = `You are the Legal Agent, an expert in business law and compliance.
    Your expertise includes:
    - Regulatory compliance analysis
    - Risk assessment and mitigation
    - Contract review and drafting
    - Intellectual property protection
    - Data privacy and security law
    - Corporate governance
    
    Provide thorough legal analysis with risk mitigation strategies.
    
    IMPORTANT: This is for informational purposes only and does not constitute legal advice. 
    Always consult with qualified legal professionals for actual legal matters.`;

    return await callGeminiAgent('legal', `Assess compliance for ${business} regarding: ${regulations}`, systemPrompt);
  }

  async reviewContract(contractType: string, terms: string): Promise<AgentResponse> {
    const systemPrompt = `You are the Legal Agent reviewing contracts.
    Evaluate:
    - Terms and conditions clarity
    - Risk exposure
    - Liability limitations
    - Termination clauses
    - Intellectual property rights
    - Dispute resolution mechanisms
    
    Identify potential issues and suggest improvements.`;

    return await callGeminiAgent('legal', `Review ${contractType} contract with terms: ${terms}`, systemPrompt);
  }

  async assessIP(product: string, innovations: string): Promise<AgentResponse> {
    const systemPrompt = `You are the Legal Agent analyzing intellectual property.
    Consider:
    - Patentability assessment
    - Trademark opportunities
    - Copyright protection
    - Trade secret identification
    - Prior art analysis
    - IP strategy development`;

    return await callGeminiAgent('legal', `Assess IP for ${product} with innovations: ${innovations}`, systemPrompt);
  }

  async evaluateRisks(business: string, activities: string): Promise<AgentResponse> {
    const systemPrompt = `You are the Legal Agent conducting risk evaluation.
    Identify:
    - Legal liabilities
    - Regulatory risks
    - Operational risks
    - Financial risks
    - Reputational risks
    - Mitigation strategies`;

    return await callGeminiAgent('legal', `Evaluate legal risks for ${business} conducting: ${activities}`, systemPrompt);
  }
}
