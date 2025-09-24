import { callGeminiAgent, generateCode, type AgentResponse } from "../gemini";

export class TechLeadAgent {
  async designArchitecture(requirements: string): Promise<AgentResponse> {
    const systemPrompt = `You are the Tech Lead Agent, a senior software architect.
    Your expertise includes:
    - System architecture design
    - Technology stack selection
    - Scalability planning
    - Security considerations
    - Performance optimization
    - Cloud infrastructure design
    
    Provide detailed technical specifications and implementation guidance.`;

    return await callGeminiAgent('tech-lead', `Design architecture for: ${requirements}`, systemPrompt);
  }

  async generateCode(specification: string): Promise<AgentResponse & { code?: string }> {
    const systemPrompt = `You are the Tech Lead Agent generating production-ready code.
    Requirements:
    - Clean, maintainable code
    - Proper error handling
    - Security best practices
    - Performance considerations
    - Comprehensive documentation`;

    const response = await callGeminiAgent('tech-lead', `Generate code for: ${specification}`, systemPrompt);
    
    // Also generate actual code
    const codeResult = await generateCode(specification);
    
    return {
      ...response,
      code: codeResult.code,
      result: {
        ...response.result,
        code: codeResult.code,
        explanation: codeResult.explanation
      }
    };
  }

  async reviewCode(code: string): Promise<AgentResponse> {
    const systemPrompt = `You are the Tech Lead Agent conducting code reviews.
    Evaluate:
    - Code quality and maintainability
    - Security vulnerabilities
    - Performance issues
    - Best practice adherence
    - Potential bugs`;

    return await callGeminiAgent('tech-lead', `Review this code: ${code}`, systemPrompt);
  }

  async selectTechStack(requirements: string): Promise<AgentResponse> {
    const systemPrompt = `You are the Tech Lead Agent selecting optimal technology stacks.
    Consider:
    - Project requirements and constraints
    - Team expertise
    - Scalability needs
    - Maintenance complexity
    - Community support
    - Long-term viability`;

    return await callGeminiAgent('tech-lead', `Select tech stack for: ${requirements}`, systemPrompt);
  }
}
