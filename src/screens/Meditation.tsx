import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  Animated,
  SafeAreaView
} from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  meditationVideos,
  getRandomMessage,
  MeditationVideo,
  MeditationMessage
} from './MeditationData';
import { meditationStyles } from './styles/Meditation.styles';

const { width, height } = Dimensions.get('window');

export default function Meditation() {
  const navigation = useNavigation();
  const [selectedVideo, setSelectedVideo] = useState<MeditationVideo>(meditationVideos[0]);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentMessage, setCurrentMessage] = useState<MeditationMessage | null>(null);
  const [showMessage, setShowMessage] = useState(false);
  const [isVideoVisible, setIsVideoVisible] = useState(true);

  const messageOpacity = useRef(new Animated.Value(0)).current;
  const messageTranslateY = useRef(new Animated.Value(20)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const currentVideoOpacity = useRef(new Animated.Value(1)).current;
  const videoRef = useRef<Video>(null);

  // Optimizar rendimiento de video
  useEffect(() => {
    console.log('🎥 Configurando video para mejor calidad en móvil');
  }, []);

  // Mensajes aleatorios
  useEffect(() => {
    if (!isPlaying) return;

    const showRandomMessage = () => {
      const message = getRandomMessage();
      setCurrentMessage(message);
      setShowMessage(true);

      Animated.parallel([
        Animated.timing(messageOpacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true
        }),
        Animated.timing(messageTranslateY, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true
        })
      ]).start();

      setTimeout(() => {
        Animated.parallel([
          Animated.timing(messageOpacity, {
            toValue: 0,
            duration: 500,
            useNativeDriver: true
          }),
          Animated.timing(messageTranslateY, {
            toValue: 20,
            duration: 500,
            useNativeDriver: true
          })
        ]).start(() => setShowMessage(false));
      }, message.duration * 1000);
    };

    const initialTimer = setTimeout(showRandomMessage, 3000);
    const messageInterval = setInterval(showRandomMessage, 15000 + Math.random() * 10000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(messageInterval);
    };
  }, [isPlaying, messageOpacity, messageTranslateY]);

  // Animación de entrada general
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true
    }).start();
  }, [fadeAnim]);

  // Play / Pause
  const handlePlayPause = async () => {
    if (!videoRef.current) return;
    
    try {
      if (isPlaying) {
        await videoRef.current.pauseAsync();
        setIsPlaying(false);
      } else {
        await videoRef.current.playAsync();
        setIsPlaying(true);
      }
    } catch (error) {
      console.error('Error en play/pause:', error);
    }
  };

  // Cambiar de video
  const handleVideoSelection = (video: MeditationVideo) => {
    setSelectedVideo(video);
    setShowMessage(false);
  };

  const handleClose = () => navigation.goBack();
  const toggleVideoVisibility = () => setIsVideoVisible(!isVideoVisible);

  return (
    <SafeAreaView style={meditationStyles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />

      {/* 🎥 Video principal */}
      {isVideoVisible && (
        <Animated.View
          style={[meditationStyles.videoContainer, { opacity: currentVideoOpacity }]}
        >
          <Video
            ref={videoRef}
            source={selectedVideo.videoPath}
            style={meditationStyles.video}
            resizeMode={ResizeMode.COVER}
            shouldPlay={isPlaying}
            isLooping={true}
            isMuted={false}
            useNativeControls={false}
            progressUpdateIntervalMillis={500}
            positionMillis={0}
            rate={1.0}
            volume={1.0}
            shouldCorrectPitch={true}
            usePoster={false}
          />
        </Animated.View>
      )}

      {/* Overlay */}
      <LinearGradient
        colors={['rgba(0,0,0,0.1)', 'rgba(0,0,0,0.2)']}
        style={meditationStyles.overlay}
      />

      {/* Header */}
      <Animated.View style={[meditationStyles.header, { opacity: fadeAnim }]}>
        <TouchableOpacity onPress={handleClose} style={meditationStyles.closeButton}>
          <MaterialCommunityIcons name="close" size={24} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity onPress={toggleVideoVisibility} style={meditationStyles.toggleButton}>
          <MaterialCommunityIcons
            name={isVideoVisible ? 'eye-off' : 'eye'}
            size={24}
            color="#fff"
          />
        </TouchableOpacity>
      </Animated.View>

      {/* Contenido principal */}
      <Animated.View style={[meditationStyles.content, { opacity: fadeAnim }]}>
        <View style={meditationStyles.videoInfo}>
          <Text style={meditationStyles.videoTitle}>{selectedVideo.title}</Text>
          <Text style={meditationStyles.videoDescription}>{selectedVideo.description}</Text>
        </View>

        <View style={meditationStyles.videoSelector}>
          <Text style={meditationStyles.selectorTitle}>Ambientes</Text>
          <View style={meditationStyles.videoGrid}>
            {meditationVideos.map((video) => (
              <TouchableOpacity
                key={video.id}
                onPress={() => handleVideoSelection(video)}
                style={[
                  meditationStyles.videoOption,
                  selectedVideo.id === video.id && meditationStyles.selectedVideoOption
                ]}
              >
                <View style={[meditationStyles.videoIcon, { backgroundColor: video.color }]}>
                  <MaterialCommunityIcons name={video.icon} size={20} color="#fff" />
                </View>
                <Text
                  style={[
                    meditationStyles.videoOptionText,
                    selectedVideo.id === video.id && meditationStyles.selectedVideoOptionText
                  ]}
                >
                  {video.title}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Animated.View>

      {/* Controles */}
      <Animated.View style={[meditationStyles.controls, { opacity: fadeAnim }]}>
        <TouchableOpacity onPress={handlePlayPause} style={meditationStyles.playButton}>
          <MaterialCommunityIcons
            name={isPlaying ? 'pause' : 'play'}
            size={32}
            color="#fff"
          />
        </TouchableOpacity>
      </Animated.View>

      {/* Mensajes de meditación */}
      {showMessage && currentMessage && (
        <Animated.View
          style={[
            meditationStyles.messageContainer,
            {
              opacity: messageOpacity,
              transform: [{ translateY: messageTranslateY }]
            }
          ]}
        >
          <View style={meditationStyles.messageBubble}>
            <Text style={meditationStyles.messageText}>{currentMessage.text}</Text>
          </View>
        </Animated.View>
      )}
    </SafeAreaView>
  );
}
