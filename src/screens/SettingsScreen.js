import React, { useState, useEffect } from 'react';
import {
	View,
	Text,
	TextInput,
	TouchableOpacity,
	StyleSheet,
	Image,
	Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Header from '../components/Header';
import colors from '../utils/colors';

const SettingsScreen = ({ navigation }) => {
	const handleTermsPress = () => {
		Linking.openURL('https://unique-app.icu/aselcapital-policy');
	};

	return (
		<LinearGradient
			colors={[colors.gradiend1, colors.gradiend2]}
			style={styles.gradient}>
			<Header title={'Settings'} navigation={navigation} />
			<SafeAreaView style={styles.safeArea}>
				<Text style={styles.label}>Legal</Text>
				<View style={styles.wrapperButton}>
					<TouchableOpacity style={styles.button} onPress={handleTermsPress}>
						<View
							style={{ flexDirection: 'row', alignItems: 'center', gap: 20 }}>
							<Image source={require('../../assets/settings/policy.png')} />
							<Text style={styles.buttonText}>Privacy policy</Text>
						</View>
						<Image source={require('../../assets/settings/arrowButton.png')} />
					</TouchableOpacity>
				</View>
			</SafeAreaView>
		</LinearGradient>
	);
};

const styles = StyleSheet.create({
	gradient: {
		flex: 1,
	},
	safeArea: {
		flex: 1,
		padding: 20,
	},
	wrapperButton: {
		// alignItems: 'center',
		marginTop: 20,
		gap: 20,
	},
	button: {
		flexDirection: 'row',
		backgroundColor: colors.white,
		borderRadius: 16,
		borderWidth: 0.7,
		borderColor: '#fff',
		// width: 200,
		width: '100%',
		height: 60,
		padding: 20,
		alignItems: 'center',
		justifyContent: 'space-between',
	},
	buttonText: {
		color: colors.text2,
		textAlign: 'center',
		fontSize: 16,
	},
	label: {
		fontSize: 16,
		color: colors.title,
	},
});

export default SettingsScreen;
