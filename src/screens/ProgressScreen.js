import React, { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { ProgressRing } from '../components/ProgressRing';
import { HeaderMenu } from '../components/HeaderMenu';
import colors from '../utils/colors';
import Header from '../components/Header';

const ProgressScreen = ({ navigation }) => {
	const {
		completedChallenges = [],
		currentStreak = 0,
		totalChallenges = 0,
	} = useApp();

	const weekData = useMemo(() => {
		return Array.from({ length: 7 }, (_, index) => {
			const date = new Date();
			date.setDate(date.getDate() - (6 - index));

			const completed = completedChallenges.filter((challenge) => {
				if (!challenge?.completedAt) {
					return false;
				}

				return (
					new Date(challenge.completedAt).toDateString() === date.toDateString()
				);
			}).length;

			return {
				day: date.toLocaleDateString('en-US', { weekday: 'short' }),
				completed,
			};
		});
	}, [completedChallenges]);

	const categories = useMemo(
		() => ({
			social: completedChallenges.filter((item) => item.category === 'social')
				.length,
			work: completedChallenges.filter((item) => item.category === 'work')
				.length,
			emotional: completedChallenges.filter(
				(item) => item.category === 'emotional',
			).length,
			'self-expression': completedChallenges.filter(
				(item) => item.category === 'self-expression',
			).length,
		}),
		[completedChallenges],
	);

	const totalCompleted = Object.values(categories).reduce(
		(sum, value) => sum + value,
		0,
	);

	const weeklyTotal = weekData.reduce((sum, item) => sum + item.completed, 0);

	const safeNavigate = (route) => {
		if (!navigation?.navigate) {
			return;
		}

		try {
			navigation.navigate(route);
		} catch (error) {
			console.warn(`Navigation target "${route}" is not available yet.`, error);
		}
	};

	return (
		<LinearGradient
			colors={[colors.gradiend1, colors.gradiend2]}
			style={styles.gradient}>
			<Header navigation={navigation} title={'Your Progress'} />
			<SafeAreaView style={styles.safeArea}>
				<ScrollView
					contentContainerStyle={styles.content}
					showsVerticalScrollIndicator={false}>
					<View
						style={[
							styles.card,
							{ flexDirection: 'row', alignItems: 'center' },
						]}>
						<View style={styles.streakInfo}>
							<Text style={styles.cardLabel}>Current Streak</Text>
							<View style={styles.streakRow}>
								<Text style={styles.streakValue}>{currentStreak}</Text>
								<Text style={styles.streakUnit}>days</Text>
							</View>
							<Text style={styles.cardHint}>Keep it going!</Text>
						</View>

						<ProgressRing
							progress={(Math.min(currentStreak, 30) / 30) * 100}
							size={100}>
							<View style={styles.ringContent}>
								<Text style={styles.ringValue}>{currentStreak}</Text>
								<Text style={styles.ringText}>days</Text>
							</View>
						</ProgressRing>
					</View>

					<View style={styles.statsGrid}>
						<StatCard
							icon="checkmark-done"
							label="Total Completed"
							value={totalChallenges}
						/>
						<StatCard
							icon="trophy-outline"
							label="This Week"
							value={weeklyTotal}
						/>
					</View>

					<View style={styles.card}>
						<View style={styles.sectionRow}>
							<Ionicons name="trending-up" size={18} color={colors.textPink} />
							<Text style={styles.sectionTitle}>Weekly Activity</Text>
						</View>

						<View style={styles.chartRow}>
							{weekData.map((item) => {
								const maxCompleted = Math.max(
									...weekData.map((entry) => entry.completed),
									1,
								);
								const height =
									item.completed === 0
										? 8
										: (item.completed / maxCompleted) * 120;

								return (
									<View key={item.day} style={styles.barItem}>
										<Text style={styles.barValue}>{item.completed}</Text>
										<View style={styles.barTrack}>
											<View style={[styles.barFill, { height }]} />
										</View>
										<Text style={styles.barLabel}>{item.day}</Text>
									</View>
								);
							})}
						</View>
					</View>

					<View style={styles.card}>
						<View style={styles.sectionRow}>
							<Ionicons
								name="calendar-outline"
								size={18}
								color={colors.textPink}
							/>
							<Text style={styles.sectionTitle}>Category Breakdown</Text>
						</View>

						<View style={styles.breakdownList}>
							{Object.entries(categories).map(([category, count]) => {
								const percentage =
									totalCompleted > 0 ? (count / totalCompleted) * 100 : 0;

								return (
									<View key={category} style={styles.breakdownItem}>
										<View style={styles.breakdownHeader}>
											<Text style={styles.breakdownLabel}>
												{category.replace('-', ' ')}
											</Text>
											<Text style={styles.breakdownCount}>{count}</Text>
										</View>
										<View style={styles.breakdownTrack}>
											<View
												style={[
													styles.breakdownFill,
													{ width: `${percentage}%` },
												]}
											/>
										</View>
									</View>
								);
							})}
						</View>
					</View>
				</ScrollView>
			</SafeAreaView>
		</LinearGradient>
	);
};

function StatCard({ icon, label, value }) {
	return (
		<View style={styles.statCard}>
			<Ionicons
				name={icon}
				size={24}
				color={colors.textPink}
				style={styles.statIcon}
			/>
			<Text style={styles.statValue}>{value}</Text>
			<Text style={styles.statLabel}>{label}</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	gradient: {
		flex: 1,
	},
	safeArea: {
		flex: 1,
	},
	content: {
		paddingBottom: 80,
		paddingHorizontal: 24,
		paddingTop: 12,
	},
	card: {
		backgroundColor: 'rgba(255,255,255,0.95)',
		borderRadius: 28,
		marginBottom: 18,
		padding: 20,
	},
	streakInfo: {
		flex: 1,
		paddingRight: 16,
	},
	cardLabel: {
		color: '#6B7280',
		fontSize: 16,
		fontWeight: '600',
		marginBottom: 8,
	},
	streakRow: {
		alignItems: 'flex-end',
		flexDirection: 'row',
		gap: 8,
	},
	streakValue: {
		color: colors.textPink,
		fontSize: 48,
		fontWeight: '800',
		lineHeight: 54,
	},
	streakUnit: {
		color: '#6B7280',
		fontSize: 18,
		marginBottom: 8,
	},
	cardHint: {
		color: '#6B7280',
		fontSize: 14,
		marginTop: 8,
	},
	ringContent: {
		alignItems: 'center',
	},
	ringValue: {
		color: colors.textPink,
		fontSize: 24,
		fontWeight: '800',
	},
	ringText: {
		color: '#6B7280',
		fontSize: 12,
	},
	statsGrid: {
		flexDirection: 'row',
		gap: 14,
		marginBottom: 18,
	},
	statCard: {
		backgroundColor: 'rgba(255,255,255,0.95)',
		borderRadius: 22,
		flex: 1,
		padding: 18,
	},
	statIcon: {
		marginBottom: 10,
	},
	statValue: {
		color: '#1F2937',
		fontSize: 30,
		fontWeight: '800',
		marginBottom: 4,
	},
	statLabel: {
		color: '#6B7280',
		fontSize: 13,
	},
	sectionRow: {
		alignItems: 'center',
		flexDirection: 'row',
		gap: 8,
		marginBottom: 18,
	},
	sectionTitle: {
		color: '#1F2937',
		fontSize: 18,
		fontWeight: '700',
	},
	chartRow: {
		alignItems: 'flex-end',
		flexDirection: 'row',
		justifyContent: 'space-between',
		minHeight: 170,
	},
	barItem: {
		alignItems: 'center',
		flex: 1,
	},
	barValue: {
		color: '#6B7280',
		fontSize: 12,
		marginBottom: 8,
	},
	barTrack: {
		alignItems: 'center',
		backgroundColor: '#F3F4F6',
		borderRadius: 999,
		height: 120,
		justifyContent: 'flex-end',
		overflow: 'hidden',
		width: 24,
	},
	barFill: {
		backgroundColor: colors.gradiend2,
		borderRadius: 999,
		width: '100%',
	},
	barLabel: {
		color: '#6B7280',
		fontSize: 12,
		marginTop: 10,
	},
	breakdownList: {
		gap: 14,
	},
	breakdownItem: {
		gap: 6,
	},
	breakdownHeader: {
		flexDirection: 'row',
		justifyContent: 'space-between',
	},
	breakdownLabel: {
		color: '#1F2937',
		fontSize: 14,
		fontWeight: '600',
		textTransform: 'capitalize',
	},
	breakdownCount: {
		color: colors.textPink,
		fontSize: 14,
		fontWeight: '700',
	},
	breakdownTrack: {
		backgroundColor: '#F3F4F6',
		borderRadius: 999,
		height: 10,
		overflow: 'hidden',
	},
	breakdownFill: {
		backgroundColor: colors.gradiend2,
		borderRadius: 999,
		height: '100%',
	},
	pressed: {
		opacity: 0.88,
	},
});

export default ProgressScreen;
