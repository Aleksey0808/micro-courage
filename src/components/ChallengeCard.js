import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import colors from '../utils/colors';
import { DifficultyIndicator } from './DifficultyIndicator';

export function ChallengeCard({
	challenge,
	isCompleted = false,
	onPress,
	compact = false,
}) {
	const completedDate =
		isCompleted && challenge?.completedAt
			? new Date(challenge.completedAt).toLocaleDateString()
			: null;

	return (
		<Pressable
			onPress={onPress}
			style={({ pressed }) => [
				styles.card,
				compact ? styles.compactCard : styles.regularCard,
				isCompleted && styles.completedCard,
				pressed && styles.pressed,
			]}>
			<View style={styles.topRow}>
				<View style={styles.categoryPill}>
					<Text style={styles.categoryText}>
						{String(challenge?.category || '').replace('-', ' ')}
					</Text>
				</View>
				<DifficultyIndicator difficulty={challenge?.difficulty || 1} />
			</View>

			<Text style={[styles.title, compact && styles.compactTitle]}>
				{challenge?.title}
			</Text>

			<Text style={[styles.description, compact && styles.compactDescription]}>
				{challenge?.description}
			</Text>

			{completedDate && (
				<View style={styles.footer}>
					<View style={styles.completedDot} />
					<Text style={styles.completedText}>Completed {completedDate}</Text>
				</View>
			)}
		</Pressable>
	);
}

const styles = StyleSheet.create({
	card: {
		backgroundColor: colors.white,
		borderRadius: 24,
		borderWidth: 1,
		borderColor: 'rgba(255,255,255,0.08)',
	},
	regularCard: {
		padding: 24,
	},
	compactCard: {
		padding: 16,
	},
	completedCard: {
		borderColor: '#22C55E',
		shadowColor: '#22C55E',
		shadowOffset: { width: 0, height: 0 },
		shadowOpacity: 0.25,
		shadowRadius: 12,
		elevation: 6,
	},
	pressed: {
		opacity: 0.9,
		transform: [{ scale: 0.99 }],
	},
	topRow: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		marginBottom: 12,
	},
	categoryPill: {
		backgroundColor: colors.accept,
		borderRadius: 999,
		paddingHorizontal: 12,
		paddingVertical: 6,
	},
	categoryText: {
		color: '#FF5D73',
		fontSize: 12,
		fontWeight: '600',
		textTransform: 'capitalize',
	},
	title: {
		color: colors.black,
		fontSize: 22,
		fontWeight: '700',
		marginBottom: 8,
	},
	compactTitle: {
		fontSize: 18,
	},
	description: {
		color: colors.text2,
		fontSize: 16,
		lineHeight: 24,
	},
	compactDescription: {
		fontSize: 14,
		lineHeight: 20,
	},
	footer: {
		borderTopWidth: 1,
		borderTopColor: 'rgba(255,255,255,0.08)',
		flexDirection: 'row',
		alignItems: 'center',
		gap: 8,
		marginTop: 16,
		paddingTop: 16,
	},
	completedDot: {
		width: 8,
		height: 8,
		borderRadius: 999,
		backgroundColor: '#22C55E',
	},
	completedText: {
		color: '#22C55E',
		fontSize: 14,
		fontWeight: '600',
	},
});
