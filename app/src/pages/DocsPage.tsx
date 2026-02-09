import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Zap, 
  Copy, 
  Check, 
  Terminal, 
  Code2, 
  Globe, 
  Shield, 
  ArrowLeft,
  FileJson,
  Server,
  Key,
  AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { codeExamples } from '@/lib/api';
import { toast } from 'sonner';

// Code Block Component
function CodeBlock({ code, language }: { code: string; language: string }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    toast.success('Copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative">
      <div className="flex items-center justify-between px-4 py-2 bg-secondary border-b border-border rounded-t-lg">
        <span className="text-xs text-muted-foreground uppercase">{language}</span>
        <button
          onClick={copyToClipboard}
          className="text-muted-foreground hover:text-white transition-colors"
        >
          {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>
      <pre className="p-4 bg-secondary/50 rounded-b-lg overflow-x-auto">
        <code className="text-sm font-mono text-white">{code}</code>
      </pre>
    </div>
  );
}

// Endpoint Card Component
function EndpointCard({ 
  method, 
  path, 
  description, 
  auth,
  request,
  response
}: { 
  method: string; 
  path: string; 
  description: string;
  auth: string;
  request?: string;
  response?: string;
}) {
  const methodColors: Record<string, string> = {
    GET: 'bg-green-500/20 text-green-400',
    POST: 'bg-blue-500/20 text-blue-400',
    PUT: 'bg-yellow-500/20 text-yellow-400',
    DELETE: 'bg-red-500/20 text-red-400'
  };

  return (
    <Card className="bg-card border-border mb-6">
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3 mb-2">
          <Badge className={methodColors[method] || 'bg-gray-500/20 text-gray-400'}>
            {method}
          </Badge>
          <code className="text-sm text-white font-mono">{path}</code>
        </div>
        <CardDescription>{description}</CardDescription>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Key className="w-3 h-3" />
          Auth: {auth}
        </div>
      </CardHeader>
      {(request || response) && (
        <CardContent className="space-y-4">
          {request && (
            <div>
              <Label className="text-xs text-muted-foreground mb-2 block">Request Body</Label>
              <pre className="p-3 bg-secondary rounded-lg text-sm font-mono text-white overflow-x-auto">
                {request}
              </pre>
            </div>
          )}
          {response && (
            <div>
              <Label className="text-xs text-muted-foreground mb-2 block">Response</Label>
              <pre className="p-3 bg-secondary rounded-lg text-sm font-mono text-white overflow-x-auto">
                {response}
              </pre>
            </div>
          )}
        </CardContent>
      )}
    </Card>
  );
}

function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={`text-sm font-medium ${className}`}>{children}</div>;
}

