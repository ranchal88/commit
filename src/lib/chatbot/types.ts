// Tipos para el sistema de chatbot Dr. Commitius

export interface UserContext {
  // Información básica
  userId: string;
  name: string;
  age?: number;
  
  // Progreso actual
  currentStreak: number;
  bestStreak: number;
  totalDays: number;
  
  // Información del onboarding
  onboardingData: {
    reasons: string[]; // Razones para dejar el porno
    triggers: string[]; // Situaciones que desencadenan el consumo
    goals: string[]; // Objetivos personales
    supportSystem: string[]; // Sistema de apoyo
    previousAttempts: number; // Intentos previos
    motivationLevel: number; // 1-10
  };
  
  // Microencuestas recientes
  recentSurveys: {
    date: string;
    mood: number; // 1-10
    energy: number; // 1-10
    cravings: number; // 1-10
    stress: number; // 1-10
    sleep: number; // 1-10
    social: number; // 1-10
    productivity: number; // 1-10
    notes?: string;
  }[];
  
  // Patrones identificados
  patterns: {
    highRiskTimes: string[]; // Horarios de mayor riesgo
    triggers: string[]; // Desencadenantes identificados
    copingStrategies: string[]; // Estrategias que funcionan
    warningSigns: string[]; // Señales de alerta
  };
  
  // Historial de conversaciones
  conversationHistory: ChatMessage[];
  
  // Estado emocional actual
  currentMood: {
    level: number; // 1-10
    description: string;
    lastUpdated: string;
  };
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  context?: {
    streak: number;
    mood: number;
    triggers?: string[];
  };
}

export interface ChatbotResponse {
  message: string;
  suggestions?: string[];
  resources?: {
    type: 'article' | 'exercise' | 'meditation' | 'emergency';
    title: string;
    description: string;
    action?: string;
  }[];
  followUp?: string;
}

export interface ChatbotConfig {
  model: 'gpt-4' | 'gpt-4o-mini' | 'gpt-3.5-turbo';
  temperature: number;
  maxTokens: number;
  systemPrompt: string;
}
