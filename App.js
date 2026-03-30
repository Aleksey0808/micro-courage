import { View, Image, StyleSheet, StatusBar } from 'react-native';
import React from 'react';

import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { navigationRef, onNavigationReady } from './src/utils/navigationRef';

import { AppProvider } from './src/context/AppContext';
import colors from './src/utils/colors';

import PreviewScreen from './src/screens/PreviewScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import HomeScreen from './src/screens/HomeScreen';
import CompleteScreen from './src/screens/CompleteScreen';
import LibraryScreen from './src/screens/LibraryScreen';
import ProgressScreen from './src/screens/ProgressScreen';
import SettingsScreen from './src/screens/SettingsScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const home = require('./assets/tab/home.png');
const progress = require('./assets/tab/progress.png');
const library = require('./assets/tab/library.png');
const settings = require('./assets/tab/settings.png');

const TabNavigator = () => {
	return (
		<Tab.Navigator
			screenOptions={({ route }) => ({
				tabBarIcon: ({ focused }) => {
					let icon;
					const iconColor = focused ? colors.textPink : colors.tabText;

					if (route.name === 'HomeTab') {
						icon = home;
					} else if (route.name === 'ProgressTab') {
						icon = progress;
					} else if (route.name === 'LibraryTab') {
						icon = library;
					} else if (route.name === 'Settings') {
						icon = settings;
					}
					return (
						<View
							style={[styles.iconWrapper, focused && styles.iconWrapperActive]}>
							<Image
								source={icon}
								style={[styles.icon, { tintColor: iconColor }]}
							/>
						</View>
					);
				},
				tabBarActiveTintColor: colors.textPink,
				tabBarInactiveTintColor: 'rgba(255,255,255,0.5)',
				tabBarStyle: styles.tabBar,
				tabBarLabelStyle: styles.tabLabel,
				tabBarLabelStyle: styles.tabLabel,
				tabBarShowLabel: true,
				headerShown: false,
			})}>
			<Tab.Screen
				name="HomeTab"
				component={HomeScreen}
				options={{ tabBarLabel: 'Home' }}
			/>
			<Tab.Screen
				name="ProgressTab"
				component={ProgressScreen}
				options={{ tabBarLabel: 'Progress' }}
			/>
			<Tab.Screen
				name="LibraryTab"
				component={LibraryScreen}
				options={{ tabBarLabel: 'Library' }}
			/>
			<Tab.Screen
				name="Settings"
				component={SettingsScreen}
				options={{ tabBarLabel: 'Settings' }}
			/>
		</Tab.Navigator>
	);
};

export default function App() {
	return (
		<AppProvider>
			<NavigationContainer ref={navigationRef} onReady={onNavigationReady}>
				<StatusBar
					barStyle="light-content"
					backgroundColor="transparent"
					translucent
				/>
				<Stack.Navigator initialRouteName="Preview">
					<Stack.Screen
						name="Preview"
						component={PreviewScreen}
						options={{ headerShown: false }}
					/>
					<Stack.Screen
						name="Welcome"
						component={WelcomeScreen}
						options={{ headerShown: false }}
					/>
					<Stack.Screen
						name="Home"
						component={TabNavigator}
						options={{ headerShown: false }}
					/>
					<Stack.Screen
						name="Complete"
						component={CompleteScreen}
						options={{ headerShown: false }}
					/>
					<Stack.Screen
						name="Library"
						component={LibraryScreen}
						options={{ headerShown: false }}
					/>
					<Stack.Screen
						name="Progress"
						component={ProgressScreen}
						options={{ headerShown: false }}
					/>
					<Stack.Screen
						name="Settings"
						component={SettingsScreen}
						options={{ headerShown: false }}
					/>
				</Stack.Navigator>
			</NavigationContainer>
		</AppProvider>
	);
}

const styles = StyleSheet.create({
	tabBar: {
		position: 'absolute',
		height: 100,
		backgroundColor: colors.white,
	},
	iconWrapper: {
		marginTop: 40,
		alignItems: 'center',
		justifyContent: 'center',
		width: 50,
		height: 50,
	},
	iconWrapperActive: {},
	icon: {
		resizeMode: 'contain',
		// marginBottom: 30,
		// color: '#7B7B7D',
		height: 24,
		width: 24,
	},
	tabLabel: {
		fontSize: 12,
		fontWeight: '600',
		marginTop: 30,
		color: 'rgba(255,255,255,0.5)',
	},
	fabWrap: {
		alignItems: 'center',
		justifyContent: 'center',
	},
	fab: {
		alignItems: 'center',
		justifyContent: 'center',
		marginTop: 20,
	},
});
