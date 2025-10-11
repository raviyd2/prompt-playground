export interface HealthResponse {
  status: string;
  timestamp: string;
}

export interface ModelInfo {
  name: string;
  max_tokens: number;
}

export interface ModelsResponse {
  models: ModelInfo[];
}

export interface GenerateRequest {
  prompt: string;
  model: string;
  temperature: number;
  max_tokens: number;
  top_p: number;
  stream: boolean;
}

export interface GenerateResponse {
  completion: string;
  tokens_used: number;
  model: string;
  status: string;
}

export interface HistoryItem {
  prompt: string;
  completion: string;
  timestamp: string;
}

export interface HistoryResponse {
  history: HistoryItem[];
}

export interface UsageResponse {
  requests_made: number;
  tokens_used: number;
  last_request: string;
}