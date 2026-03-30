import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { ChallengeCard } from '../components/ChallengeCard';
import { StreakBadge } from '../components/StreakBadge';
import { HeaderMenu } from '../components/HeaderMenu';
import colors from '../utils/colors';
import defaultDate from '../date/defaultDate';

const getGreeting = () => {
	const hour = new Date().getHours();

	if (hour < 12) {
		return 'Good Morning';
	}

	if (hour < 18) {
		return 'Good Afternoon';
	}

	return 'Good Evening';
};

const HomeScreen = ({ navigation }) => {
	const {
		completeChallenge,
		currentStreak,
		getNewChallenge,
		totalChallenges,
		todayChallenge,
	} = useApp();
	const [isCompleted, setIsCompleted] = useState(false);
	const [fallbackChallengeIndex, setFallbackChallengeIndex] = useState(0);

	const activeChallenge = todayChallenge || defaultDate[fallbackChallengeIndex];

	const menuItems = useMemo(
		() => [
			{ icon: 'home-outline', label: 'Home', route: 'Home' },
			{ icon: 'bar-chart-outline', label: 'Progress', route: 'Progress' },
			{ icon: 'library-outline', label: 'Library', route: 'Library' },
			{ icon: 'settings-outline', label: 'Settings', route: 'Settings' },
		],
		[],
	);

	const safeNavigate = (route) => {
		if (!navigation?.navigate || !route) {
			return;
		}

		try {
			navigation.navigate(route);
		} catch (error) {
			console.warn(`Navigation target "${route}" is not available yet.`, error);
		}
	};

	const handleComplete = () => {
		if (typeof completeChallenge === 'function') {
			completeChallenge();
		}

		setIsCompleted(true);
		safeNavigate('Complete');
	};

	const handleGetAnother = () => {
		if (typeof getNewChallenge === 'function') {
			getNewChallenge();
		} else {
			setFallbackChallengeIndex(
				(prevIndex) => (prevIndex + 1) % defaultDate.length,
			);
		}

		setIsCompleted(false);
	};

	return (
		<LinearGradient
			colors={[colors.gradiend1, colors.gradiend2]}
			style={styles.gradient}>
			<SafeAreaView style={styles.safeArea}>
				<ScrollView
					bounces={false}
					contentContainerStyle={styles.scrollContent}
					showsVerticalScrollIndicator={false}>
					<View style={styles.header}>
						<View style={styles.headerCopy}>
							<Text style={styles.greeting}>{getGreeting()}</Text>
							<Text style={styles.headerText}>
								Ready for today&apos;s challenge?
							</Text>
						</View>
						<HeaderMenu navigation={navigation} items={menuItems} />
					</View>

					<View style={styles.statsRow}>
						<StreakBadge streak={currentStreak} />
						<View style={styles.completedPill}>
							<Text style={styles.completedPillText}>
								{totalChallenges} completed
							</Text>
						</View>
					</View>

					<View style={styles.content}>
						<Text style={styles.sectionTitle}>Today&apos;s Courage</Text>

						<View style={styles.cardWrap}>
							<ChallengeCard
								challenge={activeChallenge}
								isCompleted={isCompleted}
							/>
						</View>

						<View style={styles.actions}>
							<Pressable
								disabled={isCompleted}
								onPress={handleComplete}
								style={({ pressed }) => [
									styles.primaryButton,
									isCompleted && styles.primaryButtonDisabled,
									pressed && !isCompleted && styles.pressed,
								]}>
								<Ionicons name="checkmark" size={20} color={colors.white} />
								<Text style={styles.primaryButtonText}>
									{isCompleted ? 'Completed!' : 'I Did It!'}
								</Text>
							</Pressable>

							<View style={styles.secondaryRow}>
								<Pressable
									onPress={handleGetAnother}
									style={({ pressed }) => [
										styles.secondaryButton,
										pressed && styles.pressed,
									]}>
									<Ionicons name="refresh" size={18} color={colors.textPink} />
									<Text style={styles.secondaryButtonPinkText}>
										Get Another
									</Text>
								</Pressable>

								<Pressable
									onPress={() => safeNavigate('Settings')}
									style={({ pressed }) => [
										styles.secondaryButton,
										pressed && styles.pressed,
									]}>
									<Ionicons name="time-outline" size={18} color="#6B7280" />
									<Text style={styles.secondaryButtonMutedText}>Do Later</Text>
								</Pressable>
							</View>
						</View>
					</View>
				</ScrollView>

				<View style={styles.bottomNav}>
					<NavButton
						active
						icon="home"
						label="Home"
						onPress={() => safeNavigate('Home')}
					/>
					<NavButton
						icon="bar-chart-outline"
						label="Progress"
						onPress={() => safeNavigate('Progress')}
					/>
					<NavButton
						icon="library-outline"
						label="Library"
						onPress={() => safeNavigate('Library')}
					/>
					<NavButton
						icon="settings-outline"
						label="Settings"
						onPress={() => safeNavigate('Settings')}
					/>
				</View>
			</SafeAreaView>
		</LinearGradient>
	);
};

