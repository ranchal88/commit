import { UserContext } from './types';

export class ContextBuilder {
  static buildSystemPrompt(userContext: UserContext): string {
    const { onboardingData, currentStreak, recentSurveys, patterns, currentMood } = userContext;
    
    const lastSurvey = recentSurveys[recentSurveys.length - 1];
    const avgMood = this.calculateAverageMood(recentSurveys);
    const riskLevel = this.calculateRiskLevel(userContext);
    
    return `Eres Dr. Commitius, terapeuta especializado en adicciones digitales.

PACIENTE: ${userContext.name}
- Racha: ${currentStreak} días (mejor: ${userContext.bestStreak})
- Ánimo: ${currentMood.level}/10 - ${currentMood.description}
- Riesgo: ${riskLevel}
- Motivación: ${onboardingData.motivationLevel}/10

OBJETIVOS: ${onboardingData.goals.join(', ')}
DESENCADENANTES: ${patterns.triggers.join(', ')}
ESTRATEGIAS: ${patterns.copingStrategies.join(', ')}

INSTRUCCIONES:
- Sé empático y motivacional
- Celebra la racha actual
- Ofrece estrategias específicas
- Máximo 150 palabras
- Tono profesional pero cercano

Responde como Dr. Commitius.`;
  }

  static buildUserPrompt(userMessage: string, userContext: UserContext): string {
    return `Usuario: "${userMessage}"`;
  }

  private static calculateAverageMood(surveys: any[]): number {
    if (surveys.length === 0) return 5;
    const sum = surveys.reduce((acc, survey) => acc + survey.mood, 0);
    return Math.round(sum / surveys.length);
  }

  private static calculateRiskLevel(userContext: UserContext): string {
    const { currentStreak, recentSurveys, currentMood } = userContext;
    
    if (currentStreak < 7) return 'ALTO';
    if (currentStreak < 30) return 'MEDIO';
    if (currentMood.level < 4) return 'ALTO';
    if (recentSurveys.length > 0) {
      const lastSurvey = recentSurveys[recentSurveys.length - 1];
      if (lastSurvey.cravings > 7 || lastSurvey.stress > 8) return 'ALTO';
    }
    return 'BAJO';
  }

  private static formatSurveyData(survey: any): string {
    return `Ánimo: ${survey.mood}/10, Energía: ${survey.energy}/10, Antojos: ${survey.cravings}/10, Estrés: ${survey.stress}/10`;
  }

  static getContextualSuggestions(userContext: UserContext): string[] {
    const { currentStreak, currentMood, patterns } = userContext;
    
    const suggestions = [];
    
    if (currentStreak < 7) {
      suggestions.push('Técnicas de respiración para momentos difíciles');
      suggestions.push('Estrategias para los primeros días');
    } else if (currentStreak < 30) {
      suggestions.push('Manejo de antojos en la fase de estabilización');
      suggestions.push('Reconstrucción de rutinas saludables');
    } else {
      suggestions.push('Mantenimiento a largo plazo');
      suggestions.push('Desarrollo de nuevas pasiones');
    }
    
    if (currentMood.level < 5) {
      suggestions.push('Ejercicios de gratitud');
      suggestions.push('Técnicas de mindfulness');
    }
    
    if (patterns.highRiskTimes.length > 0) {
      suggestions.push('Plan de acción para horarios de riesgo');
    }
    
    return suggestions;
  }
}
