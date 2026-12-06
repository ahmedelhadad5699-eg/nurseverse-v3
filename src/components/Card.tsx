import React from 'react';
import type { ReactNode } from 'react';
import { TouchableOpacity, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import { sharedStyles } from '../theme';

interface CardProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  accessibilityLabel?: string;
}

/** Rounded surface card with the NurseVerse cyan border. Pressable when onPress is given. */
export default function Card({ children, style, onPress, accessibilityLabel }: CardProps) {
  if (onPress) {
    return (
      <TouchableOpacity style={[sharedStyles.card, { minHeight: 44 }, style]} onPress={onPress} activeOpacity={0.85} accessibilityRole="button" accessibilityLabel={accessibilityLabel}>
        {children}
      </TouchableOpacity>
    );
  }
  return <View style={[sharedStyles.card, style]}>{children}</View>;
}
