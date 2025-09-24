import { Card, CardContent } from "@/components/ui/card";

export default function AgentCollaboration() {
  const collaborationSteps = [
    { agent: "User Input", icon: "fas fa-user", color: "primary", description: "Submit idea" },
    { agent: "Orchestrator", icon: "fas fa-brain", color: "green-500", description: "Analyze & delegate" },
    { agent: "Research", icon: "fas fa-search", color: "purple-500", description: "Market analysis" },
    { agent: "Strategy", icon: "fas fa-chess", color: "blue-500", description: "Business plan" },
    { agent: "Development", icon: "fas fa-code", color: "emerald-500", description: "Build MVP" },
    { agent: "Marketing", icon: "fas fa-bullhorn", color: "pink-500", description: "Go-to-market" },
    { agent: "Sales", icon: "fas fa-handshake", color: "orange-500", description: "Customer acquisition" },
  ];

  return (
    <Card className="floating-card" data-testid="card-agent-collaboration">
      <CardContent className="p-6">
        <h2 className="text-xl font-semibold mb-6">
          <i className="fas fa-sitemap text-primary mr-2"></i>
          Agent Collaboration Flow
        </h2>
        
        <div className="relative">
          {/* Desktop Flow */}
          <div className="hidden md:flex flex-wrap justify-center items-center gap-4">
            {collaborationSteps.map((step, index) => (
              <div key={step.agent} className="flex items-center">
                <div className={`flex items-center space-x-2 bg-${step.color}/20 border border-${step.color}/30 rounded-lg px-4 py-3 transition-all hover:scale-105`} data-testid={`step-${step.agent.toLowerCase().replace(' ', '-')}`}>
                  <i className={`${step.icon} text-${step.color}`}></i>
                  <div>
                    <div className="text-sm font-medium">{step.agent}</div>
                    <div className="text-xs text-muted-foreground">{step.description}</div>
                  </div>
                </div>
                {index < collaborationSteps.length - 1 && (
                  <div className="mx-2 text-muted-foreground">
                    <i className="fas fa-arrow-right"></i>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Flow */}
          <div className="md:hidden space-y-3">
            {collaborationSteps.map((step, index) => (
              <div key={step.agent} className="space-y-2">
                <div className={`flex items-center space-x-3 bg-${step.color}/20 border border-${step.color}/30 rounded-lg p-3`}>
                  <i className={`${step.icon} text-${step.color} text-lg`}></i>
                  <div>
                    <div className="font-medium">{step.agent}</div>
                    <div className="text-sm text-muted-foreground">{step.description}</div>
                  </div>
                </div>
                {index < collaborationSteps.length - 1 && (
                  <div className="flex justify-center">
                    <i className="fas fa-arrow-down text-muted-foreground"></i>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Real-time Status */}
        <div className="mt-6 p-4 bg-muted/50 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <i className="fas fa-pulse text-green-500"></i>
            <span className="font-medium text-sm">Real-time Collaboration Status</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>3 agents actively working</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              <span>2 tasks in pipeline</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
              <span>1 analysis complete</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
