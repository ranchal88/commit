import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, StatusBar, ScrollView, Animated, Easing, RefreshControl, Modal } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, typography, radius, shadows } from '../theme/tokens';
import { communityStyles } from './styles/Community.styles';
import CommunityPost, { CommunityPostData } from '../components/CommunityPost';
import PostComments, { Comment } from '../components/PostComments';
import FriendsTab from '../components/FriendsTab';
import RequestsTab from '../components/RequestsTab';

type TabType = 'foro' | 'amigos' | 'solicitudes';

// Componente del Foro (contenido actual)
function ForumTab({ onPostPress }: { onPostPress: (post: CommunityPostData) => void }) {
  const [posts, setPosts] = useState<CommunityPostData[]>([]);
  const [newPost, setNewPost] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  
  // Animaciones de entrada
  const aInput = useRef(new Animated.Value(0)).current;
  const aPosts = useRef(new Animated.Value(0)).current;

  // Datos mock para demostración
  useEffect(() => {
    const mockPosts: CommunityPostData[] = [
      {
        id: '1',
        user: {
          name: 'Alex_R',
          avatar: '',
          streakDays: 15
        },
        content: '¡Hoy cumplí 15 días sin porno! Me siento más enfocado y con más energía. Los primeros días fueron difíciles, pero ahora me doy cuenta de lo mucho que me estaba afectando.',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 horas atrás
        likes: 12,
        isLiked: false
      },
      {
        id: '2',
        user: {
          name: 'Miguel_92',
          avatar: '',
          streakDays: 7
        },
        content: 'Gracias a todos por el apoyo. Esta comunidad me está ayudando mucho a mantenerme fuerte en los momentos difíciles. 💪',
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 horas atrás
        likes: 8,
        isLiked: true
      },
      {
        id: '3',
        user: {
          name: 'Sofia_M',
          avatar: '',
          streakDays: 23
        },
        content: 'Consejo para los que empiezan: mantén tu mente ocupada. He empezado a leer más y hacer ejercicio. Los hobbies ayudan mucho a no pensar en otras cosas.',
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), // 6 horas atrás
        likes: 15,
        isLiked: false
      },
      {
        id: '4',
        user: {
          name: 'Carlos_L',
          avatar: '',
          streakDays: 45
        },
        content: '45 días y contando... Nunca pensé que llegaría tan lejos. La clave está en no rendirse después de una recaída. Cada día cuenta.',
        timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(), // 8 horas atrás
        likes: 22,
        isLiked: true
      },
      {
        id: '5',
        user: {
          name: 'Ana_P',
          avatar: '',
          streakDays: 3
        },
        content: 'Día 3 y ya siento la diferencia. Duermo mejor y me siento más presente. ¡Vamos a por más!',
        timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), // 12 horas atrás
        likes: 6,
        isLiked: false
      }
    ];
    
    setPosts(mockPosts);
  }, []);

  // Animaciones de entrada en cascada
  useEffect(() => {
    Animated.stagger(150, [
      Animated.timing(aInput, { toValue: 1, duration: 450, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.timing(aPosts, { toValue: 1, duration: 450, easing: Easing.out(Easing.cubic), useNativeDriver: true })
    ]).start();
  }, [aInput, aPosts]);

  const handleLike = (postId: string) => {
    // Aquí se podría implementar la lógica para sincronizar con el backend
    console.log(`Liked post: ${postId}`);
  };

  const handleSendPost = () => {
    if (!newPost.trim()) return;
    
    const userPost: CommunityPostData = {
      id: Date.now().toString(),
      user: {
        name: 'Tú',
        avatar: '',
        streakDays: 6 // Mock del streak del usuario actual
      },
      content: newPost.trim(),
      timestamp: new Date().toISOString(),
      likes: 0,
      isLiked: false
    };
    
    setPosts(prev => [userPost, ...prev]);
    setNewPost('');
  };

  const onRefresh = () => {
    setRefreshing(true);
    // Simular carga de datos
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  return (
    <View style={communityStyles.tabContainer}>
      {/* Input para nuevo post */}
      <Animated.View style={[communityStyles.inputContainer, { 
        opacity: aInput, 
        transform: [{ translateY: aInput.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }] 
      }]}>
        <View style={communityStyles.inputRow}>
          <TextInput
            placeholder="Comparte tu experiencia con la comunidad..."
            placeholderTextColor={colors.gray}
            value={newPost}
            onChangeText={setNewPost}
            style={communityStyles.postInput}
            multiline
            maxLength={500}
            returnKeyType="send"
            onSubmitEditing={handleSendPost}
          />
          <TouchableOpacity 
            onPress={handleSendPost} 
            style={[communityStyles.sendButton, !newPost.trim() && communityStyles.sendButtonDisabled]}
            disabled={!newPost.trim()}
            accessibilityLabel="Publicar mensaje"
          >
            <MaterialCommunityIcons name="send" size={16} color={colors.white} />
          </TouchableOpacity>
        </View>
      </Animated.View>

      {/* Lista de posts */}
      <Animated.View style={[communityStyles.postsContainer, { 
        opacity: aPosts, 
        transform: [{ translateY: aPosts.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }] 
      }]}>
        <ScrollView 
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.white} />
          }
          contentContainerStyle={communityStyles.scrollContent}
        >
          {posts.map((post) => (
            <CommunityPost key={post.id} post={post} onLike={handleLike} onPress={onPostPress} />
          ))}
          
          {/* Espacio adicional al final */}
          <View style={communityStyles.bottomSpacer} />
        </ScrollView>
      </Animated.View>
    </View>
  );
}

