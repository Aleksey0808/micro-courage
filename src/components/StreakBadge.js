import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import colors from '../utils/colors';

export function StreakBadge({ streak, size = 'md' }) {
  const sizeMap = {
    sm: { containerPaddingX: 12, containerPaddingY: 6, icon: 14, text: 13 },
    md: { containerPaddingX: 16, containerPaddingY: 8, icon: 16, text: 15 },
    lg: { containerPaddingX: 20, containerPaddingY: 10, icon: 20, text: 18 },
  };

  const current = sizeMap[size] || sizeMap.md;

  return (
    <View
      style={[
        styles.container,
        {
          paddingHorizontal: current.containerPaddingX,
          paddingVertical: current.containerPaddingY,
        },
      ]}
    >
      <MaterialCommunityIcons name="fire" size={current.icon} color={colors.white} />
      <Text style={[styles.text, { fontSize: current.text }]}>
        {streak} day{streak !== 1 ? 's' : ''}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: colors.gradiend2,
    borderRadius: 999,
    flexDirection: 'row',
    gap: 8,
  },
  text: {
    color: colors.white,
    fontWeight: '700',
  },
});
