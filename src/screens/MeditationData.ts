export interface MeditationVideo {
  id: string;
  title: string;
  description: string;
  videoPath: any; // <-- quitar el tipo string
  duration: number;
  thumbnail: string;
  color: string;
  icon: 'weather-sunset' | 'home' | 'water' | 'beach';
}

export const meditationVideos: MeditationVideo[] = [
  {
    id: 'sunset',
    title: 'Atardecer',
    description: 'Relájate con la calma del atardecer',
    videoPath: require('../assets/meditar/sunset.mp4'),
    duration: 60,
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
    color: '#FF6B6B',
    icon: 'weather-sunset',
  },
  {
    id: 'house',
    title: 'Hogar',
    description: 'Encuentra paz en la comodidad del hogar',
    videoPath: require('../assets/meditar/fire.mp4'),
    duration: 30,
    thumbnail: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400',
    color: '#4ECDC4',
    icon: 'home'
  },
  {
    id: 'river',
    title: 'Río',
    description: 'Fluye como el agua, encuentra tu centro',
    videoPath: require('../assets/meditar/winter.mp4'),
    duration: 20,
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
    color: '#45B7D1',
    icon: 'water'
  },
  {
    id: 'beach',
    title: 'Playa',
    description: 'Siente la serenidad del océano',
    videoPath: require('../assets/meditar/beach.mp4'),
    duration: 54,
    thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400',
    color: '#96CEB4',
    icon: 'beach'
  }
];


export interface MeditationMessage {
  id: string;
  text: string;
  category: 'breathing' | 'mindfulness' | 'gratitude' | 'peace' | 'strength';
  duration: number; // duración de visualización en segundos
}



export const meditationMessages: MeditationMessage[] = [
  // Respiración
  {
    id: 'breath-1',
    text: 'Respira profundamente. Siente cómo el aire llena tus pulmones.',
    category: 'breathing',
    duration: 8
  },
  {
    id: 'breath-2',
    text: 'Exhala lentamente. Deja ir toda la tensión.',
    category: 'breathing',
    duration: 8
  },
  {
    id: 'breath-3',
    text: 'Cada respiración te conecta con el momento presente.',
    category: 'breathing',
    duration: 10
  },
  
  // Mindfulness
  {
    id: 'mind-1',
    text: 'Observa tus pensamientos sin juzgarlos.',
    category: 'mindfulness',
    duration: 12
  },
  {
    id: 'mind-2',
    text: 'Estás aquí, en este momento. Eso es suficiente.',
    category: 'mindfulness',
    duration: 10
  },
  {
    id: 'mind-3',
    text: 'Permítete simplemente ser, sin expectativas.',
    category: 'mindfulness',
    duration: 12
  },
  
  // Gratitud
  {
    id: 'grat-1',
    text: 'Agradece por este momento de paz.',
    category: 'gratitude',
    duration: 10
  },
  {
    id: 'grat-2',
    text: 'Reconoce la fuerza que tienes dentro.',
    category: 'gratitude',
    duration: 10
  },
  {
    id: 'grat-3',
    text: 'Valora el progreso que has hecho hoy.',
    category: 'gratitude',
    duration: 12
  },
  
  // Paz
  {
    id: 'peace-1',
    text: 'La calma se extiende por todo tu ser.',
    category: 'peace',
    duration: 10
  },
  {
    id: 'peace-2',
    text: 'Siente la tranquilidad en cada célula de tu cuerpo.',
    category: 'peace',
    duration: 12
  },
  {
    id: 'peace-3',
    text: 'Permite que la serenidad te envuelva completamente.',
    category: 'peace',
    duration: 10
  },
  
  // Fortaleza
  {
    id: 'strength-1',
    text: 'Eres más fuerte de lo que crees.',
    category: 'strength',
    duration: 10
  },
  {
    id: 'strength-2',
    text: 'Cada día de abstinencia es una victoria.',
    category: 'strength',
    duration: 12
  },
  {
    id: 'strength-3',
    text: 'Tu determinación te llevará lejos.',
    category: 'strength',
    duration: 10
  }
];

export const getRandomMessage = (): MeditationMessage => {
  const randomIndex = Math.floor(Math.random() * meditationMessages.length);
  return meditationMessages[randomIndex];
};

export const getMessagesByCategory = (category: MeditationMessage['category']): MeditationMessage[] => {
  return meditationMessages.filter(msg => msg.category === category);
};
