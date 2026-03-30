import React, { useMemo, useState } from 'react';
import {
	FlatList,
	Pressable,
	ScrollView,
	StyleSheet,
	Text,
	TextInput,
	View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChallengeCard } from '../components/ChallengeCard';
import { CategoryChip } from '../components/CategoryChip';
import { HeaderMenu } from '../components/HeaderMenu';
import { useApp } from '../context/AppContext';
import colors from '../utils/colors';
import defaultDate from '../date/defaultDate';
import Header from '../components/Header';

const CATEGORIES = ['All', 'Social', 'Work', 'Emotional', 'Self-Expression'];

const LibraryScreen = ({ navigation }) => {
	const {
		challenges = defaultDate,
		completedChallenges = [],
		libraryChallenges,
	} = useApp();
	const [selectedCategory, setSelectedCategory] = useState('All');
	const [searchQuery, setSearchQuery] = useState('');

	const challengeSource =
		libraryChallenges || challenges || completedChallenges || defaultDate;

	const filteredChallenges = useMemo(() => {
		return challengeSource.filter((challenge) => {
			const matchesCategory =
				selectedCategory === 'All' ||
				challenge.category === selectedCategory.toLowerCase().replace(' ', '-');
			const query = searchQuery.trim().toLowerCase();
			const matchesSearch =
				!query ||
				challenge.title?.toLowerCase().includes(query) ||
				challenge.description?.toLowerCase().includes(query);

			return matchesCategory && matchesSearch;
		});
	}, [challengeSource, searchQuery, selectedCategory]);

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
			<Header navigation={navigation} title={'Challenge Library'} />
			<SafeAreaView style={styles.safeArea}>
				<FlatList
					data={filteredChallenges}
					keyExtractor={(item) => String(item.id)}
					contentContainerStyle={styles.listContent}
					showsVerticalScrollIndicator={false}
					ListHeaderComponent={
						<View>
							<View style={styles.searchWrap}>
								<Ionicons
									name="search"
									size={18}
									color="#9CA3AF"
									style={styles.searchIcon}
								/>
								<TextInput
									onChangeText={setSearchQuery}
									placeholder="Search challenges..."
									placeholderTextColor="#9CA3AF"
									style={styles.searchInput}
									value={searchQuery}
								/>
							</View>

							<ScrollView
								horizontal
								showsHorizontalScrollIndicator={false}
								contentContainerStyle={styles.categoriesRow}>
								{CATEGORIES.map((category) => (
									<CategoryChip
										key={category}
										category={category}
										selected={selectedCategory === category}
										onPress={() => setSelectedCategory(category)}
									/>
								))}
							</ScrollView>
						</View>
					}
					renderItem={({ item }) => (
						<View style={styles.cardItem}>
							<ChallengeCard challenge={item} compact />
						</View>
					)}
					ListEmptyComponent={
						<View style={styles.emptyState}>
							<Text style={styles.emptyTitle}>No challenges found</Text>
							<Text style={styles.emptyText}>
								Try another search or choose a different category.
							</Text>
						</View>
					}
				/>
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
	},
	listContent: {
		paddingBottom: 28,
		paddingHorizontal: 24,
		paddingTop: 12,
	},
	searchWrap: {
		backgroundColor: 'rgba(255,255,255,0.95)',
		borderRadius: 20,
		flexDirection: 'row',
		alignItems: 'center',
		marginBottom: 18,
		paddingHorizontal: 14,
	},
	searchIcon: {
		marginRight: 8,
	},
	searchInput: {
		color: '#1F2937',
		flex: 1,
		fontSize: 15,
		minHeight: 52,
	},
	categoriesRow: {
		gap: 10,
		paddingBottom: 10,
	},
	cardItem: {
		marginBottom: 14,
	},
	emptyState: {
		alignItems: 'center',
		paddingVertical: 52,
	},
	emptyTitle: {
		color: colors.white,
		fontSize: 22,
		fontWeight: '800',
		marginBottom: 8,
	},
	emptyText: {
		color: 'rgba(255,255,255,0.8)',
		fontSize: 15,
		textAlign: 'center',
	},
	pressed: {
		opacity: 0.88,
	},
});

export default LibraryScreen;
