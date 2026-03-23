// CategoryPill.tsx - Simple, elegant category selector

import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { componentStyles as styles } from '../styles/componentStyles';

interface Props {
  title: string;
  isActive: boolean;
  onPress: () => void;
}

export default function CategoryPill({ title, isActive, onPress }: Props) {
  return (
    <TouchableOpacity 
      style={[styles.pill, isActive && styles.pillActive]} 
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.pillText, isActive && styles.pillTextActive]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}
