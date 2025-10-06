// Configuración del chatbot Dr. Commitius

export const CHATBOT_CONFIG = {
  // API Keys (en producción, usar variables de entorno)
  OPENAI_API_KEY: process.env.EXPO_PUBLIC_OPENAI_API_KEY || '',
  
  // Configuración del modelo
  MODEL: 'gpt-4o-mini' as const,
  TEMPERATURE: 0.7,
  MAX_TOKENS: 500,
  
  // Configuración de la interfaz
  MAX_MESSAGE_LENGTH: 500,
  TYPING_DELAY: 1000, // ms
  
  // Configuración de contexto
  MAX_CONVERSATION_HISTORY: 20, // mensajes
  CONTEXT_UPDATE_INTERVAL: 300000, // 5 minutos
  
  // Mensajes del sistema
  WELCOME_MESSAGE: "Hola! Soy Dr. Commitius, tu terapeuta especializado en recuperación de adicciones digitales. ¿Cómo puedo ayudarte hoy?",
  
  ERROR_MESSAGES: {
    API_ERROR: "Lo siento, estoy teniendo problemas técnicos. Por favor, inténtalo de nuevo en unos momentos.",
    NETWORK_ERROR: "Parece que hay un problema de conexión. Verifica tu internet e inténtalo de nuevo.",
    RATE_LIMIT: "Estoy recibiendo muchas consultas. Por favor, espera un momento antes de enviar otro mensaje.",
    INVALID_MESSAGE: "Por favor, escribe un mensaje válido para que pueda ayudarte mejor."
  },
  
  // Recursos disponibles
  RESOURCES: {
    BREATHING_EXERCISE: {
      title: "Ejercicio de Respiración 4-7-8",
      description: "Técnica para calmar la ansiedad",
      action: "Iniciar ejercicio"
    },
    MEDITATION: {
      title: "Meditación de Gratitud",
      description: "Enfócate en lo positivo",
      action: "Iniciar meditación"
    },
    EMERGENCY_CONTACT: {
      title: "Contacto de Emergencia",
      description: "Línea de apoyo 24/7",
      action: "Llamar ahora"
    }
  }
};

// Función para validar la configuración
export const validateConfig = (): boolean => {
  if (!CHATBOT_CONFIG.OPENAI_API_KEY) {
    console.warn('⚠️ OPENAI_API_KEY no configurada. El chatbot funcionará en modo demo.');
    return false;
  }
  return true;
};

// Función para obtener la configuración del modelo
export const getModelConfig = () => ({
  model: CHATBOT_CONFIG.MODEL,
  temperature: CHATBOT_CONFIG.TEMPERATURE,
  max_tokens: CHATBOT_CONFIG.MAX_TOKENS,
});
