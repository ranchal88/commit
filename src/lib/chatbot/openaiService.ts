import { UserContext, ChatMessage, ChatbotResponse, ChatbotConfig } from './types';
import { ContextBuilder } from './contextBuilder';
import { CHATBOT_CONFIG, getModelConfig } from './config';

export class OpenAIService {
  private apiKey: string;
  private config: ChatbotConfig;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
    this.config = {
      model: CHATBOT_CONFIG.MODEL,
      temperature: CHATBOT_CONFIG.TEMPERATURE,
      maxTokens: CHATBOT_CONFIG.MAX_TOKENS,
      systemPrompt: ''
    };
  }

  async sendMessage(
    userMessage: string, 
    userContext: UserContext
  ): Promise<ChatbotResponse> {
    try {
      const systemPrompt = ContextBuilder.buildSystemPrompt(userContext);
      const userPrompt = ContextBuilder.buildUserPrompt(userMessage, userContext);

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: this.config.model,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          temperature: this.config.temperature,
          max_tokens: this.config.maxTokens,
        }),
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.status}`);
      }

      const data = await response.json();
      const message = data.choices[0].message.content;

      return this.parseResponse(message, userContext);
    } catch (error) {
      console.error('Error calling OpenAI API:', error);
      return this.getFallbackResponse(userContext);
    }
  }

  private parseResponse(message: string, userContext: UserContext): ChatbotResponse {
    // Extraer sugerencias si están en el mensaje
    const suggestions = this.extractSuggestions(message);
    
    // Determinar recursos basados en el contexto
    const resources = this.getContextualResources(userContext);
    
    // Generar pregunta de seguimiento
    const followUp = this.generateFollowUp(userContext);

    return {
      message: this.cleanMessage(message),
      suggestions: suggestions.length > 0 ? suggestions : undefined,
      resources: resources.length > 0 ? resources : undefined,
      followUp: followUp
    };
  }

  private extractSuggestions(message: string): string[] {
    // Buscar patrones de sugerencias en el mensaje
    const suggestionPatterns = [
      /(?:sugiero|recomiendo|te sugiero|te recomiendo)[^.]*\./gi,
      /(?:puedes|deberías|sería bueno)[^.]*\./gi,
      /(?:intenta|prueba|considera)[^.]*\./gi
    ];

    const suggestions: string[] = [];
    
    suggestionPatterns.forEach(pattern => {
      const matches = message.match(pattern);
      if (matches) {
        matches.forEach(match => {
          const cleanSuggestion = match.replace(/^(?:sugiero|recomiendo|te sugiero|te recomiendo|puedes|deberías|sería bueno|intenta|prueba|considera)\s*/i, '').trim();
          if (cleanSuggestion.length > 10) {
            suggestions.push(cleanSuggestion);
          }
        });
      }
    });

    return suggestions.slice(0, 3); // Máximo 3 sugerencias
  }

  private getContextualResources(userContext: UserContext) {
    const { currentStreak, currentMood, patterns } = userContext;
    const resources = [];

    if (currentStreak < 7) {
      resources.push({
        type: 'exercise' as const,
        title: 'Ejercicio de Respiración 4-7-8',
        description: 'Técnica para calmar la ansiedad en momentos difíciles',
        action: 'Abrir ejercicio de respiración'
      });
    }

    if (currentMood.level < 5) {
      resources.push({
        type: 'meditation' as const,
        title: 'Meditación de Gratitud',
        description: 'Enfócate en lo positivo de tu día',
        action: 'Iniciar meditación'
      });
    }

    if (patterns.highRiskTimes.length > 0) {
      resources.push({
        type: 'article' as const,
        title: 'Plan de Prevención de Recaídas',
        description: 'Estrategias específicas para tus horarios de riesgo',
        action: 'Leer artículo'
      });
    }

    return resources;
  }

  private generateFollowUp(userContext: UserContext): string {
    const { currentStreak, currentMood } = userContext;
    
    if (currentStreak < 7) {
      return "¿Cómo te sientes con estos primeros días? ¿Hay algo específico que te preocupa?";
    } else if (currentStreak < 30) {
      return "¿Has notado algún cambio positivo en tu vida desde que empezaste esta racha?";
    } else {
      return "¿Qué nuevos hábitos o intereses has desarrollado durante este tiempo?";
    }
  }

  private cleanMessage(message: string): string {
    // Limpiar el mensaje de caracteres extraños o patrones de API
    return message
      .replace(/^Dr\. Commitius:\s*/i, '')
      .replace(/^Como Dr\. Commitius[^:]*:\s*/i, '')
      .trim();
  }

  private getFallbackResponse(userContext: UserContext): ChatbotResponse {
    const { currentStreak, currentMood } = userContext;
    
    let message = "Entiendo que estás pasando por un momento difícil. ";
    
    if (currentStreak > 0) {
      message += `Has logrado ${currentStreak} días sin porno, eso es un gran logro. `;
    }
    
    message += "Recuerda que cada día es una nueva oportunidad para crecer y mejorar. ¿Hay algo específico en lo que pueda ayudarte hoy?";
    
    return {
      message,
      suggestions: ["Practicar respiración profunda", "Hacer ejercicio", "Llamar a un amigo"],
      followUp: "¿Cómo puedo apoyarte mejor en este momento?"
    };
  }
}
