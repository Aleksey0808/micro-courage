import React from 'react';
import { StyleSheet, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export function DifficultyIndicator({ difficulty, size = 'md' }) {
  const iconSizes = {
    sm: 14,
    md: 18,
    lg: 22,
  };

  const iconSize = iconSizes[size] || iconSizes.md;

  return (
    <View style={styles.container}>
      {[1, 2, 3].map((level) => (
        <MaterialCommunityIcons
          key={level}
          name="fire"
          size={iconSize}
          color={level <= difficulty ? '#FF5D73' : 'rgba(255,255,255,0.2)'}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
});
