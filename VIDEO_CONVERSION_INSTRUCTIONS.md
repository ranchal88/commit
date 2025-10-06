# Instrucciones para Convertir Videos de Meditación

## Estado Actual
- ✅ **Código funcionando** con imágenes de fondo temporales
- ⏳ **Pendiente**: Convertir archivos `.mlt` a `.mp4`

## Pasos para Convertir los Videos

### 1. Exportar desde Shotcut
Para cada archivo `.mlt`:

1. **Abrir en Shotcut**:
   - `sunset.mlt`
   - `house.mlt` 
   - `river.mlt`
   - `beach.mlt`

2. **Exportar como MP4**:
   - File → Export → Video
   - Formato: MP4
   - Codec: H.264
   - Resolución: 720x480 (o 640x360 para menor peso)
   - Bitrate: 1000 kbps
   - Duración: 30-60 segundos máximo

### 2. Renombrar Archivos
Renombrar los archivos exportados:
```
src/assets/meditar/
├── sunset.mp4
├── house.mp4
├── river.mp4
└── beach.mp4
```

### 3. Actualizar el Código
Una vez que tengas los archivos MP4, actualizar `src/screens/MeditationData.ts`:

```typescript
export const meditationVideos: MeditationVideo[] = [
  {
    id: 'sunset',
    title: 'Atardecer',
    description: 'Relájate con la calma del atardecer',
    videoPath: require('../assets/meditar/sunset.mp4'),
    audioPath: require('../assets/meditar/sunset.mp4'),
    duration: 60,
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
    color: '#FF6B6B',
    icon: 'weather-sunset'
  },
  // ... otros videos
];
```

### 4. Restaurar Funcionalidad de Video
En `src/screens/Meditation.tsx`, cambiar:

```typescript
// Cambiar esto:
import { ImageBackground } from 'react-native';

// Por esto:
import { Video, ResizeMode } from 'expo-av';

// Y restaurar el componente Video:
<Video
  ref={videoRef}
  source={selectedVideo.videoPath}
  style={meditationStyles.video}
  resizeMode={ResizeMode.COVER}
  shouldPlay={isPlaying}
  isLooping={true}
  onPlaybackStatusUpdate={(status) => {
    if (status.isLoaded && status.didJustFinish) {
      handleVideoEnd();
    }
  }}
/>
```

## Configuración Recomendada para Exportación

### Shotcut Settings:
- **Resolution**: 720x480
- **Frame Rate**: 25-30 fps
- **Bitrate**: 1000 kbps
- **Duration**: 30-60 segundos
- **Audio**: 128 kbps AAC

### Tamaño Esperado:
- **Antes**: ~200-500MB por archivo
- **Después**: ~1-2MB por archivo
- **Reducción**: 99%+ menos espacio

## Estado Actual de la App

La aplicación funciona perfectamente con:
- ✅ **Imágenes de fondo** de Unsplash
- ✅ **Mensajes de meditación** funcionando
- ✅ **Selección de ambientes** funcionando
- ✅ **Navegación** funcionando
- ✅ **Controles** funcionando

Solo falta reemplazar las imágenes por los videos MP4 cuando los tengas listos.

## Notas Importantes

1. **Duración**: Los videos se reproducen en loop, 30-60 segundos es suficiente
2. **Calidad**: 720x480 es perfecto para móviles
3. **Peso**: Mantén cada video bajo 2MB
4. **Audio**: Incluye el audio relajante en cada video
5. **Formato**: Solo MP4 es compatible con React Native

¡La funcionalidad está lista, solo necesitas los videos optimizados!

