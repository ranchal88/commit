import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Animated, Easing, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing, typography, radius, shadows } from '../theme/tokens';
import PrivateChat from './PrivateChat';
import StreakBadge from './StreakBadge';

export interface Friend {
  id: string;
  name: string;
  avatar: string;
  streakDays: number;
  isOnline: boolean;
  lastSeen?: string;
}

export default function FriendsTab() {
  const [friends, setFriends] = useState<Friend[]>([]);
  const [selectedFriend, setSelectedFriend] = useState<Friend | null>(null);
  const [showChat, setShowChat] = useState(false);
  
  // Animaciones
  const aList = useRef(new Animated.Value(0)).current;

  // Datos mock para demostración
  useEffect(() => {
    const mockFriends: Friend[] = [
      {
        id: '1',
        name: 'Alex_R',
        avatar: '',
        streakDays: 15,
        isOnline: true,
      },
      {
        id: '2',
        name: 'Miguel_92',
        avatar: '',
        streakDays: 7,
        isOnline: false,
        lastSeen: 'hace 2 horas'
      },
      {
        id: '3',
        name: 'Sofia_M',
        avatar: '',
        streakDays: 23,
        isOnline: true,
      },
      {
        id: '4',
        name: 'Carlos_L',
        avatar: '',
        streakDays: 45,
        isOnline: false,
        lastSeen: 'hace 1 día'
      },
      {
        id: '5',
        name: 'Ana_P',
        avatar: '',
        streakDays: 3,
        isOnline: true,
      }
    ];
    
    setFriends(mockFriends);
  }, []);

  // Animación de entrada
  useEffect(() => {
    Animated.timing(aList, { 
      toValue: 1, 
      duration: 450, 
      easing: Easing.out(Easing.cubic), 
      useNativeDriver: true 
    }).start();
  }, [aList]);

  const handleFriendPress = (friend: Friend) => {
    setSelectedFriend(friend);
    setShowChat(true);
  };

  const handleAvatarPress = (friend: Friend) => {
    Alert.alert(
      'Opciones de amistad',
      `¿Qué quieres hacer con ${friend.name}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Eliminar amigo', 
          style: 'destructive',
          onPress: () => handleRemoveFriend(friend.id)
        },
      ]
    );
  };

  const handleRemoveFriend = (friendId: string) => {
    Alert.alert(
      'Confirmar',
      '¿Estás seguro de que quieres eliminar a este amigo?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Eliminar', 
          style: 'destructive',
          onPress: () => {
            setFriends(prev => prev.filter(friend => friend.id !== friendId));
          }
        },
      ]
    );
  };

  const closeChat = () => {
    setShowChat(false);
    setSelectedFriend(null);
  };

  if (friends.length === 0) {
    return (
      <Animated.View style={[styles.container, { opacity: aList }]}>
        <View style={styles.emptyState}>
          <MaterialCommunityIcons name="account-group-outline" size={64} color={colors.gray} />
          <Text style={styles.emptyTitle}>No tienes amigos aún</Text>
          <Text style={styles.emptySubtitle}>
            Ve a la pestaña "Solicitudes" para aceptar invitaciones o busca usuarios en el foro para hacer nuevos amigos.
          </Text>
        </View>
      </Animated.View>
    );
  }

  return (
    <Animated.View style={[styles.container, { opacity: aList }]}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {friends.map((friend) => (
          <TouchableOpacity
            key={friend.id}
            style={styles.friendItem}
            onPress={() => handleFriendPress(friend)}
            activeOpacity={0.7}
          >
            <View style={styles.friendInfo}>
              <TouchableOpacity 
                style={styles.avatarContainer}
                onPress={() => handleAvatarPress(friend)}
                activeOpacity={0.8}
              >
                <View style={[styles.avatar, friend.isOnline && styles.avatarOnline]}>
                  <MaterialCommunityIcons name="account" size={24} color={colors.white} />
                </View>
                {friend.isOnline && <View style={styles.onlineIndicator} />}
              </TouchableOpacity>
              
              <View style={styles.friendDetails}>
                <View style={styles.nameRow}>
                  <Text style={styles.friendName}>{friend.name}</Text>
                  <StreakBadge days={friend.streakDays} size="small" />
                </View>
                <Text style={styles.statusText}>
                  {friend.isOnline ? 'En línea' : `Última vez ${friend.lastSeen}`}
                </Text>
              </View>
            </View>
            
            <TouchableOpacity 
              style={styles.chatButton}
              onPress={() => handleFriendPress(friend)}
            >
              <MaterialCommunityIcons name="message-outline" size={20} color={colors.white} />
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
        
        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Chat privado modal */}
      {showChat && selectedFriend && (
        <PrivateChat 
          friend={selectedFriend}
          onClose={closeChat}
        />
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.xl,
  },
  scrollContent: {
    paddingTop: spacing.md,
  },
  friendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#0A0A0A',
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.md,
  },
  friendInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: spacing.md,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#111',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.white,
  },
  avatarOnline: {
    borderColor: colors.primary,
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.primary,
    borderWidth: 2,
    borderColor: '#000',
  },
  friendDetails: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  friendName: {
    fontSize: typography.sizes.md,
    color: colors.white,
    fontFamily: typography.fontSemiBold,
    marginRight: spacing.sm,
  },
  statusText: {
    fontSize: typography.sizes.sm,
    color: colors.gray,
    fontFamily: typography.fontRegular,
  },
  chatButton: {
    backgroundColor: '#111',
    borderRadius: radius.full,
    padding: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  emptyTitle: {
    fontSize: typography.sizes.lg,
    color: colors.white,
    fontFamily: typography.fontSemiBold,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: typography.sizes.md,
    color: colors.gray,
    fontFamily: typography.fontRegular,
    textAlign: 'center',
    lineHeight: 22,
  },
  bottomSpacer: {
    height: 20,
  },
});

