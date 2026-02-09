import { useNavigate } from 'react-router-dom';
import { 
  Zap, 
  Shield, 
  BarChart3, 
  Code2, 
  Globe, 
  Cpu,
  ArrowRight,
  Check,
  Terminal,
  Sparkles,
  Layers
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

// Navigation Component
function Navbar() {
  const navigate = useNavigate();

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
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-muted-foreground hover:text-white transition-colors">Features</a>
            <a href="#models" className="text-sm text-muted-foreground hover:text-white transition-colors">Models</a>
            <a href="#pricing" className="text-sm text-muted-foreground hover:text-white transition-colors">Pricing</a>
            <a href="/docs" className="text-sm text-muted-foreground hover:text-white transition-colors">Docs</a>
          </div>

          <div className="flex items-center gap-3">
            <Button 
              variant="ghost" 
              className="text-sm hidden sm:flex"
              onClick={() => navigate('/login')}
            >
              Sign In
            </Button>
            <Button 
              className="text-sm bg-primary hover:bg-primary/90"
              onClick={() => navigate('/register')}
            >
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}

// Hero Section
function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="gradient-orb w-96 h-96 bg-blue-500/20 -top-48 -left-48" />
      <div className="gradient-orb w-96 h-96 bg-purple-500/20 top-1/2 right-0" />
      <div className="gradient-orb w-64 h-64 bg-pink-500/20 bottom-0 left-1/3" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <Badge className="mb-6 px-4 py-1.5 bg-primary/10 text-primary border-primary/20">
          <Sparkles className="w-3 h-3 mr-2" />
          Now with 15+ AI Models
        </Badge>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          One API for{' '}
          <span className="text-gradient">All AI Models</span>
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
          Access GPT-4, Claude, DeepSeek, and more through a single unified API. 
          Built for developers who want simplicity without sacrificing power.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Button 
            size="lg" 
            className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white px-8"
            onClick={() => navigate('/register')}
          >
            Get Started Free
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="w-full sm:w-auto border-white/20 hover:bg-white/5"
            onClick={() => navigate('/docs')}
          >
            <Terminal className="w-4 h-4 mr-2" />
            View Documentation
          </Button>
        </div>

        {/* Code Preview Card */}
        <div className="max-w-3xl mx-auto">
          <div className="glass rounded-xl overflow-hidden border border-white/10">
            <div className="flex items-center gap-2 px-4 py-3 bg-white/5 border-b border-white/10">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-4 text-xs text-muted-foreground">example.js</span>
            </div>
            <div className="p-6 text-left overflow-x-auto">
              <pre className="text-sm font-mono">
                <code>
                  <span className="text-purple-400">const</span>{' '}
                  <span className="text-blue-400">response</span>{' '}
                  <span className="text-white">=</span>{' '}
                  <span className="text-purple-400">await</span>{' '}
                  <span className="text-blue-400">fetch</span>
                  <span className="text-white">(</span>
                  <span className="text-green-400">'https://api.ai-router.com/v1/chat'</span>
                  <span className="text-white">, {'{'}</span>
                  {'\n  '}
                  <span className="text-blue-400">method</span>
                  <span className="text-white">:</span>{' '}
                  <span className="text-green-400">'POST'</span>
                  <span className="text-white">,</span>
                  {'\n  '}
                  <span className="text-blue-400">headers</span>
                  <span className="text-white">: {'{'}</span>
                  {'\n    '}
                  <span className="text-green-400">'Authorization'</span>
                  <span className="text-white">:</span>{' '}
                  <span className="text-green-400">'Bearer YOUR_API_KEY'</span>
                  {'\n  '}
                  <span className="text-white">{'}'},</span>
                  {'\n  '}
                  <span className="text-blue-400">body</span>
                  <span className="text-white">:</span>{' '}
                  <span className="text-blue-400">JSON</span>
                  <span className="text-white">.</span>
                  <span className="text-blue-400">stringify</span>
                  <span className="text-white">({'{'}</span>
                  {'\n    '}
                  <span className="text-blue-400">model</span>
                  <span className="text-white">:</span>{' '}
                  <span className="text-green-400">'gpt-4'</span>
                  <span className="text-white">,</span>
                  {'\n    '}
                  <span className="text-blue-400">prompt</span>
                  <span className="text-white">:</span>{' '}
                  <span className="text-green-400">'Hello, world!'</span>
                  {'\n  '}
                  <span className="text-white">{'}'})</span>
                  {'\n'}
                  <span className="text-white">{'}'});</span>
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Features Section
function FeaturesSection() {
  const features = [
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'Unified API',
      description: 'One endpoint for 15+ AI models. No more managing multiple API keys and integrations.'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security with encrypted API keys and 99.9% uptime guarantee.'
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Usage Analytics',
      description: 'Track your API usage, token consumption, and model preferences in real-time.'
    },
    {
      icon: <Code2 className="w-6 h-6" />,
      title: 'Developer First',
      description: 'Clean REST API with comprehensive documentation and code examples in multiple languages.'
    },
    {
      icon: <Cpu className="w-6 h-6" />,
      title: 'Multiple Models',
      description: 'Access GPT-4, Claude, DeepSeek, Gemini, Llama, and more from a single platform.'
    },
    {
      icon: <Layers className="w-6 h-6" />,
      title: 'Easy Integration',
      description: 'Drop-in replacement for OpenAI API. Works with your existing code and libraries.'
    }
  ];

  return (
    <section id="features" className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="mb-4 px-3 py-1 bg-secondary text-secondary-foreground">
            Features
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Everything you need to build with AI
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A complete platform designed for developers who want to integrate AI capabilities without the complexity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 card-hover"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Models Section
function ModelsSection() {
  const models = [
    { name: 'GPT-4', provider: 'OpenAI', category: 'Chat' },
    { name: 'GPT-4o', provider: 'OpenAI', category: 'Chat' },
    { name: 'Claude 3 Opus', provider: 'Anthropic', category: 'Chat' },
    { name: 'Claude 3.5 Sonnet', provider: 'Anthropic', category: 'Chat' },
    { name: 'DeepSeek Chat', provider: 'DeepSeek', category: 'Chat' },
    { name: 'DeepSeek Coder', provider: 'DeepSeek', category: 'Code' },
    { name: 'Gemini Pro', provider: 'Google', category: 'Chat' },
    { name: 'Gemini Flash', provider: 'Google', category: 'Chat' },
    { name: 'Llama 3 70B', provider: 'Meta', category: 'Chat' },
    { name: 'Llama 3 8B', provider: 'Meta', category: 'Chat' },
    { name: 'Mistral Large', provider: 'Mistral', category: 'Chat' },
    { name: 'Mistral Medium', provider: 'Mistral', category: 'Chat' }
  ];

  return (
    <section id="models" className="relative py-24 overflow-hidden">
      <div className="gradient-orb w-96 h-96 bg-blue-500/10 top-1/2 -left-48" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="mb-4 px-3 py-1 bg-secondary text-secondary-foreground">
            Supported Models
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Access the best AI models
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Switch between models instantly. Test different AIs for your use case without changing your code.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {models.map((model, index) => (
            <div 
              key={index}
              className="p-4 rounded-lg bg-card border border-border hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-muted-foreground">{model.provider}</span>
                <Badge variant="secondary" className="text-xs">{model.category}</Badge>
              </div>
              <h4 className="font-medium text-white">{model.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Pricing Section
function PricingSection() {
  const navigate = useNavigate();
  
  const plans = [
    {
      name: 'Free',
      price: '$0',
      description: 'Perfect for trying out the API',
      features: [
        '50 requests per day',
        'Access to all models',
        'Basic analytics',
        'Community support',
        'Standard latency'
      ],
      cta: 'Get Started',
      popular: false
    },
    {
      name: 'Pro',
      price: '$19',
      period: '/month',
      description: 'For developers and small teams',
      features: [
        '1,000 requests per day',
        'Access to all models',
        'Advanced analytics',
        'Priority support',
        'Lower latency',
        'Custom headers'
      ],
      cta: 'Start Pro Trial',
      popular: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For organizations at scale',
      features: [
        '10,000+ requests per day',
        'Access to all models',
        'Full analytics suite',
        'Dedicated support',
        'Lowest latency',
        'SLA guarantee',
        'Custom integrations'
      ],
      cta: 'Contact Sales',
      popular: false
    }
  ];

  return (
    <section id="pricing" className="relative py-24 overflow-hidden">
      <div className="gradient-orb w-96 h-96 bg-purple-500/10 bottom-0 right-0" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="mb-4 px-3 py-1 bg-secondary text-secondary-foreground">
            Pricing
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Start for free, upgrade when you need more. No hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative p-6 rounded-xl border ${
                plan.popular 
                  ? 'border-primary bg-primary/5' 
                  : 'border-border bg-card'
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white">
                  Most Popular
                </Badge>
              )}
              
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-3xl font-bold text-white">{plan.price}</span>
                  {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
                </div>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                className={`w-full ${
                  plan.popular 
                    ? 'bg-primary hover:bg-primary/90' 
                    : 'bg-secondary hover:bg-secondary/80'
                }`}
                onClick={() => navigate('/register')}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">AI Router</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-sm">
              One API for all AI models. Built for developers who want simplicity without sacrificing power.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Product</h4>
            <ul className="space-y-2">
              <li><a href="#features" className="text-sm text-muted-foreground hover:text-white transition-colors">Features</a></li>
              <li><a href="#pricing" className="text-sm text-muted-foreground hover:text-white transition-colors">Pricing</a></li>
              <li><a href="/docs" className="text-sm text-muted-foreground hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#models" className="text-sm text-muted-foreground hover:text-white transition-colors">Models</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 AI Router. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-white transition-colors">Privacy</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-white transition-colors">Terms</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-white transition-colors">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Main Landing Page
export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <ModelsSection />
        <PricingSection />
      </main>
      <Footer />
    </div>
  );
}
