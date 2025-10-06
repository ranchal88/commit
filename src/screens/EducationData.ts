export type Language = 'es' | 'en';

export type MediaItem = {
  id: string;
  title: string;
  url?: string;
  language?: Language;
  thumbnail?: string | number;
  deepLink?: string;
  webLink?: string;
  // Props específicas para PDFs
  isPdf?: boolean;
  pdfColor?: string;
  pdfIcon?: string;
};

export const youtubeVideosEn: MediaItem[] = [
  { id: 'Urgf5zoJNzU', title: 'The Science of Porn Addiction', url: 'https://www.youtube.com/watch?v=Urgf5zoJNzU', language: 'en', thumbnail: 'https://img.youtube.com/vi/Urgf5zoJNzU/hqdefault.jpg' },
  { id: 'kTVyjLPLkfk', title: 'Breaking Free from Digital Addiction', url: 'https://www.youtube.com/watch?v=kTVyjLPLkfk', language: 'en', thumbnail: 'https://img.youtube.com/vi/kTVyjLPLkfk/hqdefault.jpg' },
  { id: 'tYbCZH0c5OQ', title: 'Rebuilding Your Brain After Porn', url: 'https://www.youtube.com/watch?v=tYbCZH0c5OQ', language: 'en', thumbnail: 'https://img.youtube.com/vi/tYbCZH0c5OQ/hqdefault.jpg' },
  { id: 'KjDJIyjS1aU', title: 'The Dopamine Reset Challenge', url: 'https://www.youtube.com/watch?v=KjDJIyjS1aU', language: 'en', thumbnail: 'https://img.youtube.com/vi/KjDJIyjS1aU/hqdefault.jpg' },
  { id: '9qJHRvHU8IM', title: 'Why Men Struggle with Porn Addiction', url: 'https://www.youtube.com/watch?v=9qJHRvHU8IM', language: 'en', thumbnail: 'https://img.youtube.com/vi/9qJHRvHU8IM/hqdefault.jpg' },
  { id: 'lJlX37bnPnE', title: 'The Truth About Porn Industry', url: 'https://www.youtube.com/watch?v=lJlX37bnPnE', language: 'en', thumbnail: 'https://img.youtube.com/vi/lJlX37bnPnE/hqdefault.jpg' },
  { id: 'Gul2SRqChpo', title: 'Recovery Stories: Real Men, Real Change', url: 'https://www.youtube.com/watch?v=Gul2SRqChpo', language: 'en', thumbnail: 'https://img.youtube.com/vi/Gul2SRqChpo/hqdefault.jpg' },
];

export const youtubeVideosEs: MediaItem[] = [
  { id: '809HGrjPEDI', title: 'La Ciencia de la Adicción al Porno', url: 'https://www.youtube.com/watch?v=809HGrjPEDI', language: 'es', thumbnail: 'https://img.youtube.com/vi/809HGrjPEDI/hqdefault.jpg' },
  { id: 'hgoFgJcCIjw', title: 'Liberándote de la Adicción Digital', url: 'https://www.youtube.com/watch?v=hgoFgJcCIjw', language: 'es', thumbnail: 'https://img.youtube.com/vi/hgoFgJcCIjw/hqdefault.jpg' },
  { id: '6TtUdZ-37S0', title: 'Reconstruyendo tu Cerebro Después del Porno', url: 'https://www.youtube.com/watch?v=6TtUdZ-37S0', language: 'es', thumbnail: 'https://img.youtube.com/vi/6TtUdZ-37S0/hqdefault.jpg' },
  { id: 'AUegCwu0-9c', title: 'El Desafío del Reset de Dopamina', url: 'https://www.youtube.com/watch?v=AUegCwu0-9c', language: 'es', thumbnail: 'https://img.youtube.com/vi/AUegCwu0-9c/hqdefault.jpg' },
];

