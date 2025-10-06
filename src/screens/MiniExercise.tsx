import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Dimensions, StatusBar, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Audio } from 'expo-av';
import { colors, spacing, typography } from '../theme/tokens';

const { width, height } = Dimensions.get('window');

// Lista de canciones
const SONGS = [
    { id: '1', name: 'Born', file: require('../assets/music/MiniExercise/mixkit-born-620.mp3') },
    { id: '2', name: "Can't Get You Off My Mind", file: require('../assets/music/MiniExercise/mixkit-cant-get-you-off-my-mind-1210.mp3') },
    { id: '3', name: 'Deep Urban', file: require('../assets/music/MiniExercise/mixkit-deep-urban-623.mp3') },
    { id: '4', name: 'Driving Ambition', file: require('../assets/music/MiniExercise/mixkit-driving-ambition-32.mp3') },
    { id: '5', name: 'Golden Storm', file: require('../assets/music/MiniExercise/mixkit-golden-storm-470.mp3') },
    { id: '6', name: 'Hazy After Hours', file: require('../assets/music/MiniExercise/mixkit-hazy-after-hours-132.mp3') },
    { id: '7', name: 'Hip Hop 02', file: require('../assets/music/MiniExercise/mixkit-hip-hop-02-738.mp3') },
    { id: '8', name: 'Super Strong', file: require('../assets/music/MiniExercise/mixkit-super-strong-1010.mp3') },
    { id: '9', name: 'Tech House Vibes', file: require('../assets/music/MiniExercise/mixkit-tech-house-vibes-130.mp3') },
];

interface Exercise {
    id: string;
    name: string;
    type: 'aguante' | 'repeticiones';
    duration?: number; // segundos para ejercicios de aguante
    reps?: number; // repeticiones para ejercicios de repeticiones
    icon: keyof typeof MaterialCommunityIcons.glyphMap;
    instructions: string[];
}

const EXERCISES: Exercise[] = [
    // Ejercicios de aguante
    {
        id: '1',
        name: 'Plancha',
        type: 'aguante',
        duration: 60,
        icon: 'arm-flex',
        instructions: [
            'Colócate boca abajo apoyando antebrazos y pies',
            'Mantén el cuerpo recto como una tabla',
            'Contrae el abdomen y glúteos',
            'No bajes ni subas las caderas'
        ]
    },
    {
        id: '2',
        name: 'Plancha Lateral',
        type: 'aguante',
        duration: 45,
        icon: 'arm-flex-outline',
        instructions: [
            'Colócate de lado apoyando un antebrazo',
            'Mantén el cuerpo recto',
            'Eleva las caderas del suelo',
            'Mantén el equilibrio'
        ]
    },
    {
        id: '3',
        name: 'Wall Sit',
        type: 'aguante',
        duration: 60,
        icon: 'seat',
        instructions: [
            'Apoya la espalda contra la pared',
            'Baja hasta que tus rodillas formen 90°',
            'Mantén la espalda recta',
            'Brazos relajados a los lados'
        ]
    },
    // Ejercicios de repeticiones
    {
        id: '4',
        name: 'Burpees',
        type: 'repeticiones',
        reps: 15,
        icon: 'run-fast',
        instructions: [
            'De pie, agáchate y apoya las manos',
            'Lleva los pies atrás (posición plancha)',
            'Vuelve a agacharte',
            'Salta arriba con los brazos extendidos'
        ]
    },
    {
        id: '5',
        name: 'Flexiones',
        type: 'repeticiones',
        reps: 20,
        icon: 'arrow-up-down',
        instructions: [
            'Colócate en posición de plancha',
            'Manos a la anchura de los hombros',
            'Baja el pecho hacia el suelo',
            'Sube extendiendo los brazos completamente'
        ]
    },
    {
        id: '6',
        name: 'Sentadillas',
        type: 'repeticiones',
        reps: 20,
        icon: 'human-handsdown',
        instructions: [
            'Pies separados al ancho de hombros',
            'Baja como si te sentaras',
            'Rodillas alineadas con los pies',
            'Sube con fuerza de piernas'
        ]
    },
    {
        id: '7',
        name: 'Jumping Jacks',
        type: 'repeticiones',
        reps: 30,
        icon: 'human-handsup',
        instructions: [
            'De pie con pies juntos y brazos abajo',
            'Salta abriendo piernas y brazos arriba',
            'Vuelve a la posición inicial saltando',
            'Mantén un ritmo constante'
        ]
    },
    {
        id: '8',
        name: 'Mountain Climbers',
        type: 'repeticiones',
        reps: 20,
        icon: 'run',
        instructions: [
            'Posición de plancha alta',
            'Lleva una rodilla al pecho',
            'Alterna rápidamente las piernas',
            'Mantén el core contraído'
        ]
    },
    {
        id: '9',
        name: 'Fondos de Tríceps',
        type: 'repeticiones',
        reps: 15,
        icon: 'arm-flex',
        instructions: [
            'Usa una silla o banco',
            'Apoya las manos en el borde',
            'Baja flexionando los codos',
            'Sube extendiendo los brazos'
        ]
    },
    {
        id: '10',
        name: 'Rodillas al Pecho',
        type: 'repeticiones',
        reps: 20,
        icon: 'walk',
        instructions: [
            'De pie, corre en el sitio',
            'Eleva las rodillas hasta el pecho',
            'Alterna rápidamente',
            'Mantén el ritmo constante'
        ]
    }
];

