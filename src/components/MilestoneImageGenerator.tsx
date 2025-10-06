import React, { forwardRef } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, typography, spacing, radius } from '../theme/tokens';

const { width: screenWidth } = Dimensions.get('window');
const CARD_WIDTH = screenWidth - 40;
const CARD_HEIGHT = 400;

interface MilestoneImageGeneratorProps {
  milestone: {
    day: number;
    name: string;
    phase: string;
  };
  phaseData: {
    title: string;
    description: string;
    color: [string, string];
  };
}

const MilestoneImageGenerator = forwardRef<View, MilestoneImageGeneratorProps>(
  ({ milestone, phaseData }, ref) => {
    return (
      <View ref={ref} style={styles.container}>
        <LinearGradient
          colors={phaseData.color}
          style={styles.gradient}
        >
          {/* Header con logo y título */}
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <MaterialCommunityIcons name="fire" size={24} color="#fff" />
            </View>
            <Text style={styles.appName}>Commit</Text>
          </View>

          {/* Contenido principal */}
          <View style={styles.content}>
            {/* Badge de días */}
            <View style={styles.daysBadge}>
              <Text style={styles.daysNumber}>{milestone.day}</Text>
              <Text style={styles.daysLabel}>días</Text>
            </View>

            {/* Título del milestone */}
            <Text style={styles.milestoneTitle}>{phaseData.title}</Text>
            
            {/* Fase */}
            <Text style={styles.phaseText}>{milestone.phase}</Text>

            {/* Descripción corta */}
            <Text style={styles.description} numberOfLines={3}>
              {phaseData.description}
            </Text>

            {/* Footer con iconos */}
            <View style={styles.footer}>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons name="medal" size={20} color="#fff" />
                <Text style={styles.footerText}>Logro</Text>
              </View>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons name="fire" size={20} color="#fff" />
                <Text style={styles.footerText}>Racha</Text>
              </View>
              <View style={styles.iconContainer}>
                <MaterialCommunityIcons name="heart" size={20} color="#fff" />
                <Text style={styles.footerText}>Vida</Text>
              </View>
            </View>
          </View>

          {/* Patrón decorativo */}
          <View style={styles.pattern}>
            <View style={styles.patternCircle} />
            <View style={[styles.patternCircle, styles.patternCircle2]} />
            <View style={[styles.patternCircle, styles.patternCircle3]} />
          </View>
        </LinearGradient>
      </View>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: radius.xl,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  gradient: {
    flex: 1,
    padding: spacing.xl,
    position: 'relative',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  logoContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  appName: {
    fontSize: typography.sizes.xl,
    color: '#fff',
    fontFamily: typography.fontBold,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  daysBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: radius.full,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    alignItems: 'center',
    minWidth: 120,
  },
  daysNumber: {
    fontSize: 48,
    color: '#fff',
    fontFamily: typography.fontBold,
    lineHeight: 48,
  },
  daysLabel: {
    fontSize: typography.sizes.md,
    color: 'rgba(255, 255, 255, 0.8)',
    fontFamily: typography.fontMedium,
    marginTop: -spacing.xs,
  },
  milestoneTitle: {
    fontSize: typography.sizes.xxl,
    color: '#fff',
    fontFamily: typography.fontBold,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  phaseText: {
    fontSize: typography.sizes.lg,
    color: 'rgba(255, 255, 255, 0.9)',
    fontFamily: typography.fontSemiBold,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  description: {
    fontSize: typography.sizes.md,
    color: 'rgba(255, 255, 255, 0.8)',
    fontFamily: typography.fontRegular,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: spacing.xl,
    paddingHorizontal: spacing.md,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 'auto',
  },
  iconContainer: {
    alignItems: 'center',
    flex: 1,
  },
  footerText: {
    fontSize: typography.sizes.sm,
    color: 'rgba(255, 255, 255, 0.8)',
    fontFamily: typography.fontMedium,
    marginTop: spacing.xs,
  },
  pattern: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 200,
    height: 200,
    opacity: 0.1,
  },
  patternCircle: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#fff',
  },
  patternCircle2: {
    top: 40,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  patternCircle3: {
    top: 80,
    right: 60,
    width: 40,
    height: 40,
    borderRadius: 20,
  },
});

export default MilestoneImageGenerator;
