import React from 'react';
import {
	ScrollView,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from 'react-native';
import { TaskFilter } from '@/types/task';

interface FilterTabsProps {
	activeFilter: TaskFilter;
	onFilterChange: (filter: TaskFilter) => void;
	taskStats: {
		total: number;
		active: number;
		completed: number;
	};
}

export function FilterTabs({
	activeFilter,
	onFilterChange,
	taskStats,
}: FilterTabsProps) {
	const filters: { key: TaskFilter; label: string; count: number }[] = [
		{ key: 'all', label: 'All', count: taskStats.total },
		{ key: 'active', label: 'Active', count: taskStats.active },
		{ key: 'completed', label: 'Completed', count: taskStats.completed },
	];

	return (
		<ScrollView
			horizontal
			showsHorizontalScrollIndicator={false}
			contentContainerStyle={styles.container}
		>
			{filters.map((filter) => (
				<TouchableOpacity
					key={filter.key}
					style={[styles.tab, activeFilter === filter.key && styles.activeTab]}
					onPress={() => onFilterChange(filter.key)}
					activeOpacity={0.7}
				>
					<Text
						style={[
							styles.tabText,
							activeFilter === filter.key && styles.activeTabText,
						]}
					>
						{filter.label}
					</Text>
					<View
						style={[
							styles.badge,
							activeFilter === filter.key && styles.activeBadge,
						]}
					>
						<Text
							style={[
								styles.badgeText,
								activeFilter === filter.key && styles.activeBadgeText,
							]}
						>
							{filter.count}
						</Text>
					</View>
				</TouchableOpacity>
			))}
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	container: {
		paddingHorizontal: 16,
		paddingVertical: 8,
	},
	tab: {
		flexDirection: 'row',
		alignItems: 'center',
		paddingHorizontal: 16,
		paddingVertical: 8,
		marginRight: 12,
		borderRadius: 20,
		backgroundColor: '#F2F2F7',
	},
	activeTab: {
		backgroundColor: '#007AFF',
	},
	tabText: {
		fontSize: 14,
		fontWeight: '600',
		color: '#8E8E93',
		marginRight: 6,
	},
	activeTabText: {
		color: '#FFFFFF',
	},
	badge: {
		backgroundColor: '#E5E5EA',
		borderRadius: 10,
		minWidth: 20,
		height: 20,
		alignItems: 'center',
		justifyContent: 'center',
		paddingHorizontal: 6,
	},
	activeBadge: {
		backgroundColor: 'rgba(255, 255, 255, 0.3)',
	},
	badgeText: {
		fontSize: 12,
		fontWeight: '600',
		color: '#8E8E93',
	},
	activeBadgeText: {
		color: '#FFFFFF',
	},
});
