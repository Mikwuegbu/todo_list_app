import { format } from 'date-fns';
import { Calendar, Trash2 } from 'lucide-react-native';
import React from 'react';
import {
	Animated,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from 'react-native';
import { Task } from '@/types/task';

interface TaskItemProps {
	task: Task;
	onToggle: (id: string) => void;
	onDelete: (id: string) => void;
	style?: any;
}

export function TaskItem({ task, onToggle, onDelete, style }: TaskItemProps) {
	const isOverdue =
		task.dueDate && !task.completed && task.dueDate < new Date();

	const formatDueDate = (date: Date) => {
		const now = new Date();
		const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
		const taskDate = new Date(
			date.getFullYear(),
			date.getMonth(),
			date.getDate()
		);

		if (taskDate.getTime() === today.getTime()) {
			return 'Today';
		} else if (taskDate.getTime() === today.getTime() + 24 * 60 * 60 * 1000) {
			return 'Tomorrow';
		} else if (taskDate.getTime() === today.getTime() - 24 * 60 * 60 * 1000) {
			return 'Yesterday';
		} else {
			return format(date, 'MMM d, yyyy');
		}
	};

	return (
		<Animated.View style={[styles.container, style]}>
			<TouchableOpacity
				style={styles.content}
				onPress={() => onToggle(task.id)}
				activeOpacity={0.7}
			>
				<View style={styles.checkbox}>
					<View
						style={[
							styles.checkboxInner,
							task.completed && styles.checkboxCompleted,
						]}
					>
						{task.completed && <Text style={styles.checkmark}>✓</Text>}
					</View>
				</View>

				<View style={styles.taskContent}>
					<Text style={[styles.title, task.completed && styles.completedTitle]}>
						{task.title}
					</Text>

					{task.description && (
						<Text
							style={[
								styles.description,
								task.completed && styles.completedDescription,
							]}
						>
							{task.description}
						</Text>
					)}

					{task.dueDate && (
						<View style={styles.dueDateContainer}>
							<Calendar size={14} color={isOverdue ? '#FF3B30' : '#8E8E93'} />
							<Text style={[styles.dueDate, isOverdue && styles.overdue]}>
								{formatDueDate(task.dueDate)}
							</Text>
						</View>
					)}
				</View>
			</TouchableOpacity>

			<TouchableOpacity
				style={styles.deleteButton}
				onPress={() => onDelete(task.id)}
				activeOpacity={0.7}
			>
				<Trash2 size={20} color="#FF3B30" />
			</TouchableOpacity>
		</Animated.View>
	);
}

const styles = StyleSheet.create({
	container: {
		backgroundColor: '#FFFFFF',
		borderRadius: 12,
		marginHorizontal: 16,
		marginVertical: 4,
		shadowColor: '#000',
		shadowOffset: {
			width: 0,
			height: 1,
		},
		shadowOpacity: 0.1,
		shadowRadius: 2,
		elevation: 2,
	},
	content: {
		flexDirection: 'row',
		alignItems: 'flex-start',
		padding: 16,
		flex: 1,
	},
	checkbox: {
		marginRight: 12,
		marginTop: 2,
	},
	checkboxInner: {
		width: 24,
		height: 24,
		borderRadius: 12,
		borderWidth: 2,
		borderColor: '#C7C7CC',
		alignItems: 'center',
		justifyContent: 'center',
		backgroundColor: '#FFFFFF',
	},
	checkboxCompleted: {
		backgroundColor: '#34C759',
		borderColor: '#34C759',
	},
	checkmark: {
		color: '#FFFFFF',
		fontSize: 14,
		fontWeight: '600',
	},
	taskContent: {
		flex: 1,
	},
	title: {
		fontSize: 16,
		fontWeight: '600',
		color: '#000000',
		marginBottom: 4,
	},
	completedTitle: {
		textDecorationLine: 'line-through',
		color: '#8E8E93',
	},
	description: {
		fontSize: 14,
		color: '#8E8E93',
		lineHeight: 20,
		marginBottom: 8,
	},
	completedDescription: {
		textDecorationLine: 'line-through',
		color: '#C7C7CC',
	},
	dueDateContainer: {
		flexDirection: 'row',
		alignItems: 'center',
		marginTop: 4,
	},
	dueDate: {
		fontSize: 12,
		color: '#8E8E93',
		marginLeft: 4,
		fontWeight: '500',
	},
	overdue: {
		color: '#FF3B30',
	},
	deleteButton: {
		position: 'absolute',
		right: 16,
		top: 16,
		padding: 8,
	},
});
