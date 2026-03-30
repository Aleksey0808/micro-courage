import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import colors from '../utils/colors';
import { HeaderMenu } from './HeaderMenu';
import { Ionicons } from '@expo/vector-icons';

const Header = ({ navigation, title }) => {
	return (
		<View style={styles.header}>
			<Pressable
				onPress={() => navigation.goBack()}
				style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}>
				<Ionicons name="arrow-back" size={22} color={colors.white} />
			</Pressable>
			<Text style={styles.headerTitle}>{title}</Text>
			{/* <HeaderMenu navigation={navigation} /> */}
			<View style={{ padding: 20 }}></View>
		</View>
	);
};

export default Header;

const styles = StyleSheet.create({
	header: {
		alignItems: 'center',
		flexDirection: 'row',
		justifyContent: 'space-between',
		// marginBottom: 24,
		marginTop: 60,
		marginBottom: -50,
		paddingHorizontal: 20,
		zIndex: 999,
	},
	backButton: {
		alignItems: 'center',
		backgroundColor: 'rgba(255,255,255,0.2)',
		borderRadius: 999,
		height: 42,
		justifyContent: 'center',
		width: 42,
	},
	headerTitle: {
		color: colors.white,
		fontSize: 28,
		fontWeight: '800',
	},
	pressed: {
		opacity: 0.88,
	},
});
