import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import colors from '../utils/colors';

const MOODS = [
	{ emoji: '😰', label: 'Anxious', value: 1 },
	{ emoji: '😟', label: 'Nervous', value: 2 },
	{ emoji: '😐', label: 'Okay', value: 3 },
	{ emoji: '😊', label: 'Good', value: 4 },
	{ emoji: '🎉', label: 'Great', value: 5 },
];

export function ReflectionInput({ onSave }) {
	const [reflection, setReflection] = useState('');
	const [mood, setMood] = useState(3);

	return (
		<View style={styles.container}>
			<View>
				<Text style={styles.label}>How did it feel?</Text>
				<View style={styles.moodRow}>
					{MOODS.map((item) => {
						const active = mood === item.value;

						return (
							<Pressable
								key={item.value}
								onPress={() => setMood(item.value)}
								style={({ pressed }) => [
									styles.moodButton,
									active ? styles.moodButtonActive : styles.moodButtonDefault,
									pressed && styles.pressed,
								]}>
								<Text style={styles.emoji}>{item.emoji}</Text>
								<Text
									style={[
										styles.moodLabel,
										active ? styles.moodLabelActive : styles.moodLabelDefault,
									]}>
									{item.label}
								</Text>
							</Pressable>
						);
					})}
				</View>
			</View>

			<View>
				<Text style={styles.label}>Your reflection (optional)</Text>
				<TextInput
					multiline
					numberOfLines={4}
					onChangeText={setReflection}
					placeholder="What did you learn? How do you feel?"
					placeholderTextColor="rgba(0, 0, 0, 0.45)"
					style={styles.input}
					textAlignVertical="top"
					value={reflection}
				/>
			</View>

			<Pressable
				onPress={() => onSave?.(reflection, mood)}
				style={({ pressed }) => [styles.saveButton, pressed && styles.pressed]}>
				<Text style={styles.saveButtonText}>Save Reflection</Text>
			</Pressable>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		gap: 24,
	},
	label: {
		color: colors.text2,
		fontSize: 15,
		fontWeight: '600',
		marginBottom: 12,
	},
	moodRow: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		gap: 8,
	},
	moodButton: {
		alignItems: 'center',
		borderRadius: 18,
		flexGrow: 1,
		minWidth: '18%',
		paddingHorizontal: 10,
		paddingVertical: 12,
		borderColor: colors.smile,
		borderWidth: 1,
	},
	moodButtonDefault: {
		backgroundColor: colors.white,
		borderColor: 'rgba(255,255,255,0.08)',
		borderWidth: 1,
	},
	moodButtonActive: {
		backgroundColor: colors.gradiend2,
	},
	emoji: {
		fontSize: 22,
		marginBottom: 4,
	},
	moodLabel: {
		fontSize: 11,
		fontWeight: '500',
	},
	moodLabelDefault: {
		color: colors.text2,
	},
	moodLabelActive: {
		color: colors.white,
	},
	input: {
		backgroundColor: colors.white,
		borderColor: 'rgba(20, 20, 20, 0.08)',
		borderRadius: 18,
		borderWidth: 1,
		color: colors.text,
		fontSize: 15,
		minHeight: 120,
		padding: 16,
	},
	saveButton: {
		alignItems: 'center',
		backgroundColor: colors.gradiend2,
		borderRadius: 20,
		justifyContent: 'center',
		minHeight: 54,
		paddingHorizontal: 20,
	},
	saveButtonText: {
		color: colors.white,
		fontSize: 16,
		fontWeight: '700',
	},
	pressed: {
		opacity: 0.85,
	},
});