// Componente principal de Community
export default function Community() {
  const navigation = useNavigation<any>();
  const [activeTab, setActiveTab] = useState<TabType>('foro');
  const [selectedPost, setSelectedPost] = useState<CommunityPostData | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  
  // Animaciones de entrada
  const aHeader = useRef(new Animated.Value(0)).current;
  const aTabs = useRef(new Animated.Value(0)).current;

  // Animaciones de entrada
  useEffect(() => {
    Animated.stagger(100, [
      Animated.timing(aHeader, { 
        toValue: 1, 
        duration: 450, 
        easing: Easing.out(Easing.cubic), 
        useNativeDriver: true 
      }),
      Animated.timing(aTabs, { 
        toValue: 1, 
        duration: 450, 
        easing: Easing.out(Easing.cubic), 
        useNativeDriver: true 
      })
    ]).start();
  }, [aHeader, aTabs]);

  // Función para manejar la selección de un post
  const handlePostPress = (post: CommunityPostData) => {
    setSelectedPost(post);
    // Cargar comentarios mock para el post seleccionado
    loadCommentsForPost(post.id);
  };

  // Función para cargar comentarios de un post
  const loadCommentsForPost = (postId: string) => {
    // Mock de comentarios - en una app real esto vendría de una API
    const mockComments: Comment[] = [
      {
        id: 'c1',
        user: { name: 'Luis_M', avatar: '', streakDays: 12 },
        content: '¡Felicidades! 15 días es un gran logro. Sigue así 💪',
        timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        likes: 3,
        isLiked: false
      },
      {
        id: 'c2',
        user: { name: 'Sofia_M', avatar: '', streakDays: 23 },
        content: 'Me alegra mucho verte progresar. Los primeros días son los más difíciles.',
        timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
        likes: 5,
        isLiked: true
      },
      {
        id: 'c3',
        user: { name: 'Carlos_L', avatar: '', streakDays: 45 },
        content: '¡Excelente! Cada día cuenta. Recuerda que no estás solo en esto.',
        timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
        likes: 2,
        isLiked: false
      }
    ];
    setComments(mockComments);
  };

  // Función para agregar un comentario
  const handleAddComment = (postId: string, content: string) => {
    const newComment: Comment = {
      id: `c${Date.now()}`,
      user: { name: 'Tú', avatar: '', streakDays: 6 },
      content,
      timestamp: new Date().toISOString(),
      likes: 0,
      isLiked: false
    };
    setComments(prev => [...prev, newComment]);
  };

  // Función para dar like a un comentario
  const handleLikeComment = (commentId: string) => {
    setComments(prev => prev.map(comment => 
      comment.id === commentId 
        ? { 
            ...comment, 
            isLiked: !comment.isLiked,
            likes: comment.isLiked ? comment.likes - 1 : comment.likes + 1
          }
        : comment
    ));
  };

  // Función para volver del hilo de comentarios
  const handleBackFromComments = () => {
    setSelectedPost(null);
    setComments([]);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'foro':
        return <ForumTab onPostPress={handlePostPress} />;
      case 'amigos':
        return <FriendsTab />;
      case 'solicitudes':
        return <RequestsTab />;
      default:
        return <ForumTab onPostPress={handlePostPress} />;
    }
  };

  // Si hay un post seleccionado, mostrar la vista de comentarios
  if (selectedPost) {
    return (
      <PostComments
        post={selectedPost}
        comments={comments}
        onBack={handleBackFromComments}
        onAddComment={handleAddComment}
        onLikeComment={handleLikeComment}
      />
    );
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={communityStyles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header: logo izquierda, icono comunidad derecha */}
      <Animated.View style={[communityStyles.header, { 
        opacity: aHeader, 
        transform: [{ translateY: aHeader.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }] 
      }]}>
        <Image source={require('../assets/logo.png')} style={communityStyles.logo} resizeMode="contain" />
        <View style={communityStyles.headerActions}>
          <View style={communityStyles.communityBadge}>
            <MaterialCommunityIcons name="forum" size={18} color={colors.white} style={{ marginRight: spacing.sm }} />
            <Text style={communityStyles.communityBadgeText}>Comunidad</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Home')} style={communityStyles.backButton} accessibilityLabel="Volver a Home">
            <MaterialCommunityIcons name="home" size={20} color={colors.white} />
          </TouchableOpacity>
        </View>
      </Animated.View>

      {/* Tabs personalizados */}
      <Animated.View style={[communityStyles.tabsContainer, { 
        opacity: aTabs, 
        transform: [{ translateY: aTabs.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }] 
      }]}>
        <View style={communityStyles.tabsRow}>
          <TouchableOpacity
            style={[communityStyles.tab, activeTab === 'foro' && communityStyles.tabActive]}
            onPress={() => setActiveTab('foro')}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons 
              name="forum" 
              size={18} 
              color={activeTab === 'foro' ? colors.white : colors.gray} 
            />
            <Text style={[communityStyles.tabText, activeTab === 'foro' && communityStyles.tabTextActive]}>
              Foro
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[communityStyles.tab, activeTab === 'amigos' && communityStyles.tabActive]}
            onPress={() => setActiveTab('amigos')}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons 
              name="account-group" 
              size={18} 
              color={activeTab === 'amigos' ? colors.white : colors.gray} 
            />
            <Text style={[communityStyles.tabText, activeTab === 'amigos' && communityStyles.tabTextActive]}>
              Amigos
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[communityStyles.tab, activeTab === 'solicitudes' && communityStyles.tabActive]}
            onPress={() => setActiveTab('solicitudes')}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons 
              name="account-plus" 
              size={18} 
              color={activeTab === 'solicitudes' ? colors.white : colors.gray} 
            />
            <Text style={[communityStyles.tabText, activeTab === 'solicitudes' && communityStyles.tabTextActive]}>
              Solicitudes
            </Text>
          </TouchableOpacity>
        </View>
      </Animated.View>

      {/* Contenido de la pestaña activa */}
      {renderTabContent()}
    </KeyboardAvoidingView>
  );
}

