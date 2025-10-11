const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

export async function healthCheck(): Promise<{ status: string; timestamp: string }> {
  const response = await fetch(`${API_BASE_URL}/api/health`);
  if (!response.ok) {
    throw new Error('Failed to fetch health status');
  }
  return response.json();
}

export async function getModels(): Promise<{ models: Array<{ name: string; max_tokens: number }> }> {
  const response = await fetch(`${API_BASE_URL}/api/models`);
  if (!response.ok) {
    throw new Error('Failed to fetch models');
  }
  return response.json();
}

export async function generateText(request: {
  prompt: string;
  model: string;
  temperature: number;
  max_tokens: number;
  top_p: number;
  stream: boolean;
}): Promise<{ completion: string; tokens_used: number; model: string; status: string }> {
  const response = await fetch(`${API_BASE_URL}/api/generate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || `Failed to generate text: ${response.status} ${response.statusText}`);
  }
  
  return response.json();
}

// Optional endpoints that can be implemented later
export async function getHistory(userId: string): Promise<any> {
  // Implementation for fetching history
  throw new Error('Not implemented');
}

export async function getUsage(userId: string): Promise<any> {
  // Implementation for fetching usage stats
  throw new Error('Not implemented');
}