export default function MiniExercise() {
    const navigation = useNavigation();
    const [exercise, setExercise] = useState<Exercise | null>(null);
    const [hasStarted, setHasStarted] = useState(false);
    const [timeLeft, setTimeLeft] = useState(0);
    const [showCelebration, setShowCelebration] = useState(false);

    // Estados del reproductor de música
    const soundRef = useRef<Audio.Sound | null>(null);
    const [currentSongIndex, setCurrentSongIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isManualOperation, setIsManualOperation] = useState(false);

    const fadeAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(0)).current;
    const confettiAnims = useRef(Array.from({ length: 20 }, () => new Animated.Value(0))).current;
    const isLoadingRef = useRef(false); // para evitar overlaps de carga
    // 1️⃣ Función para barajar canciones
    const shuffleSongs = (array: typeof SONGS) => {
        return [...array].sort(() => Math.random() - 0.5);
    };
    const [shuffledSongs, setShuffledSongs] = useState<typeof SONGS>([]);



    useEffect(() => {
        (async () => {
            await Audio.setAudioModeAsync({
                playsInSilentModeIOS: true,
                staysActiveInBackground: false,
                shouldDuckAndroid: true,
            });
        })();
    }, []);

    // Seleccionar ejercicio aleatorio al montar
    useEffect(() => {
        const randomExercise = EXERCISES[Math.floor(Math.random() * EXERCISES.length)];
        setExercise(randomExercise);
        if (randomExercise.type === 'aguante') {
            setTimeLeft(randomExercise.duration || 60);
        }

        // Animación de entrada
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 600,
                useNativeDriver: true,
            }),
            Animated.spring(scaleAnim, {
                toValue: 1,
                friction: 8,
                useNativeDriver: true,
            })
        ]).start();


    }, []);






    // Limpieza adicional al desmontar
    useEffect(() => {
        return () => {
            cleanupAudio();
        };
    }, []);

    // 1️⃣ Barajar canciones al montar
