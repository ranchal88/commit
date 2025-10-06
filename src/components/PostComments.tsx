import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Animated, Easing } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing, typography, radius, shadows } from '../theme/tokens';
import StreakBadge from './StreakBadge';

export interface Comment {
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

export interface PostCommentsProps {
  post: {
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
  };
  comments: Comment[];
  onBack: () => void;
  onAddComment: (postId: string, content: string) => void;
  onLikeComment: (commentId: string) => void;
}

export default function PostComments({ 
  post, 
  comments, 
  onBack, 
  onAddComment, 
  onLikeComment 
}: PostCommentsProps) {
  const [newComment, setNewComment] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  
  // Animaciones
  const aHeader = useRef(new Animated.Value(0)).current;
  const aComments = useRef(new Animated.Value(0)).current;
  const aInput = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.stagger(100, [
      Animated.timing(aHeader, { toValue: 1, duration: 450, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.timing(aComments, { toValue: 1, duration: 450, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.timing(aInput, { toValue: 1, duration: 450, easing: Easing.out(Easing.cubic), useNativeDriver: true })
    ]).start();
  }, [aHeader, aComments, aInput]);

  const handleSendComment = () => {
    if (!newComment.trim()) return;
    onAddComment(post.id, newComment.trim());
    setNewComment('');
  };

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const commentTime = new Date(timestamp);
    const diffMs = now.getTime() - commentTime.getTime();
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

  // Ordenar comentarios de más reciente a más antiguo
  const sortedComments = [...comments].sort((a, b) => 
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  return (
    <View style={styles.container}>
      {/* Header con botón de volver */}
      <Animated.View style={[styles.header, { 
        opacity: aHeader, 
        transform: [{ translateY: aHeader.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }] 
      }]}>
        <TouchableOpacity onPress={onBack} style={styles.backButton} activeOpacity={0.7}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.white} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Comentarios</Text>
        <View style={styles.headerSpacer} />
      </Animated.View>

      {/* Post original */}
      <Animated.View style={[styles.originalPost, { 
        opacity: aComments, 
        transform: [{ translateY: aComments.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }] 
      }]}>
        <View style={styles.postHeader}>
          <View style={styles.userInfo}>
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
        <Text style={styles.postContent}>{post.content}</Text>
      </Animated.View>

      {/* Lista de comentarios */}
      <Animated.View style={[styles.commentsContainer, { 
        opacity: aComments, 
        transform: [{ translateY: aComments.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }] 
      }]}>
        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {sortedComments.map((comment) => (
            <View key={comment.id} style={styles.commentItem}>
              <View style={styles.commentHeader}>
                <View style={styles.userInfo}>
                  <View style={styles.avatar}>
                    <MaterialCommunityIcons name="account" size={20} color={colors.white} />
                  </View>
                  <View style={styles.userDetails}>
                    <View style={styles.nameRow}>
                      <Text style={styles.userName}>{comment.user.name}</Text>
                      <StreakBadge days={comment.user.streakDays} size="small" />
                    </View>
                    <Text style={styles.timeAgo}>{formatTimeAgo(comment.timestamp)}</Text>
                  </View>
                </View>
              </View>
              <Text style={styles.commentContent}>{comment.content}</Text>
              <View style={styles.commentActions}>
                <TouchableOpacity 
                  style={[styles.likeButton, comment.isLiked && styles.likeButtonActive]} 
                  onPress={() => onLikeComment(comment.id)}
                  activeOpacity={0.7}
                >
                  <MaterialCommunityIcons 
                    name={comment.isLiked ? "heart" : "heart-outline"} 
                    size={16} 
                    color={comment.isLiked ? colors.primary : colors.gray} 
                  />
                  <Text style={[styles.likeText, comment.isLiked && styles.likeTextActive]}>
                    {comment.likes}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
          
          {comments.length === 0 && (
            <View style={styles.emptyState}>
              <MaterialCommunityIcons name="comment-outline" size={48} color={colors.gray} />
              <Text style={styles.emptyTitle}>No hay comentarios aún</Text>
              <Text style={styles.emptySubtitle}>Sé el primero en comentar este post</Text>
            </View>
          )}
          
          <View style={styles.bottomSpacer} />
        </ScrollView>
      </Animated.View>

      {/* Input para nuevo comentario */}
      <Animated.View style={[styles.inputContainer, { 
        opacity: aInput, 
        transform: [{ translateY: aInput.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }] 
      }]}>
        <View style={styles.inputRow}>
          <TextInput
            placeholder="Escribe un comentario..."
            placeholderTextColor={colors.gray}
            value={newComment}
            onChangeText={setNewComment}
            style={styles.commentInput}
            multiline
            maxLength={300}
            returnKeyType="send"
            onSubmitEditing={handleSendComment}
          />
          <TouchableOpacity 
            onPress={handleSendComment} 
            style={[styles.sendButton, !newComment.trim() && styles.sendButtonDisabled]}
            disabled={!newComment.trim()}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons name="send" size={16} color={colors.white} />
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingTop: spacing.xl + spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    marginBottom: spacing.md,
    paddingBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: '#FFFFFF22',
    backgroundColor: '#000',
  },
  backButton: {
    padding: spacing.sm,
  },
  headerTitle: {
    flex: 1,
    fontSize: typography.sizes.lg,
    color: colors.white,
    fontFamily: typography.fontSemiBold,
    textAlign: 'center',
  },
  headerSpacer: {
    width: 40,
  },
  originalPost: {
    backgroundColor: '#0A0A0A',
    marginHorizontal: spacing.xl,
    marginVertical: spacing.lg,
    borderRadius: radius.lg,
    padding: spacing.lg,
    ...shadows.md,
  },
  postHeader: {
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
  postContent: {
    fontSize: typography.sizes.md,
    color: colors.white,
    fontFamily: typography.fontRegular,
    lineHeight: 22,
  },
  commentsContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.xl,
  },
  commentItem: {
    backgroundColor: '#0A0A0A',
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  commentHeader: {
    marginBottom: spacing.sm,
  },
  commentContent: {
    fontSize: typography.sizes.md,
    color: colors.white,
    fontFamily: typography.fontRegular,
    lineHeight: 20,
    marginBottom: spacing.sm,
  },
  commentActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  likeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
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
  inputContainer: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: '#111',
    backgroundColor: '#000',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: '#0A0A0A',
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  commentInput: {
    flex: 1,
    fontSize: typography.sizes.md,
    color: colors.white,
    fontFamily: typography.fontRegular,
    maxHeight: 100,
    marginRight: spacing.sm,
  },
  sendButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    padding: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: colors.grayDark,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xl,
  },
  emptyTitle: {
    fontSize: typography.sizes.lg,
    color: colors.white,
    fontFamily: typography.fontSemiBold,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  emptySubtitle: {
    fontSize: typography.sizes.md,
    color: colors.gray,
    fontFamily: typography.fontRegular,
    textAlign: 'center',
  },
  bottomSpacer: {
    height: 20,
  },
});
