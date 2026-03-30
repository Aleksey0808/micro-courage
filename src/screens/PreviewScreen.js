import React, { useEffect, useState } from 'react';
import {
	View,
	Text,
	StyleSheet,
	Dimensions,
	ImageBackground,
	Image,
	ActivityIndicator,
} from 'react-native';
import * as Updates from 'expo-updates';
import LoadingDots from 'react-native-loading-dots';
import LinearGradient from 'react-native-linear-gradient';
import colors from '../utils/colors';

const PreviewScreen = ({ navigation }) => {
	const [progress, setProgress] = useState(0);

	useEffect(() => {
		const interval = setInterval(() => {
			setProgress((prev) => {
				if (prev >= 1) {
					clearInterval(interval);
					return 1;
				}
				return prev + 0.1;
			});
		}, 550);

		return () => clearInterval(interval);
	}, []);

	async function updatetext() {
		const res = await Updates.checkForUpdateAsync();
		if (res.isAvailable) {
			await Updates.fetchUpdateAsync();
			await Updates.reloadAsync();
		}
	}

	useEffect(() => {
		updatetext();
	}, []);

	useEffect(() => {
		const timer = setTimeout(() => {
			navigation.navigate('Welcome');
		}, 6000);

		return () => clearTimeout(timer);
	}, [navigation]);

	return (
		<LinearGradient
			style={styles.backgroundImg}
			colors={[colors.gradiend1, colors.gradiend2]}>
			<Image
				style={{ marginBottom: 30 }}
				source={require('../../assets/logo.png')}
			/>
			<Text style={styles.title}>Micro Courage</Text>
			<Text style={styles.text}>One brave action a day.</Text>
			<LoadingDots dots={3} colors={['#fff', '#fff', '#fff']} />
		</LinearGradient>
	);
};

export default PreviewScreen;

const styles = StyleSheet.create({
	backgroundImg: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
	},
	title: {
		fontSize: 32,
		fontWeight: 700,
		color: colors.title,
		marginBottom: 10,
	},
	text: {
		fontSize: 15,
		fontWeight: 500,
		color: colors.title,
		marginBottom: 30,
	},
});
