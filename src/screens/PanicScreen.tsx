import React, { useEffect, useRef, useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Dimensions, 
  StatusBar, 
  Animated,
  Easing,
  Vibration
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import MaskedView from '@react-native-masked-view/masked-view';
import { colors, spacing, typography, radius } from '../theme/tokens';

const { width, height } = Dimensions.get('window');

interface PanicScreenProps {
  onClose: () => void;
  onTranquil: () => void;
  onRelapse: () => void;
  currentDays: number;
  motivationalReasons: string[];
  showPanicScreen: boolean;
}

export default function PanicScreen({ 
  onClose, 
  onTranquil, 
  onRelapse, 
  currentDays, 
  motivationalReasons,
  showPanicScreen 
}: PanicScreenProps) {
  const [permission, requestPermission] = useCameraPermissions();
  const [isTyping, setIsTyping] = useState(false);
  const [currentMessage, setCurrentMessage] = useState('');
  const [displayedText, setDisplayedText] = useState('');
  const [currentReason, setCurrentReason] = useState('');
  const [displayedReason, setDisplayedReason] = useState('');
  const [isTypingReason, setIsTypingReason] = useState(false);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const messageIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const reasonIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const flashAnim = useRef(new Animated.Value(1)).current;

  // Mensajes adaptados por fase
  const getPhaseMessages = (days: number) => {
    if (days < 8) {
      return [
        "¿En serio vas a recaer?",
        "¿Después de solo unos días?",
        "¿Vas a tirar todo por la borda?",
        "¿No vales más que esto?",
        "¿Vas a rendirte tan fácil?",
        "¿Eres tan débil mentalmente?",
        "¿Vas a arruinar tu progreso?",
        "¿No tienes fuerza de voluntad?"
      ];
    } else if (days < 16) {
      return [
        "¿En serio vas a recaer?",
        "¿Después de haber llegado tan lejos?",
        "¿Vas a desperdiciar tu esfuerzo?",
        "¿No ves el progreso que has hecho?",
        "¿Vas a volver al punto de partida?",
        "¿Eres tan cobarde?",
        "¿Vas a traicionar tu futuro?",
        "¿No tienes dignidad?"
      ];
    } else if (days < 31) {
      return [
        "¿En serio vas a recaer?",
        "¿Después de semanas de lucha?",
        "¿Vas a destruir tu transformación?",
        "¿No valoras tu evolución?",
        "¿Vas a sabotear tu éxito?",
        "¿Eres tan egoísta?",
        "¿Vas a defraudar a tu mejor yo?",
        "¿No tienes respeto por ti mismo?"
      ];
    } else {
      return [
        "¿En serio vas a recaer?",
        "¿Después de un mes de victoria?",
        "¿Vas a arruinar tu maestría?",
        "¿No aprecias tu fortaleza?",
        "¿Vas a traicionar tu excelencia?",
        "¿Eres tan ingrato?",
        "¿Vas a deshonrar tu logro?",
        "¿No tienes orgullo?"
      ];
    }
  };

  const phaseMessages = getPhaseMessages(currentDays);

  // Función de efecto visual + vibración
  const triggerVisualFeedback = () => {
    // Efecto de parpadeo rápido
    Animated.sequence([
      Animated.timing(flashAnim, {
        toValue: 0.2,
        duration: 30,
        useNativeDriver: true,
      }),
      Animated.timing(flashAnim, {
        toValue: 1,
        duration: 30,
        useNativeDriver: true,
      }),
      Animated.timing(flashAnim, {
        toValue: 0.4,
        duration: 20,
        useNativeDriver: true,
      }),
      Animated.timing(flashAnim, {
        toValue: 1,
        duration: 20,
        useNativeDriver: true,
      })
    ]).start();
    
    // Vibración (funcionará en la app compilada)
    try {
      Vibration.vibrate(50);
    } catch (error) {
      // Silenciar error si no funciona en Expo Go
    }
  };

  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, [permission, requestPermission]);

  // Limpiar intervalos al desmontar el componente
  useEffect(() => {
    return () => {
      console.log('🧹 Limpiando intervalos de PanicScreen...');
      if (messageIntervalRef.current) {
        clearInterval(messageIntervalRef.current);
        messageIntervalRef.current = null;
      }
      if (reasonIntervalRef.current) {
        clearInterval(reasonIntervalRef.current);
        reasonIntervalRef.current = null;
      }
    };
  }, []);

  // Limpiar intervalos cuando se cierra la pantalla
  useEffect(() => {
    if (!showPanicScreen) {
      console.log('🧹 Cerrando PanicScreen, limpiando intervalos...');
      if (messageIntervalRef.current) {
        clearInterval(messageIntervalRef.current);
        messageIntervalRef.current = null;
      }
      if (reasonIntervalRef.current) {
        clearInterval(reasonIntervalRef.current);
        reasonIntervalRef.current = null;
      }
    }
  }, [showPanicScreen]);

  useEffect(() => {
    // Animación de entrada
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      })
    ]).start();

    // Iniciar mensajes después de un breve delay
    setTimeout(() => {
      console.log('Iniciando ciclo de mensajes...');
      startMessageCycle();
    }, 1000);
  }, []);

  const startMessageCycle = () => {
    const randomMessage = phaseMessages[Math.floor(Math.random() * phaseMessages.length)];
    console.log('Mensaje seleccionado:', randomMessage);
    setCurrentMessage(randomMessage);
    animateText(randomMessage, () => {
      // Después de mostrar el mensaje, mostrar una razón motivacional
      setTimeout(() => {
        const randomReason = motivationalReasons[Math.floor(Math.random() * motivationalReasons.length)];
        console.log('Razón seleccionada:', randomReason);
        setCurrentReason(randomReason);
        animateReason(randomReason, () => {
          // Después de mostrar la razón, continuar con el ciclo
          setTimeout(() => {
            startMessageCycle();
          }, 2000);
        });
      }, 1500);
    });
  };

  const animateText = (text: string, onComplete: () => void) => {
    console.log('Animando texto:', text);
    setIsTyping(true);
    setDisplayedText('');
    let currentIndex = 0;
    
    // Limpiar intervalo anterior si existe
    if (messageIntervalRef.current) {
      clearInterval(messageIntervalRef.current);
    }
    
    messageIntervalRef.current = setInterval(() => {
      if (currentIndex < text.length) {
        setDisplayedText(text.substring(0, currentIndex + 1));
        // Efecto visual por letra (en lugar de vibración)
        triggerVisualFeedback();
        currentIndex++;
      } else {
        setIsTyping(false);
        if (messageIntervalRef.current) {
          clearInterval(messageIntervalRef.current);
          messageIntervalRef.current = null;
        }
        onComplete();
      }
    }, 80); // Velocidad más lenta que en Home
  };

  const animateReason = (text: string, onComplete: () => void) => {
    setIsTypingReason(true);
    setDisplayedReason('');
    let currentIndex = 0;
    
    // Limpiar intervalo anterior si existe
    if (reasonIntervalRef.current) {
      clearInterval(reasonIntervalRef.current);
    }
    
    reasonIntervalRef.current = setInterval(() => {
      if (currentIndex < text.length) {
        setDisplayedReason(text.substring(0, currentIndex + 1));
        // Efecto visual por letra (en lugar de vibración)
        triggerVisualFeedback();
        currentIndex++;
      } else {
        setIsTypingReason(false);
        if (reasonIntervalRef.current) {
          clearInterval(reasonIntervalRef.current);
          reasonIntervalRef.current = null;
        }
        onComplete();
      }
    }, 80);
  };

  // Animación de pulso para los botones
  useEffect(() => {
    const pulse = () => {
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        })
      ]).start(() => pulse());
    };
    pulse();
  }, []);

  if (!permission) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Solicitando permisos de cámara...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>No se pudo acceder a la cámara</Text>
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={styles.closeButtonText}>Cerrar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <Animated.View style={[styles.container, { opacity: flashAnim }]}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      
      {/* Cámara frontal */}
      <CameraView
        style={styles.camera}
        facing="front"
      />

      {/* Overlay oscuro con gradiente */}
      <LinearGradient
        colors={['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.7)', 'rgba(0,0,0,0.9)']}
        style={styles.overlay}
      />

      {/* Botón de cerrar */}
      <TouchableOpacity style={styles.closeButton} onPress={onClose}>
        <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
      </TouchableOpacity>

      {/* Mensajes superiores */}
      <Animated.View 
        style={[
          styles.messageContainer,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }]
          }
        ]}
      >
        <Animated.Text style={[styles.mainMessage, { opacity: flashAnim }]}>
          {displayedText || 'Cargando mensaje...'}
          {isTyping && <Text style={styles.cursor}>|</Text>}
        </Animated.Text>
      </Animated.View>

      {/* Mensajes de motivación */}
      <Animated.View 
        style={[
          styles.reasonContainer,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }]
          }
        ]}
      >
        <Animated.Text style={[styles.reasonText, { opacity: flashAnim }]}>
          <Text style={styles.reasonPrefix}>Iba a dejar el porno porque </Text>
          <Text style={styles.reasonTextWhite}>
            {`${displayedReason || '...'}${isTypingReason ? '|' : ''}`}
          </Text>
        </Animated.Text>
      </Animated.View>

      {/* Botones de acción */}
      <View style={styles.buttonContainer}>
        <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
          <TouchableOpacity 
            style={styles.tranquilButton} 
            onPress={() => {
              triggerVisualFeedback();
              // Vibración adicional para botón
              try {
                Vibration.vibrate(200);
              } catch (error) {
                // Silenciar error si no funciona en Expo Go
              }
              onTranquil();
            }}
          >
            <MaterialCommunityIcons name="check-circle" size={24} color="#000" />
            <Text style={styles.tranquilButtonText}>Estoy tranquilo y se me ha ido el impulso</Text>
          </TouchableOpacity>
        </Animated.View>

        <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
          <TouchableOpacity 
            style={styles.relapseButton} 
            onPress={() => {
              triggerVisualFeedback();
              // Vibración adicional para botón
              try {
                Vibration.vibrate(200);
              } catch (error) {
                // Silenciar error si no funciona en Expo Go
              }
              onRelapse();
            }}
          >
            <MaterialCommunityIcons name="alert-circle" size={24} color="#ff4444" />
            <Text style={styles.relapseButtonText}>He recaído</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>

      {/* Efectos visuales */}
      <View style={styles.visualEffects}>
        <Animated.View 
          style={[
            styles.pulseCircle,
            {
              opacity: fadeAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 0.1]
              })
            }
          ]}
        />
        <Animated.View 
          style={[
            styles.pulseCircle2,
            {
              opacity: fadeAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [0, 0.05]
              })
            }
          ]}
        />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  closeButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  messageContainer: {
    position: 'absolute',
    top: 120,
    left: 20,
    right: 20,
    alignItems: 'center',
    zIndex: 5,
  },
  mainMessage: {
    fontSize: 24,
    color: '#fff',
    fontFamily: typography.fontBold,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  reasonContainer: {
    position: 'absolute',
    top: 180,
    left: 20,
    right: 20,
    alignItems: 'center',
    zIndex: 5,
  },
  reasonText: {
    fontSize: 18,
    fontFamily: typography.fontMedium,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  reasonPrefix: {
    color: '#fff',
  },
  reasonGradient: {
    color: '#ff6b6b',
  },
  reasonTextWhite: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  cursor: {
    color: '#fff',
    fontSize: 24,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 50,
    left: 20,
    right: 20,
    zIndex: 5,
  },
  tranquilButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: radius.full,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  tranquilButtonText: {
    fontSize: 16,
    color: '#000',
    fontFamily: typography.fontSemiBold,
    marginLeft: 8,
  },
  relapseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderWidth: 2,
    borderColor: '#ff4444',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: radius.full,
    shadowColor: '#ff4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  relapseButtonText: {
    fontSize: 16,
    color: '#ff4444',
    fontFamily: typography.fontSemiBold,
    marginLeft: 8,
  },
  visualEffects: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
  },
  pulseCircle: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#ff4444',
    transform: [{ translateX: -100 }, { translateY: -100 }],
  },
  pulseCircle2: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: '#ff6b6b',
    transform: [{ translateX: -150 }, { translateY: -150 }],
  },
  loadingText: {
    fontSize: 18,
    color: '#fff',
    textAlign: 'center',
    marginTop: 100,
  },
  errorText: {
    fontSize: 18,
    color: '#ff4444',
    textAlign: 'center',
    marginTop: 100,
  },
  closeButtonText: {
    fontSize: 16,
    color: '#fff',
    fontFamily: typography.fontSemiBold,
  },
});

function GradientText({ text, textStyle }: { text: string; textStyle: any }) {
  return (
    <MaskedView maskElement={<Text style={[textStyle, { backgroundColor: 'transparent' }]}>{text}</Text>}>
      <LinearGradient colors={["#257876", "#4ADE80", "#FFFFFF"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
        <Text style={[textStyle, { opacity: 0 }]}> {text} </Text>
      </LinearGradient>
    </MaskedView>
  );
}
