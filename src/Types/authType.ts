export interface ApiError {
  status?: number;
  response?: {
    status?: number;
  };
  message?: string;
  code?: string | number;
}