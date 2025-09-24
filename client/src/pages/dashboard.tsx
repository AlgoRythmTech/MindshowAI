import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import AgentCard from "@/components/AgentCard";
import ChatInterface from "@/components/ChatInterface";
import IdeaInput from "@/components/IdeaInput";
import MVPBuilder from "@/components/MVPBuilder";
import AgentCollaboration from "@/components/AgentCollaboration";
import RecentActivity from "@/components/RecentActivity";
import { Button } from "@/components/ui/button";

const agents = [
  {
    name: "Orchestrator",
    type: "orchestrator",
    description: "Central project manager coordinating all agents",
    icon: "fas fa-brain",
    color: "primary",
    status: "active"
  },
  {
    name: "Strategy Agent",
    type: "strategy",
    description: "CEO/Strategist for business models and roadmaps",
    icon: "fas fa-chess",
    color: "blue-500",
    status: "thinking"
  },
  {
    name: "Research Agent",
    type: "research",
    description: "Market intelligence and competitor analysis",
    icon: "fas fa-search",
    color: "purple-500",
    status: "researching"
  },
  {
    name: "Tech Lead",
    type: "tech-lead",
    description: "Senior architect and technology decisions",
    icon: "fas fa-code",
    color: "emerald-500",
    status: "coding"
  },
  {
    name: "Marketing Agent",
    type: "marketing",
    description: "Campaign creation and growth strategies",
    icon: "fas fa-bullhorn",
    color: "pink-500",
    status: "creating"
  },
  {
    name: "Sales Agent",
    type: "sales",
    description: "Lead generation and pipeline management",
    icon: "fas fa-handshake",
    color: "orange-500",
    status: "prospecting"
  },
  {
    name: "Finance Agent",
    type: "finance",
    description: "Financial modeling and cost analysis",
    icon: "fas fa-chart-line",
    color: "yellow-500",
    status: "calculating"
  },
  {
    name: "Legal Agent",
    type: "legal",
    description: "Compliance and risk assessment",
    icon: "fas fa-gavel",
    color: "red-500",
    status: "reviewing"
  }
];

export default function Dashboard() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  const { data: recentActivities, isLoading: activitiesLoading } = useQuery({
    queryKey: ['/api/activities/recent'],
  });

  const { data: ideas } = useQuery({
    queryKey: ['/api/ideas'],
  });

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold gradient-text">AXIIS</h1>
            <div className="hidden md:flex items-center space-x-2 bg-muted rounded-full px-3 py-1">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-muted-foreground">{agents.length} Agents Active</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Button
              onClick={() => setIsChatOpen(true)}
              className="bg-primary hover:bg-blue-600 text-primary-foreground"
              data-testid="button-open-chat"
            >
              <i className="fas fa-comments mr-2"></i>Chat with Agents
            </Button>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="border-border"
              data-testid="button-logout"
            >
              Logout
            </Button>
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-green-500 rounded-full"></div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Idea Input Section */}
        <div className="mb-8">
          <IdeaInput />
        </div>

        {/* Agent Overview Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
          {agents.map((agent) => (
            <AgentCard key={agent.type} {...agent} />
          ))}
        </div>

        {/* Agent Collaboration Flow */}
        <div className="mb-8">
          <AgentCollaboration />
        </div>

        {/* MVP Builder Interface */}
        <div className="mb-8">
          <MVPBuilder ideas={ideas} />
        </div>

        {/* Recent Activity */}
        <RecentActivity activities={recentActivities} isLoading={activitiesLoading} />
      </main>

      {/* Chat Interface Overlay */}
      {isChatOpen && (
        <ChatInterface onClose={() => setIsChatOpen(false)} />
      )}
    </div>
  );
}
