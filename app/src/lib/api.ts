import type { 
  AIModel, 
  ChatRequest, 
  ChatResponse, 
  UsageResponse, 
  HistoryResponse,
  ApiError 
} from '@/types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper to handle API responses
async function handleResponse<T>(response: Response): Promise<T> {
  const data = await response.json();
  
  if (!response.ok) {
    const error = new Error((data as ApiError).message || 'API request failed') as Error & { status?: number; details?: any };
    error.status = response.status;
    error.details = (data as ApiError).details;
    throw error;
  }
  
  return data as T;
}

// Get auth token from localStorage
function getToken(): string | null {
  return localStorage.getItem('token');
}

// AI Models API
export async function getModels(): Promise<AIModel[]> {
  const response = await fetch(`${API_URL}/v1/models`);
  const data = await handleResponse<{ success: boolean; data: AIModel[] }>(response);
  return data.data;
}

// Chat API - Uses API Key authentication
export async function sendChatRequest(request: ChatRequest, apiKey: string): Promise<ChatResponse> {
  const response = await fetch(`${API_URL}/v1/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify(request)
  });
  
  return handleResponse<ChatResponse>(response);
}

// Usage API - Uses JWT authentication
export async function getUsage(days?: number): Promise<UsageResponse> {
  const token = getToken();
  if (!token) throw new Error('Not authenticated');
  
  const url = days ? `${API_URL}/v1/usage?days=${days}` : `${API_URL}/v1/usage`;
  
  const response = await fetch(url, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  
  return handleResponse<UsageResponse>(response);
}

// History API - Uses JWT authentication
export async function getHistory(page = 1, limit = 20, model?: string): Promise<HistoryResponse> {
  const token = getToken();
  if (!token) throw new Error('Not authenticated');
  
  let url = `${API_URL}/v1/history?page=${page}&limit=${limit}`;
  if (model) url += `&model=${model}`;
  
  const response = await fetch(url, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  
  return handleResponse<HistoryResponse>(response);
}

// Health check
export async function checkHealth(): Promise<{ success: boolean; message: string }> {
  const response = await fetch(`${API_URL.replace('/api', '')}/health`);
  return handleResponse<{ success: boolean; message: string }>(response);
}

// Code examples for documentation
export const codeExamples = {
  curl: (apiKey: string, model: string) => `curl -X POST https://api.ai-router.com/api/v1/chat \\
  -H "Authorization: Bearer ${apiKey}" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "${model}",
    "prompt": "Explain the MERN stack in simple terms"
  }'`,

  javascript: (apiKey: string, model: string) => `const response = await fetch('https://api.ai-router.com/api/v1/chat', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer ${apiKey}',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    model: '${model}',
    prompt: 'Explain the MERN stack in simple terms'
  })
});

const data = await response.json();
console.log(data.response);`,

  python: (apiKey: string, model: string) => `import requests

response = requests.post(
    'https://api.ai-router.com/api/v1/chat',
    headers={
        'Authorization': 'Bearer ${apiKey}',
        'Content-Type': 'application/json'
    },
    json={
        'model': '${model}',
        'prompt': 'Explain the MERN stack in simple terms'
    }
)

data = response.json()
print(data['response'])`,

  node: (apiKey: string, model: string) => `const axios = require('axios');

const response = await axios.post(
  'https://api.ai-router.com/api/v1/chat',
  {
    model: '${model}',
    prompt: 'Explain the MERN stack in simple terms'
  },
  {
    headers: {
      'Authorization': 'Bearer ${apiKey}'
    }
  }
);

console.log(response.data.response);`
};

// Prompt templates
export const promptTemplates = [
  {
    id: 'summarize',
    name: 'Summarize Text',
    description: 'Create a concise summary of any text',
    icon: 'FileText',
    prompt: 'Please summarize the following text in a clear and concise manner:\n\n[Paste your text here]'
  },
  {
    id: 'code-review',
    name: 'Code Review',
    description: 'Get feedback on your code',
    icon: 'Code',
    prompt: 'Please review the following code and provide feedback on:\n1. Code quality and best practices\n2. Potential bugs or issues\n3. Performance optimizations\n4. Suggestions for improvement\n\n```\n[Paste your code here]\n```'
  },
  {
    id: 'explain-code',
    name: 'Explain Code',
    description: 'Get a detailed explanation of how code works',
    icon: 'BookOpen',
    prompt: 'Please explain how the following code works step by step:\n\n```\n[Paste your code here]\n```'
  },
  {
    id: 'email',
    name: 'Professional Email',
    description: 'Write a professional email',
    icon: 'Mail',
    prompt: 'Write a professional email with the following details:\n\nTo: [recipient]\nSubject: [subject]\nContext: [provide context about what the email should communicate]\nTone: [formal/casual/friendly]'
  },
  {
    id: 'debug',
    name: 'Debug Error',
    description: 'Get help debugging an error',
    icon: 'Bug',
    prompt: 'I\'m getting the following error. Please help me debug it:\n\nError message:\n```\n[Paste error message here]\n```\n\nRelated code:\n```\n[Paste relevant code here]\n```'
  },
  {
    id: 'learning',
    name: 'Learn Concept',
    description: 'Learn a new concept or technology',
    icon: 'GraduationCap',
    prompt: 'Explain [concept/technology] as if I\'m a beginner. Please include:\n1. What it is\n2. Why it\'s useful\n3. Basic concepts\n4. Simple example'
  }
];
