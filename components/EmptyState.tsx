import { CheckCircle2, Plus } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface EmptyStateProps {
	type: 'no-tasks' | 'no-results' | 'all-completed';
	onAddTask?: () => void;
}

export function EmptyState({ type, onAddTask }: EmptyStateProps) {
	const getContent = () => {
		switch (type) {
			case 'no-tasks':
				return {
					icon: <Plus size={48} color="#C7C7CC" />,
					title: 'No tasks yet',
					description: 'Add your first task to get started',
					showButton: true,
				};
			case 'no-results':
				return {
					icon: <CheckCircle2 size={48} color="#C7C7CC" />,
					title: 'No tasks found',
					description: 'Try adjusting your search or filters',
					showButton: false,
				};
			case 'all-completed':
				return {
					icon: <CheckCircle2 size={48} color="#34C759" />,
					title: 'All done! 🎉',
					description: "You've completed all your tasks",
					showButton: true,
				};
		}
	};

	const content = getContent();

	return (
		<View style={styles.container}>
			<View style={styles.iconContainer}>{content.icon}</View>
			<Text style={styles.title}>{content.title}</Text>
			<Text style={styles.description}>{content.description}</Text>

			{content.showButton && onAddTask && (
				<TouchableOpacity
					style={styles.addButton}
					onPress={onAddTask}
					activeOpacity={0.7}
				>
					<Plus size={20} color="#FFFFFF" />
					<Text style={styles.addButtonText}>Add Task</Text>
				</TouchableOpacity>
			)}
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		paddingHorizontal: 32,
		paddingVertical: 64,
	},
	iconContainer: {
		marginBottom: 16,
	},
	title: {
		fontSize: 20,
		fontWeight: '600',
		color: '#000000',
		marginBottom: 8,
		textAlign: 'center',
	},
	description: {
		fontSize: 16,
		color: '#8E8E93',
		textAlign: 'center',
		lineHeight: 22,
		marginBottom: 32,
	},
	addButton: {
		flexDirection: 'row',
		alignItems: 'center',
		backgroundColor: '#007AFF',
		paddingHorizontal: 24,
		paddingVertical: 12,
		borderRadius: 25,
	},
	addButtonText: {
		color: '#FFFFFF',
		fontSize: 16,
		fontWeight: '600',
		marginLeft: 8,
	},
});
