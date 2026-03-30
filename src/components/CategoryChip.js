import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import colors from '../utils/colors';

export function CategoryChip({ category, selected = false, onPress }) {
	return (
		<Pressable
			onPress={onPress}
			style={({ pressed }) => [
				styles.chip,
				selected ? styles.selectedChip : styles.defaultChip,
				pressed && styles.pressed,
			]}>
			<Text
				style={[
					styles.label,
					selected ? styles.selectedLabel : styles.defaultLabel,
				]}>
				{category}
			</Text>
		</Pressable>
	);
}

const styles = StyleSheet.create({
	chip: {
		borderRadius: 999,
		paddingHorizontal: 16,
		paddingVertical: 10,
	},
	defaultChip: {
		backgroundColor: colors.white,
		borderWidth: 1,
		borderColor: 'rgba(255,255,255,0.12)',
	},
	selectedChip: {
		backgroundColor: colors.gradiend2,
	},
	pressed: {
		opacity: 0.85,
	},
	label: {
		fontSize: 14,
		fontWeight: '600',
		textTransform: 'capitalize',
	},
	defaultLabel: {
		color: colors.text2,
	},
	selectedLabel: {
		color: colors.white,
	},
});
