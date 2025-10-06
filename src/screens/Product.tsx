import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions, StatusBar, Easing } from 'react-native';
import { colors, spacing, typography, radius, shadows } from '../theme/tokens';

const { width } = Dimensions.get('window');

const phrases = [
  "El porno reduce tu motivación a largo plazo.",
  "La abstinencia mejora tu energía y concentración.",
  "El consumo excesivo afecta tus relaciones reales.",
  "Dejar el porno fortalece tu disciplina.",
  "El porno distorsiona la percepción de la intimidad.",
  "Sin porno, mejoras la autoestima y la confianza.",
  "El porno puede generar adicción comportamental.",
  "Alejarse del porno ayuda a reconectar con tus valores.",
  "La abstinencia aumenta tu productividad diaria.",
  "Menos porno = más claridad mental.",
];

export default function Product({ navigation }: any) {
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const contentOpacity = useRef(new Animated.Value(0)).current;
  const contentTranslateY = useRef(new Animated.Value(12)).current;
  const progress = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(1)).current;
  const accentOneOpacity = useRef(new Animated.Value(0)).current;
  const accentTwoOpacity = useRef(new Animated.Value(0)).current;
  const [mainText, setMainText] = useState('');
  const [chosenPhrase, setChosenPhrase] = useState('');
  const [animatedPhrase, setAnimatedPhrase] = useState('');
  const [isMainDone, setIsMainDone] = useState(false);
  const [isPhraseDone, setIsPhraseDone] = useState(false);

  // Timings
  const MAIN_CHAR_MS = 50;
  const PHRASE_CHAR_MS = 40;
  const LOGO_FADE_MS = 2800; // más largo para que la pantalla dure un poco más
  const BETWEEN_TEXTS_MS = 700; // pausa entre textos
  const AFTER_SECOND_TEXT_MS = 1200; // pausa tras la segunda frase antes de navegar

  // Fade-in del logo
  useEffect(() => {
    Animated.timing(logoOpacity, {
      toValue: 1,
      duration: LOGO_FADE_MS,
      useNativeDriver: true,
    }).start();

    // Logo micro-pulse
    Animated.loop(
      Animated.sequence([
        Animated.timing(logoScale, {
          toValue: 0.98,
          duration: 900,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(logoScale, {
          toValue: 1,
          duration: 900,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Stagger for content and progress
    Animated.sequence([
      Animated.delay(300),
      Animated.parallel([
        Animated.timing(contentOpacity, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(contentTranslateY, {
          toValue: 0,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    // Accents fade-in
    Animated.parallel([
      Animated.timing(accentOneOpacity, {
        toValue: 0.06,
        duration: 800,
        delay: 150,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false,
      }),
      Animated.timing(accentTwoOpacity, {
        toValue: 0.05,
        duration: 900,
        delay: 250,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false,
      }),
    ]).start();

    // El progreso se anima cuando conocemos la frase elegida (ver efecto más abajo)
  }, [logoOpacity]);

  // Elegir frase aleatoria una vez
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * phrases.length);
    setChosenPhrase(phrases[randomIndex]);
  }, []);

  // Animar el mensaje principal letra a letra, y al terminar marcar como completo
  useEffect(() => {
    const fullText = "Toma el rumbo de tu vida. Es tu momento";
    let index = 0;
    const interval = setInterval(() => {
      setMainText(fullText.slice(0, index + 1));
      index++;
      if (index === fullText.length) {
        clearInterval(interval);
        setIsMainDone(true);
      }
    }, MAIN_CHAR_MS);
    return () => clearInterval(interval);
  }, []);

  // Cuando el mensaje principal termina, comenzar la animación de la frase desde 0
  useEffect(() => {
    if (!isMainDone || !chosenPhrase) return;
    setAnimatedPhrase('');
    setIsPhraseDone(false);

    let timeoutId: any;
    let interval: any;

    timeoutId = setTimeout(() => {
      let index = 0;
      interval = setInterval(() => {
        setAnimatedPhrase(chosenPhrase.slice(0, index + 1));
        index++;
        if (index === chosenPhrase.length) {
          clearInterval(interval);
          setIsPhraseDone(true);
        }
      }, PHRASE_CHAR_MS);
    }, BETWEEN_TEXTS_MS);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(interval);
    };
  }, [isMainDone, chosenPhrase]);

  // Progreso total sincronizado con la duración estimada de ambas animaciones
  useEffect(() => {
    const fullText = "Toma el rumbo de tu vida. Es tu momento";
    const mainMs = fullText.length * MAIN_CHAR_MS;
    const phraseMs = chosenPhrase ? chosenPhrase.length * PHRASE_CHAR_MS : 0;
    const total = mainMs + BETWEEN_TEXTS_MS + phraseMs + AFTER_SECOND_TEXT_MS;

    progress.setValue(0);
    Animated.timing(progress, {
      toValue: 1,
      duration: total,
      easing: Easing.inOut(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [chosenPhrase]);

  // Navegar a Home cuando termine la segunda animación
  useEffect(() => {
    if (!isPhraseDone) return;
    const timer = setTimeout(() => {
      navigation.replace('MainTabs');
    }, AFTER_SECOND_TEXT_MS);
    return () => clearTimeout(timer);
  }, [isPhraseDone, navigation]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Subtle brand accents */}
      <Animated.View style={[styles.accentOne, { opacity: accentOneOpacity }]} />
      <Animated.View style={[styles.accentTwo, { opacity: accentTwoOpacity }]} />

      <Animated.Image
        source={require('../assets/logo.png')} // 👈 coloca tu logo en src/assets/logo.png
        style={[styles.logo, { opacity: logoOpacity, transform: [{ scale: logoScale }] }]}
        resizeMode="contain"
      />

      <Animated.View style={{ opacity: contentOpacity, transform: [{ translateY: contentTranslateY }] }}>
        <Text style={styles.mainText}>{mainText}</Text>
        <Text style={styles.subText}>Tu camino hacia una mente más clara</Text>
      </Animated.View>

      <View style={styles.bottomArea}>
        <Text style={styles.phrase}>{animatedPhrase}</Text>
        <View style={styles.progressTrack}>
          <Animated.View
            style={[
              styles.progressBar,
              {
                width: progress.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, width * 0.5],
                }),
              },
            ]}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  accentOne: {
    position: 'absolute',
    top: -width * 0.25,
    right: -width * 0.1,
    width: width * 0.6,
    height: width * 0.6,
    borderRadius: width,
    backgroundColor: colors.primary,
    opacity: 0.06,
  },
  accentTwo: {
    position: 'absolute',
    bottom: -width * 0.3,
    left: -width * 0.15,
    width: width * 0.7,
    height: width * 0.7,
    borderRadius: width,
    backgroundColor: colors.secondary,
    opacity: 0.05,
  },
  logo: {
    width: width * 0.4,
    height: width * 0.4,
    marginBottom: spacing.xl,
  },
  mainText: {
    fontSize: typography.sizes.xl,
    color: colors.inkLight,
    textAlign: 'center',
    marginBottom: spacing.sm,
    fontFamily: typography.fontBold,
  },
  subText: {
    fontSize: typography.sizes.md,
    color: colors.grayDark,
    textAlign: 'center',
    marginBottom: spacing.lg,
    fontFamily: typography.fontRegular,
  },
  phrase: {
    fontSize: typography.sizes.sm,
    color: colors.grayDark,
    textAlign: 'center',
    paddingHorizontal: spacing.xl,
    fontFamily: typography.fontRegular,
  },
  bottomArea: {
    position: 'absolute',
    bottom: spacing.xxl,
    width: '100%',
    alignItems: 'center',
    gap: spacing.md,
  },
  progressTrack: {
    height: 6,
    width: width * 0.5,
    borderRadius: radius.full,
    backgroundColor: '#00000010',
    overflow: 'hidden',
  },
  progressBar: {
    height: 6,
    backgroundColor: colors.inkLight,
    borderRadius: radius.full,
  },
});
