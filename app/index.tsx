import { router } from 'expo-router';
import { Plus, SlidersHorizontal } from 'lucide-react-native';
import React, { useCallback } from 'react';
import {
	ActivityIndicator,
	Animated,
	FlatList,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EmptyState } from '@/components/EmptyState';
import { FilterTabs } from '@/components/FilterTabs';
import { SearchBar } from '@/components/SearchBar';
import { TaskItem } from '@/components/TaskItem';
import { useTasks } from '@/hooks/use-tasks';
import { Task } from '@/types/task';

export default function TaskListScreen() {
	const {
		tasks,
		isLoading,
		searchQuery,
		setSearchQuery,
		filter,
		setFilter,
		taskStats,
		toggleTask,
		deleteTask,
	} = useTasks();

	const handleAddTask = useCallback(() => {
		router.push('/add-task');
	}, []);

	const renderTask = useCallback(
		({ item, index }: { item: Task; index: number }) => {
			return (
				<TaskItem
					task={item}
					onToggle={toggleTask}
					onDelete={deleteTask}
					style={{
						transform: [
							{
								scale: new Animated.Value(1),
							},
						],
					}}
				/>
			);
		},
		[toggleTask, deleteTask]
	);

	const getEmptyStateType = () => {
		if (searchQuery.trim()) return 'no-results';
		if (taskStats.total === 0) return 'no-tasks';
		if (filter === 'active' && taskStats.active === 0) return 'all-completed';
		return 'no-results';
	};

	if (isLoading) {
		return (
			<SafeAreaView style={styles.container}>
				<View style={styles.loadingContainer}>
					<ActivityIndicator size="large" color="#007AFF" />
					<Text style={styles.loadingText}>Loading tasks...</Text>
				</View>
			</SafeAreaView>
		);
	}

	return (
		<SafeAreaView style={styles.container}>
			<View style={styles.header}>
				<View style={styles.headerTop}>
					<Text style={styles.title}>Tasks</Text>
					<TouchableOpacity
						style={styles.headerButton}
						onPress={() => {
							/* TODO: Add sort/filter options */
						}}
						activeOpacity={0.7}
					>
						<SlidersHorizontal size={24} color="#007AFF" />
					</TouchableOpacity>
				</View>

				<SearchBar value={searchQuery} onChangeText={setSearchQuery} />

				<FilterTabs
					activeFilter={filter}
					onFilterChange={setFilter}
					taskStats={taskStats}
				/>
			</View>

			<FlatList
				data={tasks}
				renderItem={renderTask}
				keyExtractor={(item) => item.id}
				contentContainerStyle={[
					styles.listContainer,
					tasks.length === 0 && styles.emptyListContainer,
				]}
				showsVerticalScrollIndicator={false}
				ListEmptyComponent={
					<EmptyState type={getEmptyStateType()} onAddTask={handleAddTask} />
				}
			/>

			<TouchableOpacity
				style={styles.fab}
				onPress={handleAddTask}
				activeOpacity={0.8}
			>
				<Plus size={28} color="#FFFFFF" />
			</TouchableOpacity>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#F8F9FA',
	},
	loadingContainer: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
	},
	loadingText: {
		marginTop: 16,
		fontSize: 16,
		color: '#8E8E93',
	},
	header: {
		backgroundColor: '#FFFFFF',
		paddingBottom: 8,
		shadowColor: '#000',
		shadowOffset: {
			width: 0,
			height: 1,
		},
		shadowOpacity: 0.1,
		shadowRadius: 2,
		elevation: 2,
	},
	headerTop: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		paddingHorizontal: 16,
		paddingVertical: 16,
	},
	title: {
		fontSize: 32,
		fontWeight: '700',
		color: '#000000',
	},
	headerButton: {
		padding: 8,
	},
	listContainer: {
		paddingVertical: 8,
	},
	emptyListContainer: {
		flexGrow: 1,
	},
	fab: {
		position: 'absolute',
		right: 20,
		bottom: 20,
		width: 56,
		height: 56,
		borderRadius: 28,
		backgroundColor: '#007AFF',
		alignItems: 'center',
		justifyContent: 'center',
		shadowColor: '#000',
		shadowOffset: {
			width: 0,
			height: 4,
		},
		shadowOpacity: 0.3,
		shadowRadius: 8,
		elevation: 8,
	},
});
