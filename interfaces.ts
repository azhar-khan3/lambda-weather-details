export interface AuthInput {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  token?: string;
  error?: string;
}

export interface WeatherInput {
  city: string;
}

export interface WeatherResponse {
  city: string;
  temp: number;       
  conditions: string;  
}

export interface ErrorResponse {
  error: string;
}