// Main Docs Page
export default function DocsPage() {
  const [activeTab, setActiveTab] = useState('curl');
  const apiKey = 'ar_your_api_key_here';
  const model = 'gpt-4';

  const exampleCode = {
    curl: codeExamples.curl(apiKey, model),
    javascript: codeExamples.javascript(apiKey, model),
    python: codeExamples.python(apiKey, model),
    node: codeExamples.node(apiKey, model)
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">AI Router</span>
            </Link>
            <Button variant="ghost" size="sm" onClick={() => window.history.back()}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero */}
          <div className="text-center mb-16">
            <Badge className="mb-4 px-3 py-1 bg-primary/10 text-primary border-primary/20">
              <FileJson className="w-3 h-3 mr-2" />
              API Documentation
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              AI Router API Reference
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A complete guide to integrating AI models into your applications. 
              One API, endless possibilities.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Navigation */}
            <div className="hidden lg:block">
              <div className="sticky top-24 space-y-1">
                <a href="#quickstart" className="block px-4 py-2 text-sm text-white hover:bg-secondary rounded-lg transition-colors">
                  Quick Start
                </a>
                <a href="#authentication" className="block px-4 py-2 text-sm text-muted-foreground hover:text-white hover:bg-secondary rounded-lg transition-colors">
                  Authentication
                </a>
                <a href="#endpoints" className="block px-4 py-2 text-sm text-muted-foreground hover:text-white hover:bg-secondary rounded-lg transition-colors">
                  Endpoints
                </a>
                <a href="#models" className="block px-4 py-2 text-sm text-muted-foreground hover:text-white hover:bg-secondary rounded-lg transition-colors">
                  Models
                </a>
                <a href="#examples" className="block px-4 py-2 text-sm text-muted-foreground hover:text-white hover:bg-secondary rounded-lg transition-colors">
                  Code Examples
                </a>
                <a href="#errors" className="block px-4 py-2 text-sm text-muted-foreground hover:text-white hover:bg-secondary rounded-lg transition-colors">
                  Error Handling
                </a>
                <a href="#limits" className="block px-4 py-2 text-sm text-muted-foreground hover:text-white hover:bg-secondary rounded-lg transition-colors">
                  Rate Limits
                </a>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3 space-y-12">
              {/* Quick Start */}
              <section id="quickstart">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <Terminal className="w-6 h-6 text-primary" />
                  Quick Start
                </h2>
                <p className="text-muted-foreground mb-6">
                  Get up and running with the AI Router API in under 5 minutes. 
                  Follow these simple steps to make your first AI request.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                  <Card className="bg-card border-border">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                        <Key className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="font-semibold text-white mb-2">1. Get API Key</h3>
                      <p className="text-sm text-muted-foreground">Sign up and get your free API key</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-card border-border">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                        <Code2 className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="font-semibold text-white mb-2">2. Make Request</h3>
                      <p className="text-sm text-muted-foreground">Send a POST request with your prompt</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-card border-border">
                    <CardContent className="p-6 text-center">
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                        <Globe className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="font-semibold text-white mb-2">3. Get Response</h3>
                      <p className="text-sm text-muted-foreground">Receive AI-generated response</p>
                    </CardContent>
                  </Card>
                </div>
              </section>

              {/* Authentication */}
              <section id="authentication">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <Shield className="w-6 h-6 text-primary" />
                  Authentication
                </h2>
                <p className="text-muted-foreground mb-6">
                  The AI Router API uses API key authentication. Include your API key in the 
                  Authorization header of every request.
                </p>

                <Card className="bg-card border-border mb-6">
                  <CardHeader>
                    <CardTitle className="text-lg">API Key Format</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CodeBlock 
                      code={`Authorization: Bearer ar_your_api_key_here`}
                      language="http"
                    />
                  </CardContent>
                </Card>

                <div className="flex items-start gap-3 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-yellow-200">
                      <strong>Security Tip:</strong> Never expose your API key in client-side code 
                      or commit it to version control. Use environment variables to store your keys securely.
                    </p>
                  </div>
                </div>
              </section>

              {/* Endpoints */}
              <section id="endpoints">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <Server className="w-6 h-6 text-primary" />
                  API Endpoints
                </h2>

                <EndpointCard
                  method="GET"
                  path="/api/v1/models"
                  description="Get a list of all available AI models"
                  auth="None"
                  response={`{
  "success": true,
  "data": [
    { "id": "gpt-4", "name": "GPT-4", "fullId": "openai/gpt-4" },
    { "id": "claude-3-sonnet", "name": "Claude 3 Sonnet", "fullId": "anthropic/claude-3-sonnet" }
  ]
}`}
                />

                <EndpointCard
                  method="POST"
                  path="/api/v1/chat"
                  description="Send a chat request to an AI model"
                  auth="API Key Required"
                  request={`{
  "model": "gpt-4",
  "prompt": "Explain quantum computing",
  "temperature": 0.7,
  "max_tokens": 2000
}`}
                  response={`{
  "success": true,
  "data": {
    "model": "gpt-4",
    "response": "Quantum computing is a type of computing...",
    "usage": {
      "prompt_tokens": 15,
      "completion_tokens": 150,
      "total_tokens": 165
    },
    "latency_ms": 1245,
    "remaining_requests": 49
  }
}`}
                />

                <EndpointCard
                  method="GET"
                  path="/api/v1/usage"
                  description="Get your usage statistics and history"
                  auth="JWT Token Required"
                />
              </section>

              {/* Models */}
              <section id="models">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <Globe className="w-6 h-6 text-primary" />
                  Available Models
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { name: 'GPT-4', provider: 'OpenAI', id: 'gpt-4' },
                    { name: 'GPT-4o', provider: 'OpenAI', id: 'gpt-4o' },
                    { name: 'Claude 3 Opus', provider: 'Anthropic', id: 'claude-3-opus' },
                    { name: 'Claude 3.5 Sonnet', provider: 'Anthropic', id: 'claude-3.5-sonnet' },
                    { name: 'DeepSeek Chat', provider: 'DeepSeek', id: 'deepseek-chat' },
                    { name: 'Gemini Pro', provider: 'Google', id: 'gemini-pro' },
                    { name: 'Llama 3 70B', provider: 'Meta', id: 'llama-3-70b' },
                    { name: 'Mistral Large', provider: 'Mistral', id: 'mistral-large' }
                  ].map((model) => (
                    <div 
                      key={model.id}
                      className="p-4 rounded-lg bg-card border border-border"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-white">{model.name}</span>
                        <Badge variant="secondary" className="text-xs">{model.provider}</Badge>
                      </div>
                      <code className="text-xs text-muted-foreground">{model.id}</code>
                    </div>
                  ))}
                </div>
              </section>

              {/* Code Examples */}
              <section id="examples">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <Code2 className="w-6 h-6 text-primary" />
                  Code Examples
                </h2>

                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                  <TabsList className="bg-card border-border mb-4">
                    <TabsTrigger value="curl" className="data-[state=active]:bg-primary data-[state=active]:text-white">cURL</TabsTrigger>
                    <TabsTrigger value="javascript" className="data-[state=active]:bg-primary data-[state=active]:text-white">JavaScript</TabsTrigger>
                    <TabsTrigger value="python" className="data-[state=active]:bg-primary data-[state=active]:text-white">Python</TabsTrigger>
                    <TabsTrigger value="node" className="data-[state=active]:bg-primary data-[state=active]:text-white">Node.js</TabsTrigger>
                  </TabsList>

                  <TabsContent value="curl">
                    <CodeBlock code={exampleCode.curl} language="bash" />
                  </TabsContent>
                  <TabsContent value="javascript">
                    <CodeBlock code={exampleCode.javascript} language="javascript" />
                  </TabsContent>
                  <TabsContent value="python">
                    <CodeBlock code={exampleCode.python} language="python" />
                  </TabsContent>
                  <TabsContent value="node">
                    <CodeBlock code={exampleCode.node} language="javascript" />
                  </TabsContent>
                </Tabs>
              </section>

              {/* Error Handling */}
              <section id="errors">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <AlertCircle className="w-6 h-6 text-primary" />
                  Error Handling
                </h2>

                <p className="text-muted-foreground mb-6">
                  The API returns standard HTTP status codes and JSON error responses. 
                  Here's how to handle common errors.
                </p>

                <div className="space-y-4">
                  <Card className="bg-card border-border">
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-red-500/20 text-red-400">401</Badge>
                        <span className="text-white font-medium">Unauthorized</span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-2">
                        Invalid or missing API key
                      </p>
                      <pre className="p-3 bg-secondary rounded-lg text-sm font-mono text-white">
                        {`{
  "success": false,
  "message": "Invalid API key"
}`}
                      </pre>
                    </CardContent>
                  </Card>

                  <Card className="bg-card border-border">
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-yellow-500/20 text-yellow-400">429</Badge>
                        <span className="text-white font-medium">Rate Limit Exceeded</span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-2">
                        You've exceeded your daily request limit
                      </p>
                      <pre className="p-3 bg-secondary rounded-lg text-sm font-mono text-white">
                        {`{
  "success": false,
  "message": "Rate limit exceeded",
  "limit": 50,
  "used": 50,
  "resetAt": "2024-01-01T00:00:00Z"
}`}
                      </pre>
                    </CardContent>
                  </Card>
                </div>
              </section>

              {/* Rate Limits */}
              <section id="limits">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                  <Shield className="w-6 h-6 text-primary" />
                  Rate Limits
                </h2>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 text-white font-medium">Plan</th>
                        <th className="text-left py-3 px-4 text-white font-medium">Daily Requests</th>
                        <th className="text-left py-3 px-4 text-white font-medium">Features</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-border/50">
                        <td className="py-3 px-4 text-white">Free</td>
                        <td className="py-3 px-4 text-muted-foreground">50</td>
                        <td className="py-3 px-4 text-muted-foreground">All models, basic support</td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-3 px-4 text-white">Pro</td>
                        <td className="py-3 px-4 text-muted-foreground">1,000</td>
                        <td className="py-3 px-4 text-muted-foreground">Priority support, lower latency</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 text-white">Enterprise</td>
                        <td className="py-3 px-4 text-muted-foreground">10,000+</td>
                        <td className="py-3 px-4 text-muted-foreground">Dedicated support, SLA, custom integrations</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* CTA */}
              <section className="text-center py-12">
                <h2 className="text-2xl font-bold text-white mb-4">
                  Ready to get started?
                </h2>
                <p className="text-muted-foreground mb-6">
                  Create your free account and start building with AI today.
                </p>
                <div className="flex items-center justify-center gap-4">
                  <Link to="/register">
                    <Button className="bg-primary hover:bg-primary/90">
                      Get Started Free
                    </Button>
                  </Link>
                  <Link to="/login">
                    <Button variant="outline" className="border-white/20">
                      Sign In
                    </Button>
                  </Link>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
