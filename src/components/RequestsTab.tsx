import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Animated, Easing, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing, typography, radius, shadows } from '../theme/tokens';
import StreakBadge from './StreakBadge';

export interface FriendRequest {
  id: string;
  user: {
    id: string;
    name: string;
    avatar: string;
    streakDays: number;
  };
  timestamp: string;
  message?: string;
}

export default function RequestsTab() {
  const [requests, setRequests] = useState<FriendRequest[]>([]);
  
  // Animaciones
  const aList = useRef(new Animated.Value(0)).current;

  // Datos mock para demostración
  useEffect(() => {
    const mockRequests: FriendRequest[] = [
      {
        id: '1',
        user: {
          id: 'user1',
          name: 'Luis_M',
          avatar: '',
          streakDays: 12
        },
        timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(), // 30 min atrás
        message: 'Hola! Vi tu post en el foro y me gustaría conectar contigo. También estoy en este camino.'
      },
      {
        id: '2',
        user: {
          id: 'user2',
          name: 'María_S',
          avatar: '',
          streakDays: 8
        },
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 horas atrás
        message: '¡Hola! Me gustaría tener más apoyo en mi proceso. ¿Podemos ser amigos?'
      },
      {
        id: '3',
        user: {
          id: 'user3',
          name: 'David_K',
          avatar: '',
          streakDays: 25
        },
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 horas atrás
      },
      {
        id: '4',
        user: {
          id: 'user4',
          name: 'Laura_P',
          avatar: '',
          streakDays: 5
        },
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), // 6 horas atrás
        message: 'Necesito apoyo y motivación. ¿Te gustaría ser mi amigo en esta app?'
      },
      {
        id: '5',
        user: {
          id: 'user5',
          name: 'Roberto_A',
          avatar: '',
          streakDays: 18
        },
        timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), // 12 horas atrás
      }
    ];
    
    setRequests(mockRequests);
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

  const handleAcceptRequest = (requestId: string) => {
    Alert.alert(
      'Solicitud aceptada',
      '¡Ahora sois amigos! Podéis chatear desde la pestaña "Amigos".',
      [{ text: 'Perfecto', onPress: () => {
        setRequests(prev => prev.filter(req => req.id !== requestId));
      }}]
    );
  };

  const handleRejectRequest = (requestId: string) => {
    Alert.alert(
      'Rechazar solicitud',
      '¿Estás seguro de que quieres rechazar esta solicitud de amistad?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Rechazar', 
          style: 'destructive',
          onPress: () => {
            setRequests(prev => prev.filter(req => req.id !== requestId));
          }
        },
      ]
    );
  };

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const requestTime = new Date(timestamp);
    const diffMs = now.getTime() - requestTime.getTime();
    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMinutes < 60) {
      return `hace ${diffMinutes}m`;
    } else if (diffHours < 24) {
      return `hace ${diffHours}h`;
    } else {
      return `hace ${diffDays}d`;
    }
  };

  if (requests.length === 0) {
    return (
      <Animated.View style={[styles.container, { opacity: aList }]}>
        <View style={styles.emptyState}>
          <MaterialCommunityIcons name="account-plus-outline" size={64} color={colors.gray} />
          <Text style={styles.emptyTitle}>No hay solicitudes pendientes</Text>
          <Text style={styles.emptySubtitle}>
            Cuando alguien te envíe una solicitud de amistad, aparecerá aquí.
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
        {requests.map((request) => (
          <View key={request.id} style={styles.requestItem}>
            <View style={styles.requestHeader}>
              <View style={styles.userInfo}>
                <View style={styles.avatar}>
                  <MaterialCommunityIcons name="account" size={24} color={colors.white} />
                </View>
                
                <View style={styles.userDetails}>
                  <View style={styles.nameRow}>
                    <Text style={styles.userName}>{request.user.name}</Text>
                    <StreakBadge days={request.user.streakDays} size="small" />
                  </View>
                  <Text style={styles.timeAgo}>{formatTimeAgo(request.timestamp)}</Text>
                </View>
              </View>
            </View>

            {request.message && (
              <View style={styles.messageContainer}>
                <Text style={styles.requestMessage}>"{request.message}"</Text>
              </View>
            )}

            <View style={styles.actionsRow}>
              <TouchableOpacity 
                style={styles.rejectButton}
                onPress={() => handleRejectRequest(request.id)}
                activeOpacity={0.7}
              >
                <MaterialCommunityIcons name="close" size={18} color={colors.white} />
                <Text style={styles.rejectButtonText}>Rechazar</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.acceptButton}
                onPress={() => handleAcceptRequest(request.id)}
                activeOpacity={0.7}
              >
                <MaterialCommunityIcons name="check" size={18} color={colors.black} />
                <Text style={styles.acceptButtonText}>Aceptar</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
        
        <View style={styles.bottomSpacer} />
      </ScrollView>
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
  requestItem: {
    backgroundColor: '#0A0A0A',
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.md,
  },
  requestHeader: {
    marginBottom: spacing.md,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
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
    marginRight: spacing.md,
  },
  userDetails: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  userName: {
    fontSize: typography.sizes.md,
    color: colors.white,
    fontFamily: typography.fontSemiBold,
    marginRight: spacing.sm,
  },
  timeAgo: {
    fontSize: typography.sizes.sm,
    color: colors.gray,
    fontFamily: typography.fontRegular,
  },
  messageContainer: {
    backgroundColor: '#111',
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  requestMessage: {
    fontSize: typography.sizes.md,
    color: colors.white,
    fontFamily: typography.fontRegular,
    lineHeight: 20,
    fontStyle: 'italic',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  rejectButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.grayDark,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  rejectButtonText: {
    fontSize: typography.sizes.md,
    color: colors.white,
    fontFamily: typography.fontMedium,
  },
  acceptButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  acceptButtonText: {
    fontSize: typography.sizes.md,
    color: colors.black,
    fontFamily: typography.fontMedium,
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

