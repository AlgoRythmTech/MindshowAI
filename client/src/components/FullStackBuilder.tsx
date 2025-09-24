
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function FullStackBuilder() {
  const [appName, setAppName] = useState("");
  const [appDescription, setAppDescription] = useState("");
  const [features, setFeatures] = useState("");
  const [techStack, setTechStack] = useState("react");
  const [generatedFiles, setGeneratedFiles] = useState<Record<string, string>>({});
  const [buildPlan, setBuildPlan] = useState("");
  const [isBuilding, setIsBuilding] = useState(false);
  const { toast } = useToast();

  const buildAppMutation = useMutation({
    mutationFn: async (appSpec: any) => {
      setIsBuilding(true);
      const response = await apiRequest('POST', '/api/app/build', appSpec);
      return response.json();
    },
    onSuccess: (data) => {
      console.log("App build response:", data);
      setGeneratedFiles(data.files || {});
      setBuildPlan(data.plan || "App build completed!");
      setIsBuilding(false);
      toast({
        title: "App Built Successfully!",
        description: "Your full-stack application has been generated.",
      });
    },
    onError: (error) => {
      console.error("App build error:", error);
      setIsBuilding(false);
      toast({
        title: "Build Failed",
        description: "Failed to build the app. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleBuildApp = () => {
    if (!appName.trim() || !appDescription.trim()) {
      toast({
        title: "Missing Information",
        description: "Please provide app name and description.",
        variant: "destructive",
      });
      return;
    }

    buildAppMutation.mutate({
      name: appName,
      description: appDescription,
      features: features.split('\n').filter(f => f.trim()),
      techStack,
    });
  };

  const presetApps = [
    {
      name: "E-commerce Store",
      description: "Full-featured online store with product catalog, cart, and payments",
      features: "Product listings\nShopping cart\nUser authentication\nPayment integration\nOrder management",
      techStack: "react"
    },
    {
      name: "Task Management App",
      description: "Collaborative task management with teams and projects",
      features: "Create tasks\nAssign to team members\nProject organization\nDeadline tracking\nProgress visualization",
      techStack: "react"
    },
    {
      name: "Social Media Dashboard",
      description: "Social media management with analytics and scheduling",
      features: "Post scheduling\nAnalytics dashboard\nMultiple platform support\nContent calendar\nTeam collaboration",
      techStack: "react"
    }
  ];

  const loadPreset = (preset: any) => {
    setAppName(preset.name);
    setAppDescription(preset.description);
    setFeatures(preset.features);
    setTechStack(preset.techStack);
  };

  return (
    <Card className="floating-card" data-testid="card-fullstack-builder">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            <i className="fas fa-rocket mr-2"></i>
            Full-Stack App Builder
          </h2>
          <div className="flex items-center space-x-2">
            {isBuilding && (
              <>
                <i className="fas fa-cogs fa-spin text-blue-500"></i>
                <span className="text-xs text-blue-500">Building your app...</span>
              </>
            )}
          </div>
        </div>

        <Tabs defaultValue="configure" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="configure">Configure</TabsTrigger>
            <TabsTrigger value="presets">Presets</TabsTrigger>
            <TabsTrigger value="files">Generated Files</TabsTrigger>
            <TabsTrigger value="plan">Build Plan</TabsTrigger>
          </TabsList>

          <TabsContent value="configure" className="space-y-6 mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">App Name</label>
                <Input
                  placeholder="My Awesome App"
                  value={appName}
                  onChange={(e) => setAppName(e.target.value)}
                  className="bg-muted border-border"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Tech Stack</label>
                <select
                  value={techStack}
                  onChange={(e) => setTechStack(e.target.value)}
                  className="w-full p-2 bg-muted border border-border rounded-md"
                >
                  <option value="react">React + Node.js</option>
                  <option value="nextjs">Next.js</option>
                  <option value="vue">Vue.js + Express</option>
                  <option value="svelte">SvelteKit</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">App Description</label>
              <Textarea
                placeholder="Describe what your app does, who it's for, and its main purpose..."
                value={appDescription}
                onChange={(e) => setAppDescription(e.target.value)}
                rows={3}
                className="bg-muted border-border"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Features (one per line)</label>
              <Textarea
                placeholder="User authentication&#10;Product catalog&#10;Shopping cart&#10;Payment processing&#10;Admin dashboard"
                value={features}
                onChange={(e) => setFeatures(e.target.value)}
                rows={6}
                className="bg-muted border-border"
              />
            </div>

            <Button
              onClick={handleBuildApp}
              disabled={!appName.trim() || !appDescription.trim() || isBuilding}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white py-3"
            >
              {isBuilding ? (
                <>
                  <i className="fas fa-spinner fa-spin mr-2"></i>
                  Building Full-Stack App...
                </>
              ) : (
                <>
                  <i className="fas fa-magic mr-2"></i>
                  Build Complete App
                </>
              )}
            </Button>
          </TabsContent>

          <TabsContent value="presets" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {presetApps.map((preset, index) => (
                <Card key={index} className="bg-muted/50 border-border hover:border-primary transition-colors cursor-pointer" onClick={() => loadPreset(preset)}>
                  <CardContent className="p-4">
                    <h3 className="font-semibold mb-2">{preset.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{preset.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">{preset.techStack}</span>
                      <Button size="sm" variant="ghost">
                        <i className="fas fa-download text-xs"></i>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="files" className="mt-6">
            <div className="space-y-4">
              {Object.keys(generatedFiles).length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <i className="fas fa-folder-open text-4xl mb-4"></i>
                  <p>No files generated yet. Build an app to see the generated code files.</p>
                </div>
              ) : (
                Object.entries(generatedFiles).map(([filename, content]) => (
                  <Card key={filename} className="bg-muted/50">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-medium text-primary">{filename}</h4>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => navigator.clipboard.writeText(content)}
                        >
                          <i className="fas fa-copy"></i>
                        </Button>
                      </div>
                      <pre className="bg-slate-900 text-slate-200 p-3 rounded text-xs overflow-x-auto max-h-48">
                        <code>{content}</code>
                      </pre>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="plan" className="mt-6">
            <Card className="bg-muted/50">
              <CardContent className="p-6">
                {buildPlan ? (
                  <div className="prose prose-sm max-w-none">
                    <pre className="whitespace-pre-wrap text-sm">{buildPlan}</pre>
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <i className="fas fa-clipboard-list text-4xl mb-4"></i>
                    <p>Build plan will appear here after you generate an app.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
