import { StyleSheet, Dimensions } from 'react-native';
import { colors, spacing, typography, radius, shadows } from '../../theme/tokens';

const { width, height } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingTop: spacing.xl + spacing.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
    paddingBottom: spacing.sm,
    paddingHorizontal: spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: '#FFFFFF22',
    backgroundColor: '#000',
    zIndex: 10,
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
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    ...shadows.sm,
  },
  headerTitle: {
    fontSize: typography.sizes.md,
    color: colors.white,
    fontFamily: typography.fontSemiBold,
  },
  backButton: {
    backgroundColor: '#111',
    borderRadius: radius.full,
    padding: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm,
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: spacing.lg, // Menos padding inferior
    minHeight: height * 1.02, // Scroll vertical extremadamente limitado
  },
  backgroundContainer: {
    width: '100%',
    height: height * 0.25, // Altura original del SVG
    marginBottom: 0, // Sin margen inferior
  },
  svgContainer: {
    width: '100%',
    height: '100%',
    opacity: 1, // Sin opacidad para que se vea bien
    transform: [{ scale: 0.4 }],
  },
  gradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  actionsContainer: {
    position: 'absolute',
    top: 0, // Desde el inicio del SVG
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    height: height * 0.25, // Misma altura que el SVG
    zIndex: 2,
  },
  leftColumn: {
    alignItems: 'center',
    gap: spacing.lg, // Espacio entre botones verticalmente
  },
  rightColumn: {
    alignItems: 'center',
    gap: spacing.lg, // Espacio entre botones verticalmente
  },
  actionContainer: {
    alignItems: 'center',
    gap: spacing.xs, // Reducido gap
    maxWidth: 60, // Reducido ancho
    minWidth: 60,
  },
  actionCircle: {
    width: 40, // Reducido tamaño
    height: 40,
    borderRadius: 20,
    backgroundColor: '#000',
    borderWidth: 2,
    borderColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm, // Sombra más pequeña
  },
  actionLabel: {
    fontSize: 10,
    color: '#BBBBBB',
    fontFamily: typography.fontMedium,
    textAlign: 'center',
    lineHeight: 12,
  },
  avatarImage: {
    width: 24, // Reducido tamaño
    height: 24,
    borderRadius: 12,
  },
  articlesContainer: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm, // Solo un pequeño espacio después del SVG
    paddingBottom: spacing.sm, // Muy poco espacio inferior
    zIndex: 1,
  },
  articlesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md, // Reducido margen
  },
  articleCard: {
    flex: 1,
    backgroundColor: '#0A0A0A',
    borderRadius: radius.md, // Reducido radio
    padding: spacing.md, // Reducido padding
    marginHorizontal: spacing.xs,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#222',
    ...shadows.sm, // Sombra más pequeña
  },
  articleIcon: {
    width: 40, // Reducido tamaño
    height: 40,
    borderRadius: 20,
    backgroundColor: '#111',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs, // Reducido margen
    borderWidth: 1, // Reducido borde
    borderColor: '#333',
  },
      articleTitle: {
        fontSize: typography.sizes.sm, // Aumentado tamaño
        color: colors.white,
        fontFamily: typography.fontSemiBold,
        textAlign: 'center',
        marginBottom: 2, // Reducido margen
        lineHeight: 16, // Aumentado line height
      },
      articleSubtitle: {
        fontSize: typography.sizes.xs, // Aumentado tamaño
        color: colors.gray,
        fontFamily: typography.fontRegular,
        textAlign: 'center',
      },
  // Colores temáticos para cada artículo
  brainCard: {
    borderColor: '#4ADE8020',
    backgroundColor: '#0A0A0A',
  },
  habitsCard: {
    borderColor: '#6C63FF20',
    backgroundColor: '#0A0A0A',
  },
  energyCard: {
    borderColor: '#FFB80020',
    backgroundColor: '#0A0A0A',
  },
  healthCard: {
    borderColor: '#FF6B6B20',
    backgroundColor: '#0A0A0A',
  },
  adventureCard: {
    borderColor: '#00D4FF20',
    backgroundColor: '#0A0A0A',
  },
  changeCard: {
    borderColor: '#9C27B020',
    backgroundColor: '#0A0A0A',
  },
  // Estilos para la sección Test de Velocidad
  speedTestSection: {
    backgroundColor: '#111',
    marginHorizontal: spacing.md,
    marginTop: spacing.xs, // Muy poco espacio superior
    marginBottom: spacing.lg,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: '#333',
    ...shadows.md,
  },
      speedTestStats: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: spacing.md,
      },
  statCard: {
    width: '30%',
    alignItems: 'center',
    backgroundColor: '#000',
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: '#333',
  },
      statValue: {
        fontSize: typography.sizes.md,
        color: colors.white,
        fontFamily: typography.fontBold,
        marginBottom: 4,
      },
      statLabel: {
        fontSize: 9,
        color: colors.gray,
        fontFamily: typography.fontRegular,
        textAlign: 'center',
      },
  speedTestButton: {
    backgroundColor: '#6C63FF',
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  speedTestButtonText: {
    fontSize: typography.sizes.md,
    color: colors.white,
    fontFamily: typography.fontSemiBold,
  },
});

