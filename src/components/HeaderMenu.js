import React, { useState } from 'react';
import {
	Modal,
	Pressable,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../utils/colors';

const DEFAULT_ITEMS = [
	{ icon: 'home-outline', label: 'Home', route: 'Home' },
	{ icon: 'bar-chart-outline', label: 'Progress', route: 'Progress' },
	{ icon: 'library-outline', label: 'Library', route: 'Library' },
	{ icon: 'settings-outline', label: 'Settings', route: 'Settings' },
];

export function HeaderMenu({ navigation, items = DEFAULT_ITEMS, onNavigate }) {
	const [isOpen, setIsOpen] = useState(false);

	const handleNavigate = (route) => {
		setIsOpen(false);

		if (typeof onNavigate === 'function') {
			onNavigate(route);
			return;
		}

		if (navigation?.navigate) {
			navigation.navigate(route);
		}
	};

	return (
		<>
			<TouchableOpacity style={styles.trigger} onPress={() => setIsOpen(true)}>
				<Ionicons name="menu" size={24} color={colors.white} />
			</TouchableOpacity>

			<Modal
				transparent
				animationType="fade"
				visible={isOpen}
				onRequestClose={() => setIsOpen(false)}>
				<Pressable style={styles.overlay} onPress={() => setIsOpen(false)}>
					<Pressable style={styles.sheet} onPress={() => {}}>
						<View style={styles.header}>
							<Text style={styles.headerTitle}>Navigation</Text>
							<TouchableOpacity onPress={() => setIsOpen(false)}>
								<Ionicons name="close" size={22} color={colors.white} />
							</TouchableOpacity>
						</View>

						<View style={styles.list}>
							{items.map((item) => (
								<TouchableOpacity
									key={item.route}
									style={styles.item}
									onPress={() => handleNavigate(item.route)}>
									<Ionicons
										name={item.icon}
										size={20}
										color={colors.gradiend2}
									/>
									<Text style={styles.itemLabel}>{item.label}</Text>
								</TouchableOpacity>
							))}
						</View>
					</Pressable>
				</Pressable>
			</Modal>
		</>
	);
}

const styles = StyleSheet.create({
	trigger: {
		alignItems: 'center',
		backgroundColor: 'rgba(255, 255, 255, 0.18)',
		borderRadius: 999,
		justifyContent: 'center',
		padding: 10,
	},
	overlay: {
		backgroundColor: 'rgba(0,0,0,0.45)',
		flex: 1,
		justifyContent: 'flex-start',
		paddingHorizontal: 16,
		paddingTop: 72,
	},
	sheet: {
		alignSelf: 'flex-end',
		backgroundColor: colors.white,
		borderRadius: 24,
		minWidth: 240,
		overflow: 'hidden',
	},
	header: {
		alignItems: 'center',
		backgroundColor: colors.gradiend2,
		flexDirection: 'row',
		justifyContent: 'space-between',
		paddingHorizontal: 16,
		paddingVertical: 14,
	},
	headerTitle: {
		color: colors.white,
		fontSize: 16,
		fontWeight: '700',
	},
	list: {
		paddingVertical: 8,
	},
	item: {
		alignItems: 'center',
		flexDirection: 'row',
		gap: 12,
		paddingHorizontal: 16,
		paddingVertical: 14,
	},
	itemLabel: {
		color: colors.text2,
		fontSize: 15,
		fontWeight: '500',
	},
});
