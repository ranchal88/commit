import { StyleSheet } from 'react-native';
import { colors, spacing, typography, radius, shadows } from '../../theme/tokens';

export const communityStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingTop: spacing.xl + spacing.sm,
  },
  tabContainer: {
    flex: 1,
    paddingHorizontal: spacing.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
    paddingBottom: spacing.sm,
    paddingHorizontal: spacing.xl,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#FFFFFF22',
    backgroundColor: '#000',
  },
  logo: {
    width: 36,
    height: 36,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  communityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    ...shadows.sm,
  },
  communityBadgeText: {
    fontSize: typography.sizes.md,
    color: colors.white,
    fontFamily: typography.fontMedium,
  },
  backButton: {
    backgroundColor: '#111',
    borderRadius: radius.full,
    padding: spacing.sm,
    ...shadows.sm,
  },
  tabsContainer: {
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.md,
  },
  tabsRow: {
    flexDirection: 'row',
    backgroundColor: '#111',
    borderRadius: radius.lg,
    padding: spacing.xs,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.md,
    gap: spacing.sm,
  },
  tabActive: {
    backgroundColor: '#FFFFFF15', // Color minimalista: blanco con transparencia
  },
  tabText: {
    fontSize: typography.sizes.sm,
    color: colors.gray,
    fontFamily: typography.fontMedium,
  },
  tabTextActive: {
    color: colors.white,
    fontFamily: typography.fontSemiBold,
  },
  inputContainer: {
    backgroundColor: '#0A0A0A',
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.md,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.md,
  },
  postInput: {
    flex: 1,
    fontSize: typography.sizes.md,
    color: colors.white,
    fontFamily: typography.fontRegular,
    backgroundColor: '#111',
    borderRadius: radius.md,
    padding: spacing.md,
    minHeight: 80,
    maxHeight: 120,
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
  postsContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xl,
  },
  bottomSpacer: {
    height: 20,
  },
});

