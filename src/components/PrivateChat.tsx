import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Modal, KeyboardAvoidingView, Platform, ScrollView, Animated, Easing } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing, typography, radius, shadows } from '../theme/tokens';
import { Friend } from './FriendsTab';
import StreakBadge from './StreakBadge';

export interface ChatMessage {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
  isOwn: boolean;
}

interface PrivateChatProps {
  friend: Friend;
  onClose: () => void;
}

export default function PrivateChat({ friend, onClose }: PrivateChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const scrollViewRef = useRef<ScrollView>(null);
  
  // Animaciones
  const modalAnim = useRef(new Animated.Value(0)).current;
  const inputAnim = useRef(new Animated.Value(0)).current;

  // Datos mock para demostración
  useEffect(() => {
    const mockMessages: ChatMessage[] = [
      {
        id: '1',
        senderId: friend.id,
        content: '¡Hola! ¿Cómo vas con tu streak?',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        isOwn: false,
      },
      {
        id: '2',
        senderId: 'me',
        content: '¡Hola! Muy bien, llevo 6 días. ¿Y tú?',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000 + 60000).toISOString(),
        isOwn: true,
      },
      {
        id: '3',
        senderId: friend.id,
        content: 'Genial! Yo llevo 15 días ya. Los primeros días fueron los más difíciles.',
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
        isOwn: false,
      },
      {
        id: '4',
        senderId: 'me',
        content: '¡Increíble! Tienes razón, los primeros días son duros pero después se hace más fácil.',
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000 + 30000).toISOString(),
        isOwn: true,
      },
    ];
    
    setMessages(mockMessages);
  }, [friend.id]);

  // Animaciones de entrada
  useEffect(() => {
    Animated.parallel([
      Animated.timing(modalAnim, { 
        toValue: 1, 
        duration: 300, 
        easing: Easing.out(Easing.cubic), 
        useNativeDriver: true 
      }),
      Animated.timing(inputAnim, { 
        toValue: 1, 
        duration: 400, 
        delay: 200,
        easing: Easing.out(Easing.cubic), 
        useNativeDriver: true 
      })
    ]).start();
  }, [modalAnim, inputAnim]);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    
    const message: ChatMessage = {
      id: Date.now().toString(),
      senderId: 'me',
      content: newMessage.trim(),
      timestamp: new Date().toISOString(),
      isOwn: true,
    };
    
    setMessages(prev => [...prev, message]);
    setNewMessage('');
    
    // Scroll al final
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('es-ES', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const handleClose = () => {
    Animated.timing(modalAnim, { 
      toValue: 0, 
      duration: 200, 
      easing: Easing.in(Easing.cubic), 
      useNativeDriver: true 
    }).start(() => {
      onClose();
    });
  };

  return (
    <Modal
      visible={true}
      animationType="none"
      transparent={true}
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.modalContainer}
      >
        <Animated.View 
          style={[
            styles.chatContainer,
            {
              opacity: modalAnim,
              transform: [{ 
                translateY: modalAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [300, 0]
                })
              }]
            }
          ]}
        >
          {/* Header del chat */}
          <View style={styles.chatHeader}>
            <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
              <MaterialCommunityIcons name="close" size={24} color={colors.white} />
            </TouchableOpacity>
            
            <View style={styles.friendInfo}>
              <View style={[styles.avatar, friend.isOnline && styles.avatarOnline]}>
                <MaterialCommunityIcons name="account" size={20} color={colors.white} />
              </View>
              <View style={styles.friendDetails}>
                <Text style={styles.friendName}>{friend.name}</Text>
                <Text style={styles.statusText}>
                  {friend.isOnline ? 'En línea' : `Última vez ${friend.lastSeen}`}
                </Text>
              </View>
            </View>
            
            <StreakBadge days={friend.streakDays} size="small" />
          </View>

          {/* Lista de mensajes */}
          <ScrollView 
            ref={scrollViewRef}
            style={styles.messagesContainer}
            contentContainerStyle={styles.messagesContent}
            showsVerticalScrollIndicator={false}
          >
            {messages.map((message) => (
              <View
                key={message.id}
                style={[
                  styles.messageContainer,
                  message.isOwn ? styles.messageOwn : styles.messageOther
                ]}
              >
                <View
                  style={[
                    styles.messageBubble,
                    message.isOwn ? styles.messageBubbleOwn : styles.messageBubbleOther
                  ]}
                >
                  <Text style={[
                    styles.messageText,
                    message.isOwn ? styles.messageTextOwn : styles.messageTextOther
                  ]}>
                    {message.content}
                  </Text>
                  <Text style={[
                    styles.messageTime,
                    message.isOwn ? styles.messageTimeOwn : styles.messageTimeOther
                  ]}>
                    {formatTime(message.timestamp)}
                  </Text>
                </View>
              </View>
            ))}
          </ScrollView>

          {/* Input de mensaje */}
          <Animated.View 
            style={[
              styles.inputContainer,
              {
                opacity: inputAnim,
                transform: [{ 
                  translateY: inputAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [50, 0]
                  })
                }]
              }
            ]}
          >
            <View style={styles.inputRow}>
              <TextInput
                placeholder="Escribe un mensaje..."
                placeholderTextColor={colors.gray}
                value={newMessage}
                onChangeText={setNewMessage}
                style={styles.messageInput}
                multiline
                maxLength={500}
                returnKeyType="send"
                onSubmitEditing={handleSendMessage}
              />
              <TouchableOpacity 
                onPress={handleSendMessage} 
                style={[styles.sendButton, !newMessage.trim() && styles.sendButtonDisabled]}
                disabled={!newMessage.trim()}
              >
                <MaterialCommunityIcons name="send" size={16} color={colors.white} />
              </TouchableOpacity>
            </View>
          </Animated.View>
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'flex-end',
  },
  chatContainer: {
    backgroundColor: '#000',
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    height: '85%',
    ...shadows.md,
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#FFFFFF22',
  },
  closeButton: {
    marginRight: spacing.md,
  },
  friendInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#111',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.white,
    marginRight: spacing.md,
  },
  avatarOnline: {
    borderColor: colors.primary,
  },
  friendDetails: {
    flex: 1,
  },
  friendName: {
    fontSize: typography.sizes.md,
    color: colors.white,
    fontFamily: typography.fontSemiBold,
    marginBottom: spacing.xs,
  },
  statusText: {
    fontSize: typography.sizes.sm,
    color: colors.gray,
    fontFamily: typography.fontRegular,
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  messagesContent: {
    paddingVertical: spacing.md,
  },
  messageContainer: {
    marginBottom: spacing.md,
  },
  messageOwn: {
    alignItems: 'flex-end',
  },
  messageOther: {
    alignItems: 'flex-start',
  },
  messageBubble: {
    maxWidth: '80%',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.lg,
  },
  messageBubbleOwn: {
    backgroundColor: colors.primary,
    borderBottomRightRadius: radius.sm,
  },
  messageBubbleOther: {
    backgroundColor: '#111',
    borderBottomLeftRadius: radius.sm,
  },
  messageText: {
    fontSize: typography.sizes.md,
    fontFamily: typography.fontRegular,
    lineHeight: 20,
    marginBottom: spacing.xs,
  },
  messageTextOwn: {
    color: colors.white,
  },
  messageTextOther: {
    color: colors.white,
  },
  messageTime: {
    fontSize: typography.sizes.xs,
    fontFamily: typography.fontRegular,
  },
  messageTimeOwn: {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  messageTimeOther: {
    color: colors.gray,
  },
  inputContainer: {
    padding: spacing.lg,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#FFFFFF22',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.md,
  },
  messageInput: {
    flex: 1,
    fontSize: typography.sizes.md,
    color: colors.white,
    fontFamily: typography.fontRegular,
    backgroundColor: '#111',
    borderRadius: radius.md,
    padding: spacing.md,
    minHeight: 44,
    maxHeight: 100,
    textAlignVertical: 'top',
  },
  sendButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    padding: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 44,
    minHeight: 44,
  },
  sendButtonDisabled: {
    backgroundColor: colors.grayDark,
    opacity: 0.5,
  },
});
