import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing, typography, radius, shadows } from '../theme/tokens';
import StreakBadge from './StreakBadge';

export interface CommunityPostData {
  id: string;
  user: {
    name: string;
    avatar: string;
    streakDays: number;
  };
  content: string;
  timestamp: string;
  likes: number;
  isLiked: boolean;
}

interface CommunityPostProps {
  post: CommunityPostData;
  onLike: (postId: string) => void;
  onPress?: (post: CommunityPostData) => void;
}

export default function CommunityPost({ post, onLike, onPress }: CommunityPostProps) {
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [likeCount, setLikeCount] = useState(post.likes);

  const handleLike = () => {
    const newLikedState = !isLiked;
    setIsLiked(newLikedState);
    setLikeCount(prev => newLikedState ? prev + 1 : prev - 1);
    onLike(post.id);
  };

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const postTime = new Date(timestamp);
    const diffMs = now.getTime() - postTime.getTime();
    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMinutes < 60) {
      return `${diffMinutes}m`;
    } else if (diffHours < 24) {
      return `${diffHours}h`;
    } else {
      return `${diffDays}d`;
    }
  };

  return (
    <TouchableOpacity 
      style={styles.container} 
      onPress={() => onPress?.(post)}
      activeOpacity={0.95}
    >
      {/* Header del post */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          {/* Avatar del usuario */}
          <View style={styles.avatar}>
            <MaterialCommunityIcons name="account" size={24} color={colors.white} />
          </View>
          
          <View style={styles.userDetails}>
            <View style={styles.nameRow}>
              <Text style={styles.userName}>{post.user.name}</Text>
              <StreakBadge days={post.user.streakDays} size="small" />
            </View>
            <Text style={styles.timeAgo}>{formatTimeAgo(post.timestamp)}</Text>
          </View>
        </View>
      </View>

      {/* Contenido del mensaje */}
      <View style={styles.content}>
        <Text style={styles.messageText}>{post.content}</Text>
      </View>

      {/* Acciones del post */}
      <View style={styles.actions}>
        <TouchableOpacity 
          style={[styles.likeButton, isLiked && styles.likeButtonActive]} 
          onPress={handleLike}
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons 
            name={isLiked ? "heart" : "heart-outline"} 
            size={18} 
            color={isLiked ? colors.primary : colors.gray} 
          />
          <Text style={[styles.likeText, isLiked && styles.likeTextActive]}>
            {likeCount}
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0A0A0A',
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.md,
  },
  header: {
    marginBottom: spacing.md,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#111',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
    borderWidth: 2,
    borderColor: colors.white,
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
  content: {
    marginBottom: spacing.md,
  },
  messageText: {
    fontSize: typography.sizes.md,
    color: colors.white,
    fontFamily: typography.fontRegular,
    lineHeight: 22,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  likeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    backgroundColor: '#111',
  },
  likeButtonActive: {
    backgroundColor: colors.primary + '20',
  },
  likeText: {
    fontSize: typography.sizes.sm,
    color: colors.gray,
    fontFamily: typography.fontMedium,
    marginLeft: spacing.xs,
  },
  likeTextActive: {
    color: colors.primary,
  },
});

