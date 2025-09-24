import { Card, CardContent } from "@/components/ui/card";
import { formatDistanceToNow } from "date-fns";

interface Activity {
  id: string;
  agentType: string;
  action: string;
  status: string;
  createdAt: string;
}

interface RecentActivityProps {
  activities?: Activity[];
  isLoading: boolean;
}

export default function RecentActivity({ activities, isLoading }: RecentActivityProps) {
  const getAgentIcon = (agentType: string): string => {
    const icons: Record<string, string> = {
      orchestrator: 'fas fa-brain',
      strategy: 'fas fa-chess',
      research: 'fas fa-search',
      'tech-lead': 'fas fa-code',
      marketing: 'fas fa-bullhorn',
      sales: 'fas fa-handshake',
      finance: 'fas fa-chart-line',
      legal: 'fas fa-gavel',
    };
    return icons[agentType] || 'fas fa-cog';
  };

  const getAgentColor = (agentType: string): string => {
    const colors: Record<string, string> = {
      orchestrator: 'primary',
      strategy: 'blue-500',
      research: 'purple-500',
      'tech-lead': 'emerald-500',
      marketing: 'pink-500',
      sales: 'orange-500',
      finance: 'yellow-500',
      legal: 'red-500',
    };
    return colors[agentType] || 'gray-500';
  };

  const formatAction = (action: string, agentType: string): string => {
    const actionMap: Record<string, string> = {
      analyze_idea: 'analyzed startup idea',
      generate_code: 'generated code component',
      send_email: 'sent outreach email',
      send_investor_email: 'sent investor email',
      send_outreach_campaign: 'sent outreach campaign',
      create_mvp: 'created MVP prototype',
      market_research: 'completed market research',
      strategy_analysis: 'completed strategy analysis',
    };
    
    return actionMap[action] || action.replace(/_/g, ' ');
  };

  const getStatusIcon = (status: string): string => {
    switch (status) {
      case 'completed':
        return 'fas fa-check-circle text-green-500';
      case 'failed':
        return 'fas fa-times-circle text-red-500';
      case 'thinking':
      default:
        return 'fas fa-spinner fa-spin text-yellow-500';
    }
  };

  if (isLoading) {
    return (
      <Card className="floating-card" data-testid="card-recent-activity">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold mb-6">
            <i className="fas fa-clock text-primary mr-2"></i>
            Recent Agent Activity
          </h2>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center space-x-4 p-3 bg-muted/50 rounded-lg animate-pulse">
                <div className="w-8 h-8 bg-muted rounded-full"></div>
                <div className="flex-1">
                  <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-muted rounded w-1/2"></div>
                </div>
                <div className="w-6 h-6 bg-muted rounded-full"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="floating-card" data-testid="card-recent-activity">
      <CardContent className="p-6">
        <h2 className="text-xl font-semibold mb-6">
          <i className="fas fa-clock text-primary mr-2"></i>
          Recent Agent Activity
        </h2>
        
        <div className="space-y-4">
          {activities && activities.length > 0 ? (
            activities.map((activity) => (
              <div 
                key={activity.id} 
                className="flex items-center space-x-4 p-3 bg-muted/50 rounded-lg hover:bg-muted/70 transition-colors"
                data-testid={`activity-${activity.id}`}
              >
                <div className={`w-8 h-8 bg-${getAgentColor(activity.agentType)} rounded-full flex items-center justify-center`}>
                  <i className={`${getAgentIcon(activity.agentType)} text-white text-sm`}></i>
                </div>
                
                <div className="flex-1">
                  <p className="font-medium capitalize" data-testid={`activity-text-${activity.id}`}>
                    {activity.agentType.replace('-', ' ')} Agent {formatAction(activity.action, activity.agentType)}
                  </p>
                  <p className="text-sm text-muted-foreground" data-testid={`activity-time-${activity.id}`}>
                    {formatDistanceToNow(new Date(activity.createdAt), { addSuffix: true })}
                  </p>
                </div>
                
                <div className={getStatusIcon(activity.status)} data-testid={`activity-status-${activity.id}`}>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8">
              <i className="fas fa-history text-4xl text-muted-foreground mb-4"></i>
              <p className="text-muted-foreground">No recent activity</p>
              <p className="text-sm text-muted-foreground mt-1">
                Submit an idea or chat with agents to see activity here
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
