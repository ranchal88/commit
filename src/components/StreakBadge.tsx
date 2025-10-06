import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import MaskedView from '@react-native-masked-view/masked-view';
import { colors, spacing, typography, radius } from '../theme/tokens';

interface StreakBadgeProps {
  days: number;
  size?: 'small' | 'medium' | 'large';
}

export default function StreakBadge({ days, size = 'medium' }: StreakBadgeProps) {
  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return {
          container: styles.containerSmall,
          text: styles.textSmall,
          icon: 12,
        };
      case 'large':
        return {
          container: styles.containerLarge,
          text: styles.textLarge,
          icon: 20,
        };
      default:
        return {
          container: styles.containerMedium,
          text: styles.textMedium,
          icon: 16,
        };
    }
  };

  const sizeStyles = getSizeStyles();

  return (
    <View style={[styles.container, sizeStyles.container]}>
      <MaterialCommunityIcons 
        name="fire" 
        size={sizeStyles.icon} 
        color="#4ADE80" 
      />
      <GradientText text={days.toString()} textStyle={[styles.text, sizeStyles.text]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary + '20',
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  containerSmall: {
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
  },
  containerMedium: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  containerLarge: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  text: {
    fontFamily: typography.fontSemiBold,
    marginLeft: spacing.xs,
  },
  textSmall: {
    fontSize: typography.sizes.xs,
  },
  textMedium: {
    fontSize: typography.sizes.sm,
  },
  textLarge: {
    fontSize: typography.sizes.md,
  },
});

function GradientText({ text, textStyle }: { text: string; textStyle: any }) {
  return (
    <MaskedView maskElement={<Text style={[textStyle, { backgroundColor: 'transparent' }]}>{text}</Text>}>
      <LinearGradient colors={["#257876", "#4ADE80", "#FFFFFF"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
        <Text style={[textStyle, { opacity: 0 }]}> {text} </Text>
      </LinearGradient>
    </MaskedView>
  );
}
