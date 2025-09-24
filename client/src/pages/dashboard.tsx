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
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950/50 to-slate-950 relative">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-1000" />
      </div>
      
      {/* Header */}
      <header className="relative z-50 border-b border-slate-800 bg-slate-900/80 backdrop-blur-xl sticky top-0">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <i className="fas fa-brain text-white text-lg"></i>
                </div>
                <div>
                  <h1 className="text-2xl font-black bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                    Diffuer A.I.R
                  </h1>
                  <div className="text-xs text-slate-400 font-light tracking-widest">REALITY INTERFACE</div>
                </div>
              </div>
              <div className="hidden lg:flex items-center space-x-4 bg-slate-800/50 rounded-2xl px-4 py-2 border border-slate-700">
                <div className="flex -space-x-1">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className={`w-3 h-3 rounded-full animate-pulse ${
                      i === 0 ? 'bg-green-400' : i === 1 ? 'bg-blue-400' : 'bg-purple-400'
                    }`} style={{ animationDelay: `${i * 200}ms` }} />
                  ))}
                </div>
                <span className="text-sm text-slate-300 font-medium">{agents.length} Agents Online</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button
                onClick={() => setIsChatOpen(true)}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transform hover:scale-105 transition-all duration-300"
                data-testid="button-open-chat"
              >
                <i className="fas fa-brain mr-2"></i>Neural Link
              </Button>
              <Button
                onClick={handleLogout}
                variant="outline"
                className="border-slate-700 bg-slate-800/50 hover:bg-slate-700 text-slate-300 px-4 py-3 rounded-xl"
                data-testid="button-logout"
              >
                <i className="fas fa-power-off mr-2"></i>Exit
              </Button>
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl border-2 border-slate-700"></div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12">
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
          <MVPBuilder ideas={ideas as Array<{ id: string; title: string; description: string }> | undefined} />
        </div>

        {/* Recent Activity */}
        <RecentActivity activities={recentActivities as any[]} isLoading={activitiesLoading} />
      </main>

      {/* Chat Interface Overlay */}
      {isChatOpen && (
        <ChatInterface onClose={() => setIsChatOpen(false)} />
      )}
    </div>
  );
}