export const youtubeShortsEs: MediaItem[] = [
  { id: 'W37lpqmpalw', title: '3 Razones para Dejar el Porno', url: 'https://www.youtube.com/shorts/W37lpqmpalw', language: 'es', thumbnail: 'https://img.youtube.com/vi/W37lpqmpalw/hqdefault.jpg' },
  { id: 'w9cd3-Q2zwM', title: 'Cómo Romper el Ciclo de Adicción', url: 'https://www.youtube.com/watch?v=w9cd3-Q2zwM', language: 'es', thumbnail: 'https://img.youtube.com/vi/w9cd3-Q2zwM/hqdefault.jpg' },
  { id: 'TzxvnZ7Nk1A', title: 'El Impacto del Porno en tu Cerebro', url: 'https://www.youtube.com/shorts/TzxvnZ7Nk1A', language: 'es', thumbnail: 'https://img.youtube.com/vi/TzxvnZ7Nk1A/hqdefault.jpg' },
  { id: 'dy3MCpE1tIo', title: 'Beneficios de 30 Días Sin Porno', url: 'https://www.youtube.com/shorts/dy3MCpE1tIo', language: 'es', thumbnail: 'https://img.youtube.com/vi/dy3MCpE1tIo/hqdefault.jpg' },
  { id: 'FXsDu-MfX5w', title: 'Técnicas de Respiración para Controlar Urgencias', url: 'https://www.youtube.com/watch?v=FXsDu-MfX5w', language: 'es', thumbnail: 'https://img.youtube.com/vi/FXsDu-MfX5w/hqdefault.jpg' },
  { id: '_SCGjjyjKD8', title: 'Mi Historia de Recuperación', url: 'https://www.youtube.com/shorts/_SCGjjyjKD8', language: 'es', thumbnail: 'https://img.youtube.com/vi/_SCGjjyjKD8/hqdefault.jpg' },
];

export const youtubeShortsEn: MediaItem[] = [
  { id: 'n2MVLyCWiA4', title: '3 Reasons to Quit Porn', url: 'https://www.youtube.com/shorts/n2MVLyCWiA4', language: 'en', thumbnail: 'https://img.youtube.com/vi/n2MVLyCWiA4/hqdefault.jpg' },
  { id: 'dYgxv_VNbVs', title: 'How to Break the Addiction Cycle', url: 'https://www.youtube.com/shorts/dYgxv_VNbVs', language: 'en', thumbnail: 'https://img.youtube.com/vi/dYgxv_VNbVs/hqdefault.jpg' },
  { id: 'cgetarnI5_k', title: 'Porn Impact on Your Brain', url: 'https://www.youtube.com/shorts/cgetarnI5_k', language: 'en', thumbnail: 'https://img.youtube.com/vi/cgetarnI5_k/hqdefault.jpg' },
  { id: 'Q_R00o3CWos', title: 'Benefits of 30 Days Without Porn', url: 'https://www.youtube.com/shorts/Q_R00o3CWos', language: 'en', thumbnail: 'https://img.youtube.com/vi/Q_R00o3CWos/hqdefault.jpg' },
  { id: '5JmteZIWBy4', title: 'Breathing Techniques for Urge Control', url: 'https://www.youtube.com/shorts/5JmteZIWBy4', language: 'en', thumbnail: 'https://img.youtube.com/vi/5JmteZIWBy4/hqdefault.jpg' },
  { id: '0GtIyZnqngA', title: 'My Recovery Story', url: 'https://www.youtube.com/shorts/0GtIyZnqngA', language: 'en', thumbnail: 'https://img.youtube.com/vi/0GtIyZnqngA/hqdefault.jpg' },
  { id: 'KNf4Vot9bpU', title: 'Dopamine Detox Explained', url: 'https://www.youtube.com/shorts/KNf4Vot9bpU', language: 'en', thumbnail: 'https://img.youtube.com/vi/KNf4Vot9bpU/hqdefault.jpg' },
  { id: '4euQuywDYnk', title: 'Building Healthy Habits', url: 'https://www.youtube.com/shorts/4euQuywDYnk', language: 'en', thumbnail: 'https://img.youtube.com/vi/4euQuywDYnk/hqdefault.jpg' },
  { id: 'b23DXCzfzNY', title: 'The Real Cost of Porn Addiction', url: 'https://www.youtube.com/shorts/b23DXCzfzNY', language: 'en', thumbnail: 'https://img.youtube.com/vi/b23DXCzfzNY/hqdefault.jpg' },
];

