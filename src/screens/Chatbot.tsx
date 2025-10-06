import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Dimensions,
  Animated,
  Alert,
  Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useChatbot } from '../lib/chatbot/useChatbot';
import { UserContext } from '../lib/chatbot/types';
import { colors, spacing, shadows } from '../theme/tokens';

const { width, height } = Dimensions.get('window');

export default function Chatbot() {
  // Por ahora usamos datos mock, en producción vendrían de props o contexto global
  const userContext = require('../lib/chatbot/mockUserContext').mockUserContext;
  const navigation = useNavigation();
  const route = useRoute();
  const [inputText, setInputText] = useState('');
  const flatListRef = useRef<FlatList>(null);
  const inputRef = useRef<TextInput>(null);
  
  // Obtener mensaje inicial de los parámetros de navegación
  const initialMessage = (route.params as any)?.initialMessage || '';
  
  const { messages, isLoading, error, sendMessage, clearChat, getTypingIndicator } = useChatbot(userContext);

  // Enviar mensaje inicial si existe
  useEffect(() => {
    if (initialMessage && messages.length === 0) {
      sendMessage(initialMessage);
    }
  }, [initialMessage, messages.length, sendMessage]);

  // Auto-scroll cuando llegan nuevos mensajes
  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!inputText.trim() || isLoading) return;
    
    const message = inputText.trim();
    setInputText('');
    await sendMessage(message);
  };

  const handleBack = () => {
    navigation.goBack();
  };

  const renderMessage = ({ item, index }: { item: any; index: number }) => {
    const isUser = item.role === 'user';
    const isTyping = item.id === 'typing';
    
    return (
      <View style={[
        styles.messageContainer,
        isUser ? styles.userMessageContainer : styles.assistantMessageContainer
      ]}>
        {!isUser && (
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Image 
                source={require('../assets/avatarIAhome.png')} 
                style={styles.avatarImage}
                resizeMode="cover"
              />
            </View>
          </View>
        )}
        
        <View style={[
          styles.messageBubble,
          isUser ? styles.userMessageBubble : styles.assistantMessageBubble
        ]}>
          <Text style={[
            styles.messageText,
            isUser ? styles.userMessageText : styles.assistantMessageText
          ]}>
            {item.content}
          </Text>
          
          {isUser && item.context && (
            <View style={styles.messageContext}>
              <Text style={styles.contextText}>
                Racha: {item.context.streak} días • Ánimo: {item.context.mood}/10
              </Text>
            </View>
          )}
          
          <Text style={[
            styles.timestamp,
            isUser ? styles.userTimestamp : styles.assistantTimestamp
          ]}>
            {new Date(item.timestamp).toLocaleTimeString('es-ES', { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </Text>
        </View>
      </View>
    );
  };

  const renderTypingIndicator = () => {
    const typingItem = getTypingIndicator();
    if (!typingItem) return null;
    
    return renderMessage({ item: typingItem, index: -1 });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView 
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <StatusBar barStyle="light-content" backgroundColor="#000" />
        
        {/* Header */}
        <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
        </TouchableOpacity>
        
        <View style={styles.headerInfo}>
          <View style={styles.doctorAvatar}>
            <Image 
              source={require('../assets/avatarIAhome.png')} 
              style={styles.headerAvatarImage}
              resizeMode="cover"
            />
          </View>
          <View>
            <Text style={styles.doctorName}>Dr. Commitius</Text>
            <Text style={styles.doctorTitle}>Terapeuta Especializado</Text>
          </View>
        </View>
        
        <TouchableOpacity onPress={clearChat} style={styles.clearButton}>
          <MaterialCommunityIcons name="refresh" size={24} color="#fff" />
        </TouchableOpacity>
        </View>

        {/* Messages */}
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id}
          style={styles.messagesList}
          contentContainerStyle={styles.messagesContent}
          ListFooterComponent={renderTypingIndicator}
          showsVerticalScrollIndicator={false}
        />

        {/* Input */}
        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <TextInput
              ref={inputRef}
              style={styles.textInput}
              placeholder="Escribe tu mensaje..."
              placeholderTextColor="#666"
              value={inputText}
              onChangeText={setInputText}
              multiline
              maxLength={500}
              editable={!isLoading}
            />
            
            <TouchableOpacity
              onPress={handleSend}
              style={[
                styles.sendButton,
                (!inputText.trim() || isLoading) && styles.sendButtonDisabled
              ]}
              disabled={!inputText.trim() || isLoading}
            >
              <MaterialCommunityIcons
                name="send"
                size={20}
                color={(!inputText.trim() || isLoading) ? "#666" : "#fff"}
              />
            </TouchableOpacity>
          </View>
          
          {error && (
            <Text style={styles.errorText}>{error}</Text>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = {
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  keyboardContainer: {
    flex: 1,
  },
  header: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    backgroundColor: '#000',
    ...shadows.lg,
  },
  backButton: {
    marginRight: spacing.md,
    padding: spacing.sm,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  headerInfo: {
    flex: 1,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
  },
  doctorAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    marginRight: spacing.md,
    ...shadows.sm,
  },
  headerAvatarImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  doctorName: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: '#fff',
    letterSpacing: 0.5,
  },
  doctorTitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.85)',
    fontWeight: '400' as const,
  },
  clearButton: {
    marginLeft: spacing.md,
    padding: spacing.sm,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  messagesList: {
    flex: 1,
    backgroundColor: '#000',
  },
  messagesContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xl,
  },
  messageContainer: {
    flexDirection: 'row' as const,
    marginBottom: spacing.lg,
    alignItems: 'flex-end' as const,
  },
  userMessageContainer: {
    justifyContent: 'flex-end' as const,
  },
  assistantMessageContainer: {
    justifyContent: 'flex-start' as const,
  },
  avatarContainer: {
    marginRight: spacing.sm,
    marginBottom: spacing.xs,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#fff',
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    ...shadows.sm,
  },
  avatarImage: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  messageBubble: {
    maxWidth: width * 0.75,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: 20,
    ...shadows.sm,
  },
  userMessageBubble: {
    backgroundColor: '#6C63FF',
    borderBottomRightRadius: 6,
  },
  assistantMessageBubble: {
    backgroundColor: '#fff',
    borderBottomLeftRadius: 6,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  messageText: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '400' as const,
  },
  userMessageText: {
    color: '#fff',
  },
  assistantMessageText: {
    color: '#2d3748',
  },
  messageContext: {
    marginTop: spacing.sm,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.3)',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 8,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  contextText: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.9)',
    fontWeight: '600' as const,
    textAlign: 'center' as const,
    letterSpacing: 0.3,
  },
  timestamp: {
    fontSize: 11,
    marginTop: spacing.sm,
    fontWeight: '500' as const,
  },
  userTimestamp: {
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'right' as const,
  },
  assistantTimestamp: {
    color: '#6c757d',
  },
  inputContainer: {
    padding: spacing.lg,
    backgroundColor: '#000',
    borderTopWidth: 1,
    borderTopColor: '#333',
    ...shadows.lg,
  },
  inputWrapper: {
    flexDirection: 'row' as const,
    alignItems: 'flex-end' as const,
    backgroundColor: '#1a1a1a',
    borderRadius: 25,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderWidth: 1,
    borderColor: '#333',
    ...shadows.sm,
  },
  textInput: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    maxHeight: 100,
    paddingVertical: spacing.sm,
    fontWeight: '400' as const,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#6C63FF',
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    marginLeft: spacing.sm,
    ...shadows.sm,
  },
  sendButtonDisabled: {
    backgroundColor: '#333',
  },
  errorText: {
    color: '#dc3545',
    fontSize: 12,
    textAlign: 'center' as const,
    marginTop: spacing.sm,
    fontWeight: '500' as const,
  },
};
