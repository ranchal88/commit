import { UserContext } from './types';

export const mockUserContext: UserContext = {
  userId: 'user_123',
  name: 'Alejandro',
  age: 28,
  
  currentStreak: 15,
  bestStreak: 45,
  totalDays: 120,
  
  onboardingData: {
    reasons: [
      'Mejorar mi concentración y productividad',
      'Tener más energía para mis relaciones',
      'Desarrollar mi creatividad',
      'Sentirme más confiado'
    ],
    triggers: [
      'Estrés del trabajo',
      'Aburrimiento en las tardes',
      'Problemas en las relaciones',
      'Ansiedad social'
    ],
    goals: [
      'Llegar a 90 días sin porno',
      'Mejorar mi relación de pareja',
      'Enfocarme en mi carrera',
      'Desarrollar nuevos hobbies'
    ],
    supportSystem: [
      'Pareja',
      'Mejor amigo',
      'Grupo de apoyo online'
    ],
    previousAttempts: 3,
    motivationLevel: 8
  },
  
  recentSurveys: [
    {
      date: '2024-01-15',
      mood: 7,
      energy: 6,
      cravings: 3,
      stress: 5,
      sleep: 8,
      social: 7,
      productivity: 8,
      notes: 'Día productivo, me siento más enfocado'
    },
    {
      date: '2024-01-14',
      mood: 6,
      energy: 7,
      cravings: 4,
      stress: 6,
      sleep: 7,
      social: 6,
      productivity: 7,
      notes: 'Algo de ansiedad por el trabajo'
    },
    {
      date: '2024-01-13',
      mood: 8,
      energy: 8,
      cravings: 2,
      stress: 4,
      sleep: 8,
      social: 8,
      productivity: 9,
      notes: 'Excelente día, me siento muy motivado'
    }
  ],
  
  patterns: {
    highRiskTimes: ['22:00-24:00', '14:00-16:00'],
    triggers: ['Estrés laboral', 'Conflictos familiares', 'Aburrimiento'],
    copingStrategies: [
      'Ejercicio físico',
      'Meditación',
      'Llamar a un amigo',
      'Leer un libro'
    ],
    warningSigns: [
      'Aislamiento social',
      'Irritabilidad',
      'Problemas de sueño',
      'Pensamientos obsesivos'
    ]
  },
  
  conversationHistory: [],
  
  currentMood: {
    level: 7,
    description: 'Optimista y motivado',
    lastUpdated: '2024-01-15T10:30:00Z'
  }
};


