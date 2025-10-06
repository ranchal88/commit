import { useState, useCallback } from 'react';
import { UserContext, ChatMessage, ChatbotResponse } from './types';
import { OpenAIService } from './openaiService';

export const useChatbot = (userContext: UserContext) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Inicializar el servicio de OpenAI (en producción, esto vendría de variables de entorno)
  const openaiService = new OpenAIService(process.env.EXPO_PUBLIC_OPENAI_API_KEY || '');

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date().toISOString(),
      context: {
        streak: userContext.currentStreak,
        mood: userContext.currentMood.level
      }
    };

    // Agregar mensaje del usuario
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      // Obtener respuesta del chatbot
      const response = await openaiService.sendMessage(content, userContext);
      
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.message,
        timestamp: new Date().toISOString(),
        context: {
          streak: userContext.currentStreak,
          mood: userContext.currentMood.level
        }
      };

      setMessages(prev => [...prev, assistantMessage]);
      
      // Actualizar el contexto del usuario con la nueva conversación
      userContext.conversationHistory = [...userContext.conversationHistory, userMessage, assistantMessage];
      
    } catch (err) {
      setError('No pude procesar tu mensaje. Por favor, inténtalo de nuevo.');
      console.error('Error sending message:', err);
    } finally {
      setIsLoading(false);
    }
  }, [userContext, openaiService]);

  const clearChat = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  const getTypingIndicator = useCallback(() => {
    if (!isLoading) return null;
    
    return {
      id: 'typing',
      role: 'assistant' as const,
      content: 'Dr. Commitius está escribiendo...',
      timestamp: new Date().toISOString()
    };
  }, [isLoading]);

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    clearChat,
    getTypingIndicator
  };
};