useEffect(() => {
    const shuffled = shuffleSongs(SONGS);
    setShuffledSongs(shuffled);
  
    // Escoge una canción inicial aleatoria
    const randomIndex = Math.floor(Math.random() * shuffled.length);
    setCurrentSongIndex(randomIndex);
  }, []);
  
  // 2️⃣ Reproducir cada vez que cambia currentSongIndex
  useEffect(() => {
    let isCancelled = false;
  
    (async () => {
      if (!shuffledSongs.length) return; // espera a tener canciones
      if (isLoadingRef.current) return;
      isLoadingRef.current = true;
  
      await cleanupAudio();
      await new Promise((resolve) => setTimeout(resolve, 100));
  
      if (!isCancelled) {
        await loadAndPlayMusic(currentSongIndex);
      }
  
      isLoadingRef.current = false;
    })();
  
    return () => {
      isCancelled = true;
    };
  }, [currentSongIndex, shuffledSongs]);
  
    const loadAndPlayMusic = async (index: number) => {
        try {
            console.log('🎵 Cargando canción:', shuffledSongs[index].name);



            const { sound } = await Audio.Sound.createAsync(
                shuffledSongs[index].file,
                { shouldPlay: true },
                onPlaybackStatusUpdate
            );

            soundRef.current = sound;
            setIsPlaying(true);
        } catch (error) {
            console.error('❌ Error al cargar canción:', error);
            setIsPlaying(false);
        }
    };

    // Callback de estado
    const onPlaybackStatusUpdate = (status: any) => {
        if (status.didJustFinish) {
            console.log('⏭️ Canción terminada, siguiente');
            nextSong();
        }
    };

    // Controles
    const playPause = async () => {
        const sound = soundRef.current;
        if (!sound) return;

        try {
            if (isPlaying) {
                console.log('⏸️ Pausando...');
                await sound.pauseAsync();
                setIsPlaying(false);
            } else {
                console.log('▶️ Reanudando...');
                await sound.playAsync();
                setIsPlaying(true);
            }
        } catch (error) {
            console.error('❌ Error al alternar play/pause:', error);
        }
    };

    const nextSong = () => {
        setCurrentSongIndex((prev) => (prev + 1) % shuffledSongs.length);
    };

    const previousSong = () => {
        setCurrentSongIndex((prev) => (prev - 1 + shuffledSongs.length) % shuffledSongs.length);
    };

    // Función para limpiar audio

    const cleanupAudio = async () => {
        if (soundRef.current) {
            try {
                console.log('🧹 Parando y descargando audio...');
                await soundRef.current.stopAsync();
                await soundRef.current.unloadAsync();
            } catch (error) {
                console.log('⚠️ Error limpiando audio:', error);
            }
            soundRef.current = null;
            setIsPlaying(false);
        }
    };


    // Cronómetro para ejercicios de aguante
    useEffect(() => {
        if (!hasStarted || !exercise || exercise.type !== 'aguante') return;

        if (timeLeft > 0) {
            const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
            return () => clearTimeout(timer);
        } else {
            // Tiempo terminado
            handleComplete();
        }
    }, [hasStarted, timeLeft, exercise]);

    const handleStart = () => {
        setHasStarted(true);
    };

    const handleComplete = async () => {
        setShowCelebration(true);

        // Limpiar audio al completar
        await cleanupAudio();

        // Animación de confeti
        confettiAnims.forEach((anim, index) => {
            Animated.timing(anim, {
                toValue: 1,
                duration: 1500 + Math.random() * 500,
                delay: index * 50,
                useNativeDriver: true,
            }).start();
        });

        // Volver a Home después de 3 segundos
        setTimeout(() => {
            navigation.goBack();
        }, 3000);
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    if (!exercise) return null;

    if (showCelebration) {
        return (
            <View style={styles.celebrationContainer}>
                <StatusBar barStyle="light-content" backgroundColor="#000" />

                {/* Confeti */}
                {confettiAnims.map((anim, index) => {
                    const randomX = Math.random() * width;
                    const randomRotation = Math.random() * 720 - 360;
                    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#6C63FF', '#98D8C8'];
                    const color = colors[index % colors.length];

                    return (
                        <Animated.View
                            key={index}
                            style={[
                                styles.confetti,
                                {
                                    left: randomX,
                                    backgroundColor: color,
                                    opacity: anim,
                                    transform: [
                                        {
                                            translateY: anim.interpolate({
                                                inputRange: [0, 1],
                                                outputRange: [0, height]
                                            })
                                        },
                                        {
                                            rotate: anim.interpolate({
                                                inputRange: [0, 1],
                                                outputRange: ['0deg', `${randomRotation}deg`]
                                            })
                                        }
                                    ]
                                }
                            ]}
                        />
                    );
                })}

                {/* Checkmark animado */}
                <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                    <View style={styles.checkmarkCircle}>
                        <MaterialCommunityIcons name="check" size={80} color="#fff" />
                    </View>
                </Animated.View>

                {/* Mensaje motivador */}
                <Animated.Text style={[styles.celebrationText, { opacity: fadeAnim }]}>
                    ¡Ejercicio completado!
                </Animated.Text>
                <Animated.Text style={[styles.celebrationSubtext, { opacity: fadeAnim }]}>
                    Has dado un paso más hacia tu mejor versión
                </Animated.Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#000" />

            {/* Botón de cerrar */}
            <TouchableOpacity style={styles.closeButton} onPress={async () => {
                await cleanupAudio();
                navigation.goBack();
            }}>
                <MaterialCommunityIcons name="close" size={28} color="#fff" />
            </TouchableOpacity>

            {/* Reproductor de música estilo Spotify */}
            <View style={styles.musicPlayer}>
                <TouchableOpacity onPress={previousSong} style={styles.musicButton}>
                    <MaterialCommunityIcons name="skip-previous" size={24} color="#fff" />
                </TouchableOpacity>

                <TouchableOpacity onPress={playPause} style={styles.musicButton}>
                    <MaterialCommunityIcons
                        name={isPlaying ? "pause" : "play"}
                        size={24}
                        color="#fff"
                    />
                </TouchableOpacity>

                <View style={styles.songInfo}>
                    <MaterialCommunityIcons name="music-note" size={16} color="#6C63FF" />
                    <Text style={styles.songName} numberOfLines={1}>
                        {shuffledSongs[currentSongIndex].name}
                    </Text>
                </View>

                <TouchableOpacity onPress={nextSong} style={styles.musicButton}>
                    <MaterialCommunityIcons name="skip-next" size={24} color="#fff" />
                </TouchableOpacity>
            </View>

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                bounces={true}
            >
                <Animated.View style={[styles.content, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
                    {/* Icono del ejercicio */}
                    <View style={styles.iconContainer}>
                        <MaterialCommunityIcons name={exercise.icon} size={80} color="#fff" />
                    </View>

                    {/* Nombre del ejercicio */}
                    <Text style={styles.exerciseName}>{exercise.name}</Text>

                    {/* Información del ejercicio */}
                    {exercise.type === 'aguante' ? (
                        <View style={styles.infoContainer}>
                            <MaterialCommunityIcons name="clock-outline" size={24} color="#fff" />
                            <Text style={styles.infoText}>{exercise.duration} segundos</Text>
                        </View>
                    ) : (
                        <View style={styles.infoContainer}>
                            <MaterialCommunityIcons name="counter" size={24} color="#fff" />
                            <Text style={styles.infoText}>{exercise.reps} repeticiones</Text>
                        </View>
                    )}

                    {/* Cronómetro o contador */}
                    {hasStarted && (
                        <View style={styles.timerContainer}>
                            {exercise.type === 'aguante' ? (
                                <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
                            ) : (
                                <Text style={styles.repsText}>x{exercise.reps}</Text>
                            )}
                        </View>
                    )}

                    {/* Instrucciones */}
                    <View style={styles.instructionsContainer}>
                        <Text style={styles.instructionsTitle}>Cómo hacerlo:</Text>
                        {exercise.instructions.map((instruction, index) => (
                            <View key={index} style={styles.instructionRow}>
                                <View style={styles.bulletPoint} />
                                <Text style={styles.instructionText}>{instruction}</Text>
                            </View>
                        ))}
                    </View>

                    {/* Botones */}
                    <View style={styles.buttonsContainer}>
                        {!hasStarted ? (
                            <TouchableOpacity style={styles.startButton} onPress={handleStart}>
                                <LinearGradient
                                    colors={['#6C63FF', '#8B7FFF']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={styles.gradientButton}
                                >
                                    <MaterialCommunityIcons name="play" size={24} color="#fff" />
                                    <Text style={styles.buttonText}>Comenzar ejercicio</Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        ) : (
                            <>
                                {exercise.type === 'repeticiones' && (
                                    <TouchableOpacity style={styles.doneButton} onPress={handleComplete}>
                                        <MaterialCommunityIcons name="check-circle" size={24} color="#000" />
                                        <Text style={styles.doneButtonText}>Hecho</Text>
                                    </TouchableOpacity>
                                )}
                                {exercise.type === 'aguante' && timeLeft === 0 && (
                                    <TouchableOpacity style={styles.doneButton} onPress={handleComplete}>
                                        <MaterialCommunityIcons name="check-circle" size={24} color="#000" />
                                        <Text style={styles.doneButtonText}>Hecho</Text>
                                    </TouchableOpacity>
                                )}
                            </>
                        )}
                    </View>
                </Animated.View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
        paddingTop: spacing.xl + spacing.sm,
        paddingHorizontal: spacing.xl,
    },
    closeButton: {
        alignSelf: 'flex-end',
        padding: spacing.sm,
        marginBottom: spacing.sm,
    },
    scrollContent: {
        paddingBottom: 40,
        flexGrow: 1,
    },
    musicPlayer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1a1a1a',
        borderRadius: 12,
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.md,
        marginBottom: spacing.lg,
        gap: spacing.sm,
        borderWidth: 1,
        borderColor: '#333',
    },
    musicButton: {
        padding: spacing.xs,
    },
    songInfo: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.xs,
        marginHorizontal: spacing.sm,
    },
    songName: {
        flex: 1,
        fontSize: 14,
        fontWeight: '600',
        color: '#fff',
    },
    content: {
        flex: 1,
        alignItems: 'center',
    },
    iconContainer: {
        width: 140,
        height: 140,
        borderRadius: 70,
        backgroundColor: '#1a1a1a',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: spacing.xl,
        borderWidth: 2,
        borderColor: '#333',
    },
    exerciseName: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: spacing.md,
        textAlign: 'center',
    },
    infoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
        marginBottom: spacing.xl,
    },
    infoText: {
        fontSize: 18,
        color: '#aaa',
        fontWeight: '600',
    },
    timerContainer: {
        marginVertical: spacing.xl,
    },
    timerText: {
        fontSize: 72,
        fontWeight: 'bold',
        color: '#fff',
        fontFamily: 'monospace',
    },
    repsText: {
        fontSize: 64,
        fontWeight: 'bold',
        color: '#fff',
    },
    instructionsContainer: {
        width: '100%',
        backgroundColor: '#1a1a1a',
        borderRadius: 16,
        padding: spacing.lg,
        marginBottom: spacing.xl,
        borderWidth: 1,
        borderColor: '#333',
    },
    instructionsTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: spacing.md,
    },
    instructionRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: spacing.sm,
    },
    bulletPoint: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#6C63FF',
        marginTop: 8,
        marginRight: spacing.sm,
    },
    instructionText: {
        flex: 1,
        fontSize: 15,
        color: '#ccc',
        lineHeight: 22,
    },
    buttonsContainer: {
        width: '100%',
        gap: spacing.md,
    },
    startButton: {
        width: '100%',
        borderRadius: 12,
        overflow: 'hidden',
    },
    gradientButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: spacing.lg,
        gap: spacing.sm,
    },
    buttonText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
    },
    doneButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
        paddingVertical: spacing.lg,
        borderRadius: 12,
        gap: spacing.sm,
    },
    doneButtonText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000',
    },
    celebrationContainer: {
        flex: 1,
        backgroundColor: '#000',
        justifyContent: 'center',
        alignItems: 'center',
    },
    confetti: {
        position: 'absolute',
        width: 10,
        height: 10,
        borderRadius: 5,
    },
    checkmarkCircle: {
        width: 160,
        height: 160,
        borderRadius: 80,
        backgroundColor: '#6C63FF',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: spacing.xl,
    },
    celebrationText: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: spacing.md,
        textAlign: 'center',
    },
    celebrationSubtext: {
        fontSize: 18,
        color: '#aaa',
        textAlign: 'center',
        paddingHorizontal: spacing.xl,
    },
});