function NavButton({ icon, label, active = false, onPress }) {
	return (
		<Pressable
			onPress={onPress}
			style={({ pressed }) => [styles.navButton, pressed && styles.pressed]}>
			<Ionicons
				color={active ? colors.textPink : '#9CA3AF'}
				name={icon}
				size={22}
			/>
			<Text style={[styles.navLabel, active && styles.navLabelActive]}>
				{label}
			</Text>
		</Pressable>
	);
}

const styles = StyleSheet.create({
	gradient: {
		flex: 1,
	},
	safeArea: {
		flex: 1,
	},
	scrollContent: {
		paddingBottom: 120,
	},
	header: {
		alignItems: 'flex-start',
		flexDirection: 'row',
		justifyContent: 'space-between',
		paddingHorizontal: 24,
		paddingTop: 12,
	},
	headerCopy: {
		flex: 1,
		paddingRight: 16,
	},
	greeting: {
		color: colors.white,
		fontSize: 30,
		fontWeight: '800',
		marginBottom: 6,
	},
	headerText: {
		color: 'rgba(255,255,255,0.8)',
		fontSize: 16,
	},
	statsRow: {
		alignItems: 'center',
		flexDirection: 'row',
		flexWrap: 'wrap',
		gap: 12,
		paddingHorizontal: 24,
		paddingTop: 20,
	},
	completedPill: {
		backgroundColor: 'rgba(255,255,255,0.2)',
		borderRadius: 999,
		paddingHorizontal: 16,
		paddingVertical: 10,
	},
	completedPillText: {
		color: colors.white,
		fontSize: 15,
		fontWeight: '700',
	},
	content: {
		paddingHorizontal: 24,
		paddingTop: 28,
	},
	sectionTitle: {
		color: colors.white,
		fontSize: 24,
		fontWeight: '800',
		marginBottom: 16,
	},
	cardWrap: {
		marginBottom: 24,
	},
	actions: {
		gap: 12,
	},
	primaryButton: {
		alignItems: 'center',
		backgroundColor: '#16A34A',
		borderRadius: 20,
		flexDirection: 'row',
		gap: 10,
		justifyContent: 'center',
		minHeight: 56,
		paddingHorizontal: 20,
	},
	primaryButtonDisabled: {
		backgroundColor: 'rgba(34,197,94,0.75)',
	},
	primaryButtonText: {
		color: colors.white,
		fontSize: 17,
		fontWeight: '700',
	},
	secondaryRow: {
		flexDirection: 'row',
		gap: 12,
	},
	secondaryButton: {
		alignItems: 'center',
		backgroundColor: 'rgba(255,255,255,0.92)',
		borderRadius: 20,
		flex: 1,
		flexDirection: 'row',
		gap: 8,
		justifyContent: 'center',
		minHeight: 52,
		paddingHorizontal: 12,
	},
	secondaryButtonPinkText: {
		color: colors.textPink,
		fontSize: 15,
		fontWeight: '600',
	},
	secondaryButtonMutedText: {
		color: '#6B7280',
		fontSize: 15,
		fontWeight: '600',
	},
	bottomNav: {
		alignItems: 'center',
		backgroundColor: colors.white,
		borderTopColor: 'rgba(0,0,0,0.08)',
		borderTopWidth: 1,
		bottom: 0,
		flexDirection: 'row',
		justifyContent: 'space-around',
		left: 0,
		paddingBottom: 24,
		paddingTop: 14,
		position: 'absolute',
		right: 0,
	},
	navButton: {
		alignItems: 'center',
		gap: 4,
		minWidth: 64,
	},
	navLabel: {
		color: '#9CA3AF',
		fontSize: 12,
		fontWeight: '500',
	},
	navLabelActive: {
		color: colors.textPink,
		fontWeight: '700',
	},
	pressed: {
		opacity: 0.88,
	},
});

export default HomeScreen;
