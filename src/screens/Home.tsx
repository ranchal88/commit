import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, StatusBar, Dimensions, Animated, Easing, Vibration, ScrollView, Alert, Share } from 'react-native';
import Svg, { Circle, Defs, LinearGradient as SvgLinearGradient, RadialGradient, Stop } from 'react-native-svg';
import { useNavigation } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import MaskedView from '@react-native-masked-view/masked-view';
import { LinearGradient } from 'expo-linear-gradient';
import ViewShot from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';
import { colors, spacing, typography, radius, shadows } from '../theme/tokens';
import { homeStyles, streakStyles, statsStyles, chatStyles, panicStyles } from './styles/Home.styles';
import MilestoneImageGenerator from '../components/MilestoneImageGenerator';
import PanicScreen from './PanicScreen';

type StreakStats = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

export default function Home() {
  // MOCKS - sustituir por datos reales más adelante
  const mockStartTimestamp = useMemo(() => Date.now() - 1000 * 60 * 60 * 24 * 45 - 1000 * 60 * 42, []); // ~45 días y 42 min
  const mockBestStreakDays = 10; // mejor racha histórica
  const [temptationsThisWeek, setTemptationsThisWeek] = useState<number>(3);
  const [panicCountThisWeek, setPanicCountThisWeek] = useState<number>(2);
  const [weekSentiment, setWeekSentiment] = useState<'happy' | 'neutral' | 'sad'>('neutral'); // Mock para el sentimiento semanal
  const [message, setMessage] = useState('');
  const [streak, setStreak] = useState<StreakStats>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  
  // Razones motivacionales
  const motivationalReasons = [
    "quiero ser la mejor versión de mí mismo",
    "merezco relaciones más profundas y auténticas",
    "quiero recuperar mi tiempo y energía",
    "busco una vida más plena y satisfactoria",
    "quiero mejorar mi autoestima y confianza",
    "busco conexiones más reales con las personas",
    "quiero liberarme de esta dependencia",
    "merezco una vida más saludable y equilibrada"
  ];
  
  const [currentReason, setCurrentReason] = useState('');
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  // Configuración de los rombos/milestones
  const milestones = [
    { day: 8, name: "Primeros Pasos", phase: "Superación inicial" },
    { day: 16, name: "Estabilización", phase: "Consolidación de hábitos" },
    { day: 24, name: "Fortaleza Mental", phase: "Resistencia desarrollada" },
    { day: 31, name: "Un Mes de Victoria", phase: "Hito psicológico importante" },
    { day: 39, name: "Transformación", phase: "Cambios neurológicos evidentes" },
    { day: 47, name: "Dominio", phase: "Control total de impulsos" },
    { day: 56, name: "Maestría", phase: "Nueva identidad consolidada" },
    { day: 65, name: "Excelencia", phase: "Estado de plenitud" },
    { day: 75, name: "Liberación Completa", phase: "Meta alcanzada" }
  ];
  
  const [selectedMilestone, setSelectedMilestone] = useState<number | null>(null);
  const [showPanicScreen, setShowPanicScreen] = useState(false);
  const navigation = useNavigation<any>();
  const { width } = Dimensions.get('window');
  const CIRCLE_SIZE = 240;
  const STROKE_WIDTH = 12;
  const RADIUS = (CIRCLE_SIZE - STROKE_WIDTH) / 2;
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
  const AnimatedCircle = Animated.createAnimatedComponent(Circle);
  const viewShotRef = useRef<ViewShot>(null);

  // Animaciones de entrada
  const aHeader = useRef(new Animated.Value(0)).current;
  const aStreak = useRef(new Animated.Value(0)).current;
  const aWeek = useRef(new Animated.Value(0)).current;
  const aChat = useRef(new Animated.Value(0)).current;
  const aPanic = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const dayScale = useRef(new Animated.Value(1)).current;
  const fabScale = useRef(new Animated.Value(1)).current;

  type ChatMessage = { id: string; role: 'assistant' | 'user'; text: string };
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  useEffect(() => {
    const tick = () => {
      const diffMs = Date.now() - mockStartTimestamp;
      const totalSeconds = Math.max(0, Math.floor(diffMs / 1000));
      const days = Math.floor(totalSeconds / (24 * 3600));
      const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;
      setStreak({ days, hours, minutes, seconds });
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [mockStartTimestamp]);

  // Animaciones de entrada en cascada
  useEffect(() => {
    Animated.stagger(100, [aHeader, aStreak, aWeek, aChat, aPanic].map(v =>
      Animated.timing(v, { toValue: 1, duration: 450, easing: Easing.out(Easing.cubic), useNativeDriver: true })
    )).start();
  }, [aHeader, aStreak, aWeek, aChat, aPanic]);

  // Progreso hacia 75 días
  const progressTarget = useMemo(() => {
    const fractionalDays = streak.days + streak.hours / 24 + streak.minutes / (24 * 60) + streak.seconds / (24 * 3600);
    return Math.min(1, fractionalDays / 75);
  }, [streak]);

  // Eliminado: color dinámico - ahora usaremos gradiente fijo

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: progressTarget,
      duration: 600,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [progressTarget, progressAnim]);

  // Microinteracción: cuando aumentan los días, pequeño bounce
  const prevDaysRef = useRef<number>(streak.days);
  useEffect(() => {
    if (streak.days > prevDaysRef.current) {
      Animated.sequence([
        Animated.timing(dayScale, { toValue: 1.06, duration: 140, useNativeDriver: true }),
        Animated.timing(dayScale, { toValue: 1, duration: 140, easing: Easing.out(Easing.quad), useNativeDriver: true }),
      ]).start();
      prevDaysRef.current = streak.days;
    }
  }, [streak.days, dayScale]);

  const isBest = streak.days >= mockBestStreakDays;

  const handleSend = () => {
    if (!message.trim()) return;
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: 'user', text: message.trim() };
    setMessages(prev => [...prev, userMsg]);
    setMessage('');
    // Mock de respuesta breve
    setTimeout(() => {
      const reply: ChatMessage = { id: `a-${Date.now()}`, role: 'assistant', text: 'Entiendo. Probemos 2 ciclos de respiración 4–4.' };
      setMessages(prev => [...prev, reply]);
    }, 600);
  };

  const onPanicPressIn = () => {
    // Efecto visual + vibración
    Animated.spring(fabScale, { toValue: 0.96, useNativeDriver: true, speed: 20, bounciness: 6 }).start();
    
    // Vibración (funcionará en la app compilada)
    try {
      Vibration.vibrate(100);
    } catch (error) {
      // Silenciar error si no funciona en Expo Go
    }
  };
  const onPanicPressOut = () => {
    Animated.spring(fabScale, { toValue: 1, useNativeDriver: true, speed: 20, bounciness: 6 }).start();
    setShowPanicScreen(true);
  };

  const handlePanicClose = () => {
    setShowPanicScreen(false);
  };

  const handleTranquil = () => {
    setShowPanicScreen(false);
    // El usuario está tranquilo, no hacer nada más
  };

  const handleRelapse = () => {
    setShowPanicScreen(false);
    // Resetear los días a 0
    // Aquí deberías implementar la lógica para resetear el estado
    Alert.alert(
      'Recaída registrada',
      'Tu progreso ha sido reiniciado. No te desanimes, puedes empezar de nuevo.',
      [{ text: 'Entendido', onPress: () => {} }]
    );
  };

  // Función para seleccionar una razón aleatoria
  const selectRandomReason = () => {
    const randomIndex = Math.floor(Math.random() * motivationalReasons.length);
    return motivationalReasons[randomIndex];
  };

  // Función para animar el texto letra por letra
  const animateText = (text: string) => {
    setIsTyping(true);
    setDisplayedText('');
    let currentIndex = 0;
    
    const typeInterval = setInterval(() => {
      if (currentIndex < text.length) {
        setDisplayedText(text.substring(0, currentIndex + 1));
        currentIndex++;
      } else {
        setIsTyping(false);
        clearInterval(typeInterval);
      }
    }, 50); // Velocidad de escritura
  };

  // Función para cambiar la frase al tocar el cartel
  const handleCartelPress = () => {
    const newReason = selectRandomReason();
    setCurrentReason(newReason);
    animateText(newReason);
  };

  // Inicializar con una razón al cargar la app
  useEffect(() => {
    const initialReason = selectRandomReason();
    setCurrentReason(initialReason);
    animateText(initialReason);
  }, []);

  // Función para calcular la posición de cada rombo en el círculo
  const getMilestonePosition = (day: number) => {
    const progress = day / 75; // Progreso hacia los 75 días
    const angle = (progress * 360) - 90; // -90 para empezar desde arriba
    const radians = (angle * Math.PI) / 180;
    
    // Los rombos van exactamente sobre la barra de progreso (en el radio del círculo)
    const x = CIRCLE_SIZE / 2 + RADIUS * Math.cos(radians);
    const y = CIRCLE_SIZE / 2 + RADIUS * Math.sin(radians);
    
    return { x, y, angle };
  };

  // Función para manejar el toque en un rombo
  const handleMilestonePress = (day: number) => {
    if (streak.days >= day) {
      setSelectedMilestone(day);
    } else {
      Alert.alert(
        'Bloqueado', 
        `Se desbloquea a los ${day} días sin ver porno`
      );
    }
  };

  // Función para cerrar el overlay
  const closeMilestoneOverlay = () => {
    setSelectedMilestone(null);
  };

  // Función para compartir el milestone con imagen
  const shareMilestone = async (milestone: any) => {
    try {
      // Obtener los datos de la fase
      const phaseTexts = {
        8: {
          title: "Primeros Pasos",
          description: "Tu cerebro está comenzando a reconfigurar sus circuitos de recompensa. Los primeros días son cruciales para establecer nuevas conexiones neuronales.",
          color: ["#4ADE80", "#22C55E"] as [string, string]
        },
        16: {
          title: "Estabilización",
          description: "Las regiones prefrontales de tu cerebro están fortaleciéndose. Has superado el período más difícil y ahora experimentas mayor control cognitivo.",
          color: ["#3B82F6", "#1D4ED8"] as [string, string]
        },
        24: {
          title: "Fortaleza Mental",
          description: "Los niveles de dopamina natural se han normalizado. Tu sistema de recompensa endógeno está funcionando correctamente.",
          color: ["#8B5CF6", "#7C3AED"] as [string, string]
        },
        31: {
          title: "Un Mes de Victoria",
          description: "Hito psicológico crucial alcanzado. Los estudios muestran que 30 días son suficientes para formar hábitos duraderos.",
          color: ["#F59E0B", "#D97706"] as [string, string]
        },
        39: {
          title: "Transformación",
          description: "Los cambios neurológicos son evidentes. Tu corteza prefrontal ha ganado control sobre las regiones límbicas.",
          color: ["#EF4444", "#DC2626"] as [string, string]
        },
        47: {
          title: "Dominio",
          description: "Has alcanzado un estado de control mental superior. Los circuitos de recompensa funcionan de manera óptima con estímulos naturales.",
          color: ["#06B6D4", "#0891B2"] as [string, string]
        },
        56: {
          title: "Maestría",
          description: "Tu identidad ha evolucionado hacia una versión más auténtica y plena. Los neurotransmisores funcionan en equilibrio natural.",
          color: ["#10B981", "#059669"] as [string, string]
        },
        65: {
          title: "Excelencia",
          description: "Estado de plenitud y equilibrio neuroquímico óptimo. Tu cerebro funciona con máxima eficiencia y claridad.",
          color: ["#F97316", "#EA580C"] as [string, string]
        },
        75: {
          title: "Liberación Completa",
          description: "¡Misión cumplida! Has alcanzado la meta de 75 días y transformado completamente tu vida. Tu cerebro ha sido reprogramado exitosamente.",
          color: ["#8B5CF6", "#7C3AED"] as [string, string]
        }
      };

      const phaseData = phaseTexts[milestone.day as keyof typeof phaseTexts];
      
      if (!phaseData) {
        throw new Error('Datos de fase no encontrados');
      }

      // Capturar la imagen del componente
      if (viewShotRef.current && viewShotRef.current.capture) {
        console.log('Capturando imagen del milestone...');
        const uri = await viewShotRef.current.capture();
        console.log('Imagen capturada:', uri);
        
        // Intentar compartir con expo-sharing primero
        if (await Sharing.isAvailableAsync()) {
          await Sharing.shareAsync(uri, {
            mimeType: 'image/png',
            dialogTitle: `¡He alcanzado ${milestone.day} días sin porno!`,
          });
        } else {
          // Fallback a Share nativo
          await Share.share({
            url: uri,
          });
        }
      } else {
        console.log('ViewShot ref no disponible');
        throw new Error('No se pudo capturar la imagen');
      }
    } catch (error) {
      console.error('Error al compartir milestone:', error);
      Alert.alert('Error', 'No se pudo compartir el milestone. Inténtalo de nuevo.');
    }
  };



  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={homeStyles.container}>
      <StatusBar barStyle="light-content" />
      {/* Header: logo izquierda, icono ciudad derecha → Progress */}
      <Animated.View style={[homeStyles.header, { opacity: aHeader, transform: [{ translateY: aHeader.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }] }]}>
        <Image source={require('../assets/logo.png')} style={homeStyles.logo} resizeMode="contain" />
        <View style={homeStyles.headerActions}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: '#111',
            paddingVertical: spacing.sm,
            paddingHorizontal: spacing.md,
            borderRadius: radius.full,
            ...shadows.sm,
          }}>
            <MaterialCommunityIcons name="fire" size={18} color={colors.white} style={{ marginRight: spacing.sm }} />
            <Text style={{
              fontSize: typography.sizes.md,
              color: colors.white,
              fontFamily: typography.fontMedium,
            }}>{streak.days}d</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Progress')} style={homeStyles.cityButton} accessibilityLabel="Ir a Progreso">
            <MaterialCommunityIcons name="city" size={20} color={colors.white} />
          </TouchableOpacity>
        </View>
      </Animated.View>
      <ScrollView 
        contentContainerStyle={homeStyles.scrollContent} 
        showsVerticalScrollIndicator={false}
        bounces={false}
        scrollEventThrottle={16}
        maximumZoomScale={1}
        minimumZoomScale={1}
        scrollEnabled={true}
        nestedScrollEnabled={false}
        onScroll={(event) => {
          const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
          const isAtBottom = contentOffset.y + layoutMeasurement.height >= contentSize.height - 20;
          // El scroll se limita naturalmente con bounces={false}
        }}
      >
        {/* Streak: dentro del círculo, sin solaparse */}
        <Animated.View style={[streakStyles.streakCard, { opacity: aStreak, transform: [{ translateY: aStreak.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }] }]}>
          <Text style={streakStyles.streakLabel}>Tiempo sin ver porno:</Text>
          <View style={streakStyles.circleWrapper}>
            <Svg width={CIRCLE_SIZE} height={CIRCLE_SIZE}>
                <Defs>
                  <SvgLinearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%" gradientUnits="objectBoundingBox">
                    <Stop offset="0%" stopColor="#257876" stopOpacity="1" />
                    <Stop offset="50%" stopColor="#4ADE80" stopOpacity="1" />
                    <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
                  </SvgLinearGradient>
                  
                  {/* Gradiente radial para el fondo difuminado */}
                  <RadialGradient id="innerGlow" cx="50%" cy="50%" r="60%">
                    <Stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
                    <Stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.2" />
                    <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                  </RadialGradient>
                </Defs>

              {/* Círculo de fondo difuminado */}
              <Circle
                cx={CIRCLE_SIZE / 2}
                cy={CIRCLE_SIZE / 2}
                r={RADIUS - STROKE_WIDTH/2}
                fill="url(#innerGlow)"
              />

              {/* Círculo de fondo del progreso */}
              <Circle
                cx={CIRCLE_SIZE / 2}
                cy={CIRCLE_SIZE / 2}
                r={RADIUS}
                stroke={'#FFFFFF22'}
                strokeWidth={STROKE_WIDTH}
                fill="none"
              />

              {/* Círculo animado con gradiente */}
              <AnimatedCircle
                cx={CIRCLE_SIZE / 2}
                cy={CIRCLE_SIZE / 2}
                r={RADIUS}
                stroke="url(#progressGradient)"
                strokeWidth={STROKE_WIDTH}
                strokeDasharray={`${CIRCUMFERENCE} ${CIRCUMFERENCE}`}
                strokeDashoffset={progressAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [CIRCUMFERENCE, 0],
                })}
                strokeLinecap="round"
                fill="none"
                rotation={-90}
                originX={CIRCLE_SIZE / 2}
                originY={CIRCLE_SIZE / 2}
              />

            </Svg>

            {/* Rombos de milestones - fuera del SVG para mejor interacción */}
            {milestones.map((milestone) => {
              const { x, y } = getMilestonePosition(milestone.day);
              const isUnlocked = streak.days >= milestone.day;
              
              return (
                <TouchableOpacity
                  key={milestone.day}
                  onPress={() => handleMilestonePress(milestone.day)}
                  style={{
                    position: 'absolute',
                    left: x - 8,
                    top: y - 8,
                    width: 16,
                    height: 16,
                    transform: [{ rotate: '45deg' }],
                    backgroundColor: isUnlocked ? '#FFFFFF' : '#666666',
                    borderWidth: 1,
                    borderColor: isUnlocked ? '#FFFFFF' : '#444444',
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.3,
                    shadowRadius: 3,
                    elevation: 4,
                  }}
                  activeOpacity={0.7}
                >
                  {!isUnlocked && (
                    <View style={{
                      position: 'absolute',
                      left: -2,
                      top: -2,
                      width: 8,
                      height: 8,
                      transform: [{ rotate: '-45deg' }],
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                      <MaterialCommunityIcons 
                        name="lock" 
                        size={6} 
                        color="#333" 
                      />
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}

            <View style={streakStyles.circleContent}>
              <Animated.View style={{ transform: [{ scale: dayScale }] }}>
                <GradientText text={`${streak.days} días`} textStyle={streakStyles.bigDays} />
              </Animated.View>
              <GradientText text={`${streak.hours.toString().padStart(2, '0')}h ${streak.minutes.toString().padStart(2, '0')}m ${streak.seconds.toString().padStart(2, '0')}s`} textStyle={streakStyles.hmsText} />
            </View>
          </View>

          {/* Cartel colgante motivacional */}
          <TouchableOpacity 
            style={streakStyles.cartelContainer} 
            onPress={handleCartelPress}
            activeOpacity={0.8}
          >
            <View style={streakStyles.threadHook} />
            <View style={streakStyles.cartelThread} />
            <View style={streakStyles.cartel}>
              <Text style={streakStyles.cartelTitle}>Voy a dejar el porno porque</Text>
              <GradientText 
                text={displayedText} 
                textStyle={[streakStyles.cartelReason, isTyping && streakStyles.typingCursor]} 
              />
            </View>
          </TouchableOpacity>

          <View style={streakStyles.bestRow}>
            {/* Círculo de ejercicio */}
            <TouchableOpacity 
              style={streakStyles.actionContainer} 
              activeOpacity={0.7}
              onPress={() => navigation.navigate('MiniExercise')}
            >
              <View style={streakStyles.actionCircle}>
                <MaterialCommunityIcons name="run" size={24} color="#FFF" />
              </View>
              <Text style={streakStyles.actionLabel}>Miniejercicio</Text>
            </TouchableOpacity>

            {/* Contenido central con mejor racha */}
            <View style={streakStyles.bestContent}>
              <MaterialCommunityIcons name="medal-outline" size={16} color={'#BBBBBB'} />
              <GradientText text={isBest ? `Tu mejor racha: ${streak.days} días` : `Mejor racha: ${mockBestStreakDays} días`} textStyle={streakStyles.bestNote} />
            </View>

            {/* Círculo de meditación */}
            <TouchableOpacity 
              style={streakStyles.actionContainer} 
              activeOpacity={0.7}
              onPress={() => navigation.navigate('Meditation' as never)}
            >
              <View style={streakStyles.actionCircle}>
                <MaterialCommunityIcons name="meditation" size={24} color="#FFF" />
              </View>
              <Text style={streakStyles.actionLabel}>Meditar</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Estadísticas semanales */}
        <Animated.View style={[statsStyles.weekCard, { opacity: aWeek, transform: [{ translateY: aWeek.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }] }]}>
          <Text style={statsStyles.weekTitle}>Esta semana</Text>
          <View style={statsStyles.statsRow}>
            <StatItem label="Tentaciones" value={temptationsThisWeek} small />
            <View style={statsStyles.vertDivider} />
            <StatItem label="Veces Panic" value={panicCountThisWeek} small />
            <View style={statsStyles.vertDivider} />
            <SentimentItem label="Sentimiento" />
          </View>
        </Animated.View>

        {/* Chat Commitius - Acceso Rápido */}
        <Animated.View style={[chatStyles.chatCard, { opacity: aChat, transform: [{ translateY: aChat.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }] }]}>
          <View style={chatStyles.chatMainRow}>
            {/* Avatar a la izquierda */}
            <Image source={require('../assets/avatarIAhome.png')} style={chatStyles.avatarLarge} />
            
            {/* Contenido del chat a la derecha */}
            <View style={chatStyles.chatContent}>
              <Text style={chatStyles.chatTitle}>Dr. Commitius</Text>
              
              <View style={chatStyles.chatInputRow}>
                <TextInput
                  placeholder="Habla conmigo..."
                  placeholderTextColor={colors.gray}
                  value={message}
                  onChangeText={setMessage}
                  style={chatStyles.chatInput}
                  returnKeyType="send"
                  onSubmitEditing={handleSend}
                />
                <TouchableOpacity 
                  onPress={() => {
                    if (message.trim()) {
                      navigation.navigate('Chatbot' as never, { initialMessage: message.trim() } as never);
                      setMessage(''); // Limpiar el input después de enviar
                    } else {
                      navigation.navigate('Chatbot' as never);
                    }
                  }} 
                  style={chatStyles.sendButton} 
                  accessibilityLabel="Abrir chat con Commitius"
                >
                  <Feather name="send" size={16} color="#FFF" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Animated.View>
      </ScrollView>

      {/* Panic Button rectangular fijo abajo */}
      <Animated.View style={[panicStyles.panicBar, { opacity: aPanic, transform: [{ scale: fabScale }] }]}>
        <TouchableOpacity style={panicStyles.panicRect} activeOpacity={0.9} accessibilityLabel="Botón Panic" onPressIn={onPanicPressIn} onPressOut={onPanicPressOut}>
          <Feather name="alert-octagon" size={20} color={colors.white} />
          <Text style={panicStyles.panicRectText}>PANIC</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Overlay de milestone */}
      {selectedMilestone && (
        <View style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 1000,
        }}>
          <TouchableOpacity 
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
            }} 
            onPress={closeMilestoneOverlay}
            activeOpacity={1}
          />
          <MilestoneCard 
            milestone={milestones.find(m => m.day === selectedMilestone)!}
            onClose={closeMilestoneOverlay}
            onShare={shareMilestone}
          />
        </View>
      )}

      {/* Componente oculto para generar imagen de milestone */}
      <View style={{ position: 'absolute', left: -1000, top: -1000, opacity: 0.1, pointerEvents: 'none' }}>
        <ViewShot ref={viewShotRef} options={{ format: "png", quality: 0.9 }}>
          {selectedMilestone && (
            <MilestoneImageGenerator 
              milestone={milestones.find(m => m.day === selectedMilestone)!}
              phaseData={(() => {
                const phaseTexts = {
                  8: { title: "Primeros Pasos", description: "Tu cerebro está comenzando a reconfigurar sus circuitos de recompensa. Los primeros días son cruciales para establecer nuevas conexiones neuronales.", color: ["#4ADE80", "#22C55E"] as [string, string] },
                  16: { title: "Estabilización", description: "Las regiones prefrontales de tu cerebro están fortaleciéndose. Has superado el período más difícil y ahora experimentas mayor control cognitivo.", color: ["#3B82F6", "#1D4ED8"] as [string, string] },
                  24: { title: "Fortaleza Mental", description: "Los niveles de dopamina natural se han normalizado. Tu sistema de recompensa endógeno está funcionando correctamente.", color: ["#8B5CF6", "#7C3AED"] as [string, string] },
                  31: { title: "Un Mes de Victoria", description: "Hito psicológico crucial alcanzado. Los estudios muestran que 30 días son suficientes para formar hábitos duraderos.", color: ["#F59E0B", "#D97706"] as [string, string] },
                  39: { title: "Transformación", description: "Los cambios neurológicos son evidentes. Tu corteza prefrontal ha ganado control sobre las regiones límbicas.", color: ["#EF4444", "#DC2626"] as [string, string] },
                  47: { title: "Dominio", description: "Has alcanzado un estado de control mental superior. Los circuitos de recompensa funcionan de manera óptima con estímulos naturales.", color: ["#06B6D4", "#0891B2"] as [string, string] },
                  56: { title: "Maestría", description: "Tu identidad ha evolucionado hacia una versión más auténtica y plena. Los neurotransmisores funcionan en equilibrio natural.", color: ["#10B981", "#059669"] as [string, string] },
                  65: { title: "Excelencia", description: "Estado de plenitud y equilibrio neuroquímico óptimo. Tu cerebro funciona con máxima eficiencia y claridad.", color: ["#F97316", "#EA580C"] as [string, string] },
                  75: { title: "Liberación Completa", description: "¡Misión cumplida! Has alcanzado la meta de 75 días y transformado completamente tu vida. Tu cerebro ha sido reprogramado exitosamente.", color: ["#8B5CF6", "#7C3AED"] as [string, string] }
                };
                return phaseTexts[selectedMilestone as keyof typeof phaseTexts];
              })()}
            />
          )}
        </ViewShot>
      </View>

      {/* Pantalla de Panic - Pantalla completa */}
      {showPanicScreen && (
        <View style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 9999,
        }}>
          <PanicScreen
            onClose={handlePanicClose}
            onTranquil={handleTranquil}
            onRelapse={handleRelapse}
            currentDays={streak.days}
            motivationalReasons={motivationalReasons}
            showPanicScreen={showPanicScreen}
          />
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

function GradientText({ text, textStyle }: { text: string; textStyle: any }) {
  return (
    <MaskedView maskElement={<Text style={[textStyle, { backgroundColor: 'transparent' }]}>{text}</Text>}>
      <LinearGradient colors={["#257876", "#4ADE80", "#FFFFFF"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
        <Text style={[textStyle, { opacity: 0 }]}> {text} </Text>
      </LinearGradient>
    </MaskedView>
  );
}

function TimePill({ value, unit }: { value: number; unit: string }) {
  return (
    <View style={streakStyles.pill}>
      <Text style={streakStyles.pillValue}>{value.toString().padStart(2, '0')}</Text>
      <Text style={streakStyles.pillUnit}>{unit}</Text>
    </View>
  );
}

function StatItem({ label, value, small }: { label: string; value: number; small?: boolean }) {
  return (
    <View style={statsStyles.statItem}>
      <Text style={[statsStyles.statValue, small && statsStyles.statValueSm]}>{value}</Text>
      <Text style={[statsStyles.statLabel, small && statsStyles.statLabelSm]}>{label}</Text>
    </View>
  );
}

function SentimentItem({ label }: { label: string }) {
  return (
    <View style={statsStyles.statItem}>
      <MaterialCommunityIcons name="emoticon-neutral-outline" size={32} color={colors.white} />
      <Text style={[statsStyles.statLabel, statsStyles.statLabelSm]}>{label}</Text>
    </View>
  );
}

function MilestoneCard({ milestone, onClose, onShare }: { milestone: any; onClose: () => void; onShare: (milestone: any) => void }) {
  // Textos científicos y motivacionales para cada fase
  const phaseTexts = {
    8: {
      title: "Primeros Pasos",
      description: "Tu cerebro está comenzando a reconfigurar sus circuitos de recompensa. Los primeros días son cruciales para establecer nuevas conexiones neuronales. Te sentirás más alerta y con mayor claridad mental. Los antojos iniciales son normales - tu mente está aprendiendo a vivir sin la dopamina artificial.",
      color: ["#4ADE80", "#22C55E"]
    },
    16: {
      title: "Estabilización",
      description: "Las regiones prefrontales de tu cerebro están fortaleciéndose. Has superado el período más difícil y ahora experimentas mayor control cognitivo. Tu capacidad de atención y concentración han mejorado notablemente. La ansiedad inicial ha disminuido y te sientes más estable emocionalmente.",
      color: ["#3B82F6", "#1D4ED8"]
    },
    24: {
      title: "Fortaleza Mental",
      description: "Los niveles de dopamina natural se han normalizado. Tu sistema de recompensa endógeno está funcionando correctamente. Experimentas mayor motivación intrínseca y satisfacción en actividades reales. Tu autoestima ha mejorado significativamente y te sientes más confiado en tu capacidad de control.",
      color: ["#8B5CF6", "#7C3AED"]
    },
    31: {
      title: "Un Mes de Victoria",
      description: "Hito psicológico crucial alcanzado. Los estudios muestran que 30 días son suficientes para formar hábitos duraderos. Tu cerebro ha desarrollado nuevas vías neuronales. Te sientes más enérgico, enfocado y motivado. La claridad mental es notable y tu productividad ha aumentado considerablemente.",
      color: ["#F59E0B", "#D97706"]
    },
    39: {
      title: "Transformación",
      description: "Los cambios neurológicos son evidentes. Tu corteza prefrontal ha ganado control sobre las regiones límbicas. La regulación emocional ha mejorado drásticamente. Te sientes más equilibrado, menos impulsivo y con mayor capacidad de tomar decisiones racionales. Tu bienestar general ha aumentado significativamente.",
      color: ["#EF4444", "#DC2626"]
    },
    47: {
      title: "Dominio",
      description: "Has alcanzado un estado de control mental superior. Los circuitos de recompensa funcionan de manera óptima con estímulos naturales. Tu capacidad de resistencia al estrés ha mejorado. Te sientes más creativo, motivado y satisfecho con la vida real. La dependencia psicológica ha sido superada.",
      color: ["#06B6D4", "#0891B2"]
    },
    56: {
      title: "Maestría",
      description: "Tu identidad ha evolucionado hacia una versión más auténtica y plena. Los neurotransmisores funcionan en equilibrio natural. Has desarrollado una resiliencia mental excepcional. Te sientes más conectado con tus valores y propósitos reales. La vida adquiere un nuevo significado y profundidad.",
      color: ["#10B981", "#059669"]
    },
    65: {
      title: "Excelencia",
      description: "Estado de plenitud y equilibrio neuroquímico óptimo. Tu cerebro funciona con máxima eficiencia y claridad. Has desarrollado una fortaleza mental excepcional y una profunda satisfacción vital. Te sientes completamente liberado y en control de tu vida. La transformación es completa y permanente.",
      color: ["#F97316", "#EA580C"]
    },
    75: {
      title: "Liberación Completa",
      description: "¡Misión cumplida! Has alcanzado la meta de 75 días y transformado completamente tu vida. Tu cerebro ha sido reprogramado exitosamente. Eres una nueva persona: más fuerte, más sabio, más libre. Has demostrado que puedes superar cualquier desafío. ¡Enhorabuena por esta increíble transformación!",
      color: ["#8B5CF6", "#7C3AED"]
    }
  };

  const phaseData = phaseTexts[milestone.day as keyof typeof phaseTexts];

  return (
    <Animated.View style={{
      position: 'absolute',
      top: '50%',
      left: spacing.lg,
      right: spacing.lg,
      transform: [{ translateY: -200 }],
      borderRadius: radius.xl,
      overflow: 'hidden',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.15,
      shadowRadius: 16,
      elevation: 8,
    }}>
      <LinearGradient
        colors={phaseData.color as [string, string]}
        style={{
          padding: spacing.xl,
          minHeight: 400,
        }}
      >
        <TouchableOpacity onPress={onClose} style={{
          position: 'absolute',
          top: spacing.md,
          right: spacing.md,
          width: 40,
          height: 40,
          borderRadius: 20,
          backgroundColor: 'rgba(0, 0, 0, 0.3)',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1,
        }}>
          <MaterialCommunityIcons name="close" size={24} color="#fff" />
        </TouchableOpacity>
        
        <View style={{
          flex: 1,
          alignItems: 'center',
          paddingTop: spacing.lg,
        }}>
          <Text style={{
            fontSize: typography.sizes.xxl,
            color: '#fff',
            fontFamily: typography.fontBold,
            textAlign: 'center',
            marginBottom: spacing.sm,
          }}>{phaseData.title}</Text>
          <Text style={{
            fontSize: typography.sizes.lg,
            color: '#fff',
            fontFamily: typography.fontSemiBold,
            marginBottom: spacing.xs,
          }}>Usuario</Text>
          <Text style={{
            fontSize: typography.sizes.md,
            color: 'rgba(255, 255, 255, 0.8)',
            fontFamily: typography.fontMedium,
            marginBottom: spacing.lg,
          }}>{milestone.day} días sin porno</Text>
          
          <Text style={{
            fontSize: typography.sizes.md,
            color: '#fff',
            fontFamily: typography.fontRegular,
            textAlign: 'center',
            lineHeight: 24,
            marginBottom: spacing.xl,
            paddingHorizontal: spacing.md,
          }}>{phaseData.description}</Text>
          
          <TouchableOpacity 
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              paddingVertical: spacing.md,
              paddingHorizontal: spacing.lg,
              borderRadius: radius.full,
              gap: spacing.sm,
            }}
            onPress={() => onShare(milestone)}
          >
            <MaterialCommunityIcons name="share" size={20} color="#fff" />
            <Text style={{
              fontSize: typography.sizes.md,
              color: '#fff',
              fontFamily: typography.fontSemiBold,
            }}>Compartir</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </Animated.View>
  );
}

// Los estilos han sido movidos a Home.styles.ts para mejorar la legibilidad
