import React, { useState } from 'react';
import {
	View,
	Text,
	TouchableOpacity,
	StyleSheet,
	Image,
	ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import colors from '../utils/colors';

const WelcomeScreen = ({ navigation }) => {
	const [step, setStep] = useState(0);

	const stepsData = [
		{
			title: 'Courage grows in small steps',
			image: require('../../assets/welcome/img1.png'),
			text: 'You don`t need big risks. Just one small brave move daily.',
		},
		{
			title: 'Daily courage challenges',
			image: require('../../assets/welcome/img2.png'),
			text: 'Complete one simple action that builds your confidence.',
		},
		{
			title: 'Track your bravery streak',
			image: require('../../assets/welcome/img3.png'),
			text: 'See how small acts of courage transform you over time.',
		},
	];

	const handleNext = () => {
		if (step < stepsData.length - 1) {
			setStep((prev) => prev + 1);
		} else {
			navigation.replace('Home');
		}
	};

	return (
		<LinearGradient
			style={styles.backgroundImg}
			colors={[colors.gradiend1, colors.gradiend2]}>
			<ScrollView
				showsVerticalScrollIndicator={false}
				contentContainerStyle={styles.scrollContainer}>
				<Image source={stepsData[step].image} style={styles.stepImage} />
				<Text style={styles.stepTitle}>{stepsData[step].title}</Text>
				<Text style={styles.stepText}>{stepsData[step].text}</Text>
			</ScrollView>
			<View style={styles.dotsContainer}>
				{stepsData.map((_, index) => (
					<View
						key={index}
						style={[styles.dot, step === index && styles.activeDot]}
					/>
				))}
			</View>
			<TouchableOpacity style={styles.startButton} onPress={handleNext}>
				<Text style={styles.startButtonText}>
					{step === stepsData.length - 1 ? 'Start Today' : 'Next'}
				</Text>
				<Image
					style={{ marginTop: 6 }}
					source={require('../../assets/welcome/arrow.png')}
				/>
			</TouchableOpacity>

			<TouchableOpacity
				style={styles.skipButton}
				onPress={() => navigation.replace('Home')}>
				<Text style={styles.skipText}>Skip</Text>
			</TouchableOpacity>
		</LinearGradient>
	);
};

const styles = StyleSheet.create({
	backgroundImg: {
		flex: 1,
		backgroundColor: colors.background,
	},
	scrollContainer: {
		flexGrow: 1,
		justifyContent: 'center',
		alignItems: 'center',
		paddingHorizontal: 30,
	},
	stepTitle: {
		fontSize: 30,
		color: colors.title,
		textAlign: 'center',
		marginBottom: 20,
		fontWeight: '900',
		letterSpacing: 1.2,
	},
	stepImage: {
		width: 300,
		height: 300,
		resizeMode: 'contain',
		marginVertical: 40,
	},
	stepText: {
		fontSize: 20,
		color: colors.title,
		textAlign: 'center',
		lineHeight: 32,
		opacity: 0.95,
	},
	dotsContainer: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		gap: 12,
		marginBottom: 20,
	},
	dot: {
		width: 10,
		height: 10,
		borderRadius: 100,
		backgroundColor: '#ffffffff',
		opacity: 0.5,
	},
	activeDot: {
		backgroundColor: colors.white,
		width: 28,
		opacity: 1,
	},
	startButton: {
		backgroundColor: colors.white,
		marginHorizontal: 40,
		paddingVertical: 18,
		borderRadius: 30,
		flexDirection: 'row',
		gap: 10,
		alignItems: 'center',
		justifyContent: 'center',
		marginBottom: 40,
	},
	startButtonText: {
		color: colors.textPink,
		fontSize: 22,
		fontWeight: 'bold',
	},
	skipButton: {
		alignItems: 'center',
		marginBottom: 40,
		position: 'absolute',
		top: 60,
		right: 40,
	},
	skipText: {
		color: '#fff',
		fontSize: 17,
		opacity: 0.8,
	},
});

export default WelcomeScreen;
