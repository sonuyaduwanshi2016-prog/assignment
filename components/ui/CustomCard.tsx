import { Colors } from '@/constants/colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import {
    TouchableOpacity,
    TouchableOpacityProps,
    View,
    ViewStyle
} from 'react-native';

interface CustomCardProps extends TouchableOpacityProps {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'outlined';
  padding?: 'none' | 'small' | 'medium' | 'large';
  margin?: 'none' | 'small' | 'medium' | 'large';
  borderRadius?: 'none' | 'small' | 'medium' | 'large';
  onPress?: () => void;
  style?: ViewStyle;
}

export function CustomCard({
  children,
  variant = 'default',
  padding = 'medium',
  margin = 'none',
  borderRadius = 'medium',
  onPress,
  style,
  ...touchableProps
}: CustomCardProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const getCardStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      backgroundColor: colors.surface,
    };

    const variantStyles: Record<string, ViewStyle> = {
      default: {
        backgroundColor: colors.surface,
      },
      elevated: {
        backgroundColor: colors.surface,
        shadowColor: colors.text,
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      },
      outlined: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
      },
    };

    const paddingStyles: Record<string, ViewStyle> = {
      none: {},
      small: { padding: 8 },
      medium: { padding: 16 },
      large: { padding: 24 },
    };

    const marginStyles: Record<string, ViewStyle> = {
      none: {},
      small: { margin: 8 },
      medium: { margin: 16 },
      large: { margin: 24 },
    };

    const borderRadiusStyles: Record<string, ViewStyle> = {
      none: {},
      small: { borderRadius: 8 },
      medium: { borderRadius: 12 },
      large: { borderRadius: 16 },
    };

    return {
      ...baseStyle,
      ...variantStyles[variant],
      ...paddingStyles[padding],
      ...marginStyles[margin],
      ...borderRadiusStyles[borderRadius],
    };
  };

  const CardContent = () => (
    <View style={[getCardStyle(), style]}>
      {children}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.8}
        {...touchableProps}
      >
        <CardContent />
      </TouchableOpacity>
    );
  }

  return <CardContent />;
}

// Specialized card components
export function ProductCard({
  children,
  onPress,
  style,
  ...props
}: Omit<CustomCardProps, 'variant' | 'borderRadius'>) {
  return (
    <CustomCard
      variant="elevated"
      borderRadius="large"
      onPress={onPress}
      style={style}
      {...props}
    >
      {children}
    </CustomCard>
  );
}

export function InfoCard({
  children,
  style,
  ...props
}: Omit<CustomCardProps, 'variant' | 'borderRadius'>) {
  return (
    <CustomCard
      variant="outlined"
      borderRadius="medium"
      style={style}
      {...props}
    >
      {children}
    </CustomCard>
  );
}
