import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Zap, 
  Copy, 
  Check, 
  RefreshCw, 
  Send, 
  LogOut, 
  BarChart3, 
  History,
  Key,
  Cpu,
  Loader2,
  Terminal,
  FileText,
  Code,
  BookOpen,
  Mail,
  Bug,
  GraduationCap,
  Sparkles,
  Settings,
  ExternalLink
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/contexts/AuthContext';
import { getModels, sendChatRequest, getUsage, promptTemplates } from '@/lib/api';
import type { AIModel, UsageResponse } from '@/types';
import { toast } from 'sonner';

// Navigation Component
function DashboardNavbar({ onLogout }: { onLogout: () => void }) {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">AI Router</span>
          </div>
          
          <div className="flex items-center gap-4">
            <Badge variant="secondary" className="hidden sm:flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              {user?.plan || 'free'} plan
            </Badge>
            <span className="text-sm text-muted-foreground hidden sm:block">{user?.email}</span>
            <Button variant="ghost" size="sm" onClick={onLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}

// API Key Section
function ApiKeySection({ apiKey, onRegenerate }: { apiKey: string; onRegenerate: () => void }) {
  const [copied, setCopied] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(apiKey);
    setCopied(true);
    toast.success('API key copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRegenerate = async () => {
    setIsRegenerating(true);
    try {
      await onRegenerate();
      toast.success('API key regenerated successfully');
    } catch (error) {
      toast.error('Failed to regenerate API key');
    } finally {
      setIsRegenerating(false);
    }
  };

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <Key className="w-5 h-5 text-primary" />
          Your API Key
        </CardTitle>
        <CardDescription>
          Use this key to authenticate your API requests
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Input
              value={apiKey}
              readOnly
              type="password"
              className="bg-secondary border-border text-white font-mono text-sm pr-10"
            />
            <button
              onClick={copyToClipboard}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-white transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={handleRegenerate}
            disabled={isRegenerating}
            className="border-border hover:bg-secondary"
          >
            {isRegenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          Keep this key secure. Never share it or commit it to version control.
        </p>
      </CardContent>
    </Card>
  );
}

// Playground Section
function PlaygroundSection({ apiKey }: { apiKey: string }) {
  const [models, setModels] = useState<AIModel[]>([]);
  const [selectedModel, setSelectedModel] = useState('gpt-4');
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [usage, setUsage] = useState<{ tokens: number; latency: number } | null>(null);

  useEffect(() => {
    loadModels();
  }, []);

  const loadModels = async () => {
    try {
      const data = await getModels();
      setModels(data);
    } catch (error) {
      toast.error('Failed to load models');
    }
  };

  const handleSubmit = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a prompt');
      return;
    }

    setIsLoading(true);
    setResponse('');
    setUsage(null);

    try {
      const result = await sendChatRequest({
        model: selectedModel,
        prompt: prompt.trim()
      }, apiKey);

      setResponse(result.data.response);
      setUsage({
        tokens: result.data.usage.total_tokens,
        latency: result.data.latency_ms
      });
      toast.success('Response received');
    } catch (error: any) {
      toast.error(error.message || 'Failed to get response');
    } finally {
      setIsLoading(false);
    }
  };

  const applyTemplate = (templateId: string) => {
    const template = promptTemplates.find(t => t.id === templateId);
    if (template) {
      setPrompt(template.prompt);
      toast.info(`Applied template: ${template.name}`);
    }
  };

  const getIcon = (iconName: string) => {
    const icons: Record<string, React.ReactNode> = {
      FileText: <FileText className="w-4 h-4" />,
      Code: <Code className="w-4 h-4" />,
      BookOpen: <BookOpen className="w-4 h-4" />,
      Mail: <Mail className="w-4 h-4" />,
      Bug: <Bug className="w-4 h-4" />,
      GraduationCap: <GraduationCap className="w-4 h-4" />
    };
    return icons[iconName] || <Sparkles className="w-4 h-4" />;
  };

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <Terminal className="w-5 h-5 text-primary" />
          API Playground
        </CardTitle>
        <CardDescription>
          Test AI models directly in your browser
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Model Selector */}
        <div className="space-y-2">
          <Label className="text-white">Model</Label>
          <Select value={selectedModel} onValueChange={setSelectedModel}>
            <SelectTrigger className="bg-secondary border-border text-white">
              <SelectValue placeholder="Select a model" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              {models.map((model) => (
                <SelectItem key={model.id} value={model.id} className="text-white">
                  {model.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Prompt Templates */}
        <div className="space-y-2">
          <Label className="text-white">Quick Templates</Label>
          <div className="flex flex-wrap gap-2">
            {promptTemplates.map((template) => (
              <button
                key={template.id}
                onClick={() => applyTemplate(template.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-full bg-secondary hover:bg-secondary/80 text-muted-foreground hover:text-white transition-colors"
              >
                {getIcon(template.icon)}
                {template.name}
              </button>
            ))}
          </div>
        </div>

        {/* Prompt Input */}
        <div className="space-y-2">
          <Label className="text-white">Prompt</Label>
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter your prompt here..."
            className="bg-secondary border-border text-white placeholder:text-muted-foreground min-h-[120px] resize-none"
          />
        </div>

        {/* Submit Button */}
        <Button 
          onClick={handleSubmit}
          disabled={isLoading || !prompt.trim()}
          className="w-full bg-primary hover:bg-primary/90"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Send className="w-4 h-4 mr-2" />
              Send Request
            </>
          )}
        </Button>

        {/* Response */}
        {response && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-white">Response</Label>
              {usage && (
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{usage.tokens} tokens</span>
                  <span>{usage.latency}ms</span>
                </div>
              )}
            </div>
            <div className="p-4 rounded-lg bg-secondary border border-border">
              <pre className="text-sm text-white whitespace-pre-wrap font-sans">
                {response}
              </pre>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Usage Stats Section
function UsageStatsSection({ usageData }: { usageData: UsageResponse['data'] | null }) {
  if (!usageData) {
    return (
      <Card className="bg-card border-border">
        <CardContent className="p-8 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </CardContent>
      </Card>
    );
  }

  const { summary, modelUsage, recentLogs } = usageData;

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-white">{summary.totalRequests.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground">Total Requests</div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-white">{summary.totalTokens.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground">Total Tokens</div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-white">{summary.avgLatency}ms</div>
            <div className="text-xs text-muted-foreground">Avg Latency</div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-white">{summary.modelsUsed}</div>
            <div className="text-xs text-muted-foreground">Models Used</div>
          </CardContent>
        </Card>
      </div>

      {/* Daily Usage */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-primary" />
            Daily Usage
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Today's Requests</span>
              <span className="text-white font-medium">
                {summary.dailyRequests} / {summary.dailyLimit}
              </span>
            </div>
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary rounded-full transition-all"
                style={{ width: `${Math.min((summary.dailyRequests / summary.dailyLimit) * 100, 100)}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              {summary.dailyLimit - summary.dailyRequests} requests remaining today
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Model Usage */}
      {modelUsage.length > 0 && (
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <Cpu className="w-5 h-5 text-primary" />
              Model Usage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {modelUsage.map((model) => (
                <div key={model.model} className="flex items-center justify-between">
                  <span className="text-sm text-white">{model.model}</span>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>{model.requests} requests</span>
                    <span>{model.tokens.toLocaleString()} tokens</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recent Logs */}
      {recentLogs.length > 0 && (
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <History className="w-5 h-5 text-primary" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentLogs.slice(0, 10).map((log) => (
                <div key={log.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <div className="flex items-center gap-3">
                    <Badge 
                      variant={log.status === 'success' ? 'default' : 'destructive'}
                      className="text-xs"
                    >
                      {log.status}
                    </Badge>
                    <span className="text-sm text-white">{log.model}</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>{log.tokens.totalTokens} tokens</span>
                    <span>{log.latency}ms</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

// Main Dashboard Page
export default function DashboardPage() {
  const navigate = useNavigate();
  const { user, logout, regenerateApiKey } = useAuth();
  const [usageData, setUsageData] = useState<UsageResponse['data'] | null>(null);

  useEffect(() => {
    loadUsageData();
  }, []);

  const loadUsageData = async () => {
    try {
      const data = await getUsage(30);
      setUsageData(data.data);
    } catch (error) {
      toast.error('Failed to load usage data');
    }
  };

  const handleLogout = () => {
    logout();
    toast.info('Logged out successfully');
    navigate('/');
  };

  const handleRegenerateApiKey = async () => {
    const newKey = await regenerateApiKey();
    if (newKey) {
      // Refresh usage data to get updated info
      loadUsageData();
    }
    return newKey;
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardNavbar onLogout={handleLogout} />
      
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Welcome */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">
              Welcome back, {user?.name?.split(' ')[0]}
            </h1>
            <p className="text-muted-foreground">
              Manage your API keys, test models, and track your usage.
            </p>
          </div>

          {/* Main Content Tabs */}
          <Tabs defaultValue="playground" className="space-y-6">
            <TabsList className="bg-card border-border">
              <TabsTrigger value="playground" className="data-[state=active]:bg-primary data-[state=active]:text-white">
                <Terminal className="w-4 h-4 mr-2" />
                Playground
              </TabsTrigger>
              <TabsTrigger value="usage" className="data-[state=active]:bg-primary data-[state=active]:text-white">
                <BarChart3 className="w-4 h-4 mr-2" />
                Usage & Stats
              </TabsTrigger>
              <TabsTrigger value="settings" className="data-[state=active]:bg-primary data-[state=active]:text-white">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </TabsTrigger>
            </TabsList>

            <TabsContent value="playground" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <PlaygroundSection apiKey={user?.apiKey || ''} />
                </div>
                <div className="space-y-6">
                  <ApiKeySection 
                    apiKey={user?.apiKey || ''} 
                    onRegenerate={handleRegenerateApiKey}
                  />
                  <Card className="bg-card border-border">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg">Quick Links</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <a 
                        href="/docs" 
                        target="_blank"
                        className="flex items-center justify-between p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
                      >
                        <span className="text-sm text-white">API Documentation</span>
                        <ExternalLink className="w-4 h-4 text-muted-foreground" />
                      </a>
                      <a 
                        href="#"
                        className="flex items-center justify-between p-3 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
                      >
                        <span className="text-sm text-white">View Examples</span>
                        <ExternalLink className="w-4 h-4 text-muted-foreground" />
                      </a>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="usage">
              <UsageStatsSection usageData={usageData} />
            </TabsContent>

            <TabsContent value="settings">
              <Card className="bg-card border-border max-w-2xl">
                <CardHeader>
                  <CardTitle>Account Settings</CardTitle>
                  <CardDescription>Manage your account preferences</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label className="text-white">Name</Label>
                    <Input value={user?.name} disabled className="bg-secondary border-border text-white" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-white">Email</Label>
                    <Input value={user?.email} disabled className="bg-secondary border-border text-white" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-white">Plan</Label>
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary" className="capitalize">{user?.plan}</Badge>
                      <Button variant="link" size="sm" className="text-primary">
                        Upgrade
                      </Button>
                    </div>
                  </div>
                  <Separator className="bg-border" />
                  <div className="space-y-2">
                    <Label className="text-white text-destructive">Danger Zone</Label>
                    <Button variant="destructive" size="sm">
                      Delete Account
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