export const spotifyPodcastsEs: MediaItem[] = [
  { 
    id: 'la-ducha-fria', 
    title: 'Los efectos de la pornografía en tu cerebro - La Ducha Fría', 
    deepLink: 'spotify:episode:4OB9u14Y71kwt2iAQudfox', 
    webLink: 'https://open.spotify.com/episode/4OB9u14Y71kwt2iAQudfox?si=pixZMmPTRSW1idGN6XXudg',
    thumbnail: require('../assets/images/spotify/ab67656300005f1f37cfbff76ecba42ac4a6b253.jpg')
  },
  { 
    id: 'porno-y-satisfacción-sexual', 
    title: 'Porno y Satisfacción Sexual', 
    deepLink: 'spotify:episode:1nKHuu26mtHdgAW0hbbJHu', 
    webLink: 'https://open.spotify.com/episode/1nKHuu26mtHdgAW0hbbJHu?si=B4eEQLpFTpmP_iwxEM6TyQ',
    thumbnail: require('../assets/images/spotify/ab67656300005f1faa64940df080b7821dc0b9ca.jpg')
  },
  { 
    id: 'por-que-la-pornografia-es-mala', 
    title: '¿Por qué la pornografía es mala?', 
    deepLink: 'spotify:episode:2evPbqwEuDEiQWdjU058WR', 
    webLink: 'https://open.spotify.com/episode/2evPbqwEuDEiQWdjU058WR?si=NQf0Dn5_QqCMxK0Rtg5R5Q',
    thumbnail: require('../assets/images/spotify/ab67656300005f1f3f0fd46ef4e1c87eac0e0fe9.jpg')
  },
  { 
    id: 'los-secretos-ocultos-de-la-pornografia', 
    title: 'Los secretos ocultos de la pornografía', 
    deepLink: 'spotify:episode:2q2gbscGbR1fZVZdObdx2J', 
    webLink: 'https://open.spotify.com/episode/2q2gbscGbR1fZVZdObdx2J?si=NN_TXuUiRnG5V9Lkb2U8_w',
    thumbnail: require('../assets/images/spotify/ab67656300005f1f4a011dd1dc6911d8f47f4324.jpg')
  },
];

export const spotifyPodcastsEn: MediaItem[] = [
  { 
    id: 'five-unexpected-ways-she-is-impacted-by-pornography-addiction', 
    title: 'Five Unexpected Ways She Is Impacted by Pornography Addiction', 
    deepLink: 'spotify:episode:1r7lTz88xg0JCh6W9eO28H', 
    webLink: 'https://open.spotify.com/episode/1r7lTz88xg0JCh6W9eO28H?si=XY0LMQn4SvGsbZYnaoW9QQ',
    thumbnail: 'https://developer.spotify.com/images/brand-assets/spotify-icon-green.png' 
  },
];



export const pdfPapers: MediaItem[] = [
  { 
    id: 'mdpi-2076-328X-6-3-17', 
    title: 'Sexual Behavior and Internet Pornography (2016)', 
    url: 'https://www.mdpi.com/2076-328X/6/3/17/pdf',
    isPdf: true,
    pdfColor: '#4ADE80',
    pdfIcon: 'file-document-outline'
  },
  { 
    id: 'mdpi-2076-328X-5-3-388', 
    title: 'Behavioral Addiction Research (2015)', 
    url: 'https://www.mdpi.com/2076-328X/5/3/388/pdf',
    isPdf: true,
    pdfColor: '#6C63FF',
    pdfIcon: 'chart-line'
  },
  { 
    id: 'ftnd-softcore-rape-culture', 
    title: 'Softcore Porn and Rape Culture Acceptance', 
    url: 'https://fightthenewdrug.org/research-finds-softcore-porn-leads-to-greater-acceptance-of-rape-culture/',
    isPdf: true,
    pdfColor: '#FF6B6B',
    pdfIcon: 'shield-alert'
  },
];


