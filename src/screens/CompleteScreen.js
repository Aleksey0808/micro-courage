import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ReflectionInput } from '../components/ReflectionInput';
import { useApp } from '../context/AppContext';
import colors from '../utils/colors';

const CompleteScreen = ({ navigation }) => {
	const { completeChallenge } = useApp();
	const [showConfetti, setShowConfetti] = useState(true);

	const confettiPieces = useMemo(
		() =>
			Array.from({ length: 20 }, (_, index) => ({
				id: index,
				left: `${Math.random() * 100}%`,
				size: Math.random() * 8 + 6,
				duration: Math.random() * 1600 + 1800,
				delay: Math.random() * 500,
			})),
		[],
	);

	useEffect(() => {
		const timer = setTimeout(() => {
			setShowConfetti(false);
		}, 2600);

		return () => clearTimeout(timer);
	}, []);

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

	const handleSave = (reflection, mood) => {
		if (typeof completeChallenge === 'function') {
			completeChallenge(reflection, mood);
		}

		safeNavigate('Home');
	};

	return (
		<LinearGradient
			colors={[colors.gradiend1, colors.gradiend2]}
			style={styles.gradient}>
			<Image style={styles.bulbs} source={require('../../assets/bulbs.png')} />
			<SafeAreaView style={styles.safeArea}>
				{showConfetti && (
					<View pointerEvents="none" style={styles.confettiLayer}>
						{confettiPieces.map((piece) => (
							<View
								key={piece.id}
								style={[
									styles.confettiPiece,
									{
										left: piece.left,
										width: piece.size,
										height: piece.size,
										opacity: 0.7,
										transform: [{ rotate: `${piece.id * 17}deg` }],
									},
								]}
							/>
						))}
					</View>
				)}

				<View style={styles.header}>
					<Pressable
						onPress={() => safeNavigate('Home')}
						style={({ pressed }) => [
							styles.backButton,
							pressed && styles.pressed,
						]}>
						<Ionicons name="arrow-back" size={22} color={colors.white} />
					</Pressable>
				</View>

				<View style={styles.content}>
					<View style={styles.celebration}>
						<View style={styles.sparkleWrap}>
							<Ionicons name="sparkles" size={60} color={colors.textPink} />
						</View>
						<Text style={styles.title}>You showed courage today.</Text>
						<Text style={styles.subtitle}>Every brave action counts!</Text>
					</View>

					<View style={styles.reflectionCard}>
						<ReflectionInput onSave={handleSave} />
					</View>

					<Pressable
						onPress={() => safeNavigate('Home')}
						style={({ pressed }) => [
							styles.skipButton,
							pressed && styles.pressed,
						]}>
						<Text style={styles.skipText}>Skip for now</Text>
					</Pressable>
				</View>
			</SafeAreaView>
		</LinearGradient>
	);
};

const styles = StyleSheet.create({
	gradient: {
		flex: 1,
		alignItems: 'center',
	},
	safeArea: {
		flex: 1,
	},
	confettiLayer: {
		...StyleSheet.absoluteFillObject,
		overflow: 'hidden',
	},
	confettiPiece: {
		backgroundColor: 'rgba(255,255,255,0.7)',
		borderRadius: 999,
		position: 'absolute',
		top: 0,
	},
	bulbs: {
		position: 'absolute',
		resizeMode: 'cover',
		width: '100%',
	},
	header: {
		paddingHorizontal: 24,
		paddingTop: 12,
	},
	backButton: {
		alignItems: 'center',
		backgroundColor: 'rgba(255,255,255,0.2)',
		borderRadius: 999,
		height: 42,
		justifyContent: 'center',
		width: 42,
	},
	content: {
		flex: 1,
		justifyContent: 'center',
		paddingBottom: 32,
		paddingHorizontal: 24,
	},
	celebration: {
		alignItems: 'center',
		marginBottom: 34,
	},
	sparkleWrap: {
		alignItems: 'center',
		backgroundColor: 'rgba(255,255,255,0.92)',
		borderRadius: 999,
		height: 132,
		justifyContent: 'center',
		marginBottom: 24,
		width: 132,
	},
	title: {
		color: colors.white,
		fontSize: 36,
		fontWeight: '800',
		marginBottom: 12,
		textAlign: 'center',
	},
	subtitle: {
		color: 'rgba(255,255,255,0.9)',
		fontSize: 20,
		textAlign: 'center',
	},
	reflectionCard: {
		backgroundColor: 'rgba(255,255,255,0.95)',
		borderRadius: 28,
		padding: 20,
	},
	skipButton: {
		alignItems: 'center',
		marginTop: 20,
	},
	skipText: {
		color: 'rgba(255,255,255,0.85)',
		fontSize: 16,
		fontWeight: '600',
	},
	pressed: {
		opacity: 0.88,
	},
});

export default CompleteScreen;
