// User types
export interface User {
  _id: string;
  name: string;
  email: string;
  apiKey: string;
  plan: 'free' | 'pro' | 'enterprise';
  dailyRequests: number;
  dailyLimit: number;
  totalRequests: number;
  totalTokens: number;
  createdAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    _id: string;
    name: string;
    email: string;
    apiKey: string;
    plan: string;
    token: string;
    dailyRequests?: number;
    totalRequests?: number;
    totalTokens?: number;
  };
}

// AI Model types
export interface AIModel {
  id: string;
  name: string;
  fullId: string;
  description?: string;
  provider?: string;
}

export interface ChatRequest {
  model: string;
  prompt: string;
  temperature?: number;
  max_tokens?: number;
}

export interface ChatResponse {
  success: boolean;
  data: {
    model: string;
    response: string;
    usage: {
      prompt_tokens: number;
      completion_tokens: number;
      total_tokens: number;
    };
    latency_ms: number;
    remaining_requests: number;
  };
}

// Usage types
export interface UsageSummary {
  totalRequests: number;
  totalTokens: number;
  avgLatency: number;
  modelsUsed: number;
  dailyRequests: number;
  dailyLimit: number;
  plan: string;
}

export interface DailyUsage {
  date: string;
  requests: number;
  tokens: number;
}

export interface ModelUsage {
  model: string;
  requests: number;
  tokens: number;
}

export interface UsageLog {
  id: string;
  model: string;
  tokens: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  status: 'success' | 'error' | 'rate_limited';
  latency: number;
  createdAt: string;
}

export interface UsageResponse {
  success: boolean;
  data: {
    summary: UsageSummary;
    dailyUsage: DailyUsage[];
    modelUsage: ModelUsage[];
    recentLogs: UsageLog[];
  };
}

// History types
export interface HistoryItem {
  id: string;
  model: string;
  promptPreview: string;
  tokens: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  status: 'success' | 'error' | 'rate_limited';
  latency: number;
  createdAt: string;
}

export interface HistoryResponse {
  success: boolean;
  data: {
    logs: HistoryItem[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      pages: number;
    };
  };
}

// API Error
export interface ApiError {
  success: false;
  message: string;
  details?: any;
}
