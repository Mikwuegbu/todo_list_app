import { router, Stack } from 'expo-router';
import { Calendar, X } from 'lucide-react-native';
import React, { useState } from 'react';
import {
	Alert,
	KeyboardAvoidingView,
	Platform,
	ScrollView,
	StyleSheet,
	Text,
	TextInput,
	TouchableOpacity,
	View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTasks } from '@/hooks/use-tasks';

export default function AddTaskScreen() {
	const { addTask } = useTasks();
	const [title, setTitle] = useState('');
	const [description, setDescription] = useState('');
	const [dueDate, setDueDate] = useState<Date | undefined>();

	const handleSave = () => {
		if (!title.trim()) {
			Alert.alert('Error', 'Please enter a task title');
			return;
		}

		addTask({
			title: title.trim(),
			description: description.trim() || undefined,
			completed: false,
			dueDate,
		});

		router.back();
	};

	const handleDateSelect = (selectedDate: Date) => {
		setDueDate(selectedDate);
	};

	const formatDate = (date: Date) => {
		return date.toLocaleDateString('en-US', {
			weekday: 'long',
			year: 'numeric',
			month: 'long',
			day: 'numeric',
		});
	};

	const getQuickDateOptions = () => {
		const today = new Date();
		const tomorrow = new Date(today);
		tomorrow.setDate(tomorrow.getDate() + 1);

		const nextWeek = new Date(today);
		nextWeek.setDate(nextWeek.getDate() + 7);

		return [
			{ label: 'Today', date: today },
			{ label: 'Tomorrow', date: tomorrow },
			{ label: 'Next Week', date: nextWeek },
		];
	};

	return (
		<SafeAreaView style={styles.container}>
			<Stack.Screen
				options={{
					title: 'New Task',
					headerLeft: () => (
						<TouchableOpacity
							onPress={() => router.back()}
							style={styles.headerButton}
						>
							<X size={24} color="#007AFF" />
						</TouchableOpacity>
					),
					headerRight: () => (
						<TouchableOpacity onPress={handleSave} style={styles.headerButton}>
							<Text style={styles.saveButton}>Save</Text>
						</TouchableOpacity>
					),
				}}
			/>

			<KeyboardAvoidingView
				style={styles.keyboardView}
				behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
			>
				<ScrollView
					style={styles.scrollView}
					showsVerticalScrollIndicator={false}
				>
					<View style={styles.form}>
						<View style={styles.inputGroup}>
							<Text style={styles.label}>Title *</Text>
							<TextInput
								style={styles.titleInput}
								value={title}
								onChangeText={setTitle}
								placeholder="Enter task title"
								placeholderTextColor="#C7C7CC"
								autoFocus
								returnKeyType="next"
							/>
						</View>

						<View style={styles.inputGroup}>
							<Text style={styles.label}>Description</Text>
							<TextInput
								style={styles.descriptionInput}
								value={description}
								onChangeText={setDescription}
								placeholder="Add a description (optional)"
								placeholderTextColor="#C7C7CC"
								multiline
								numberOfLines={4}
								textAlignVertical="top"
							/>
						</View>

						<View style={styles.inputGroup}>
							<Text style={styles.label}>Due Date</Text>

							{dueDate ? (
								<View style={styles.selectedDateContainer}>
									<View style={styles.selectedDate}>
										<Calendar size={20} color="#007AFF" />
										<Text style={styles.selectedDateText}>
											{formatDate(dueDate)}
										</Text>
									</View>
									<TouchableOpacity
										onPress={() => setDueDate(undefined)}
										style={styles.removeDateButton}
									>
										<X size={20} color="#FF3B30" />
									</TouchableOpacity>
								</View>
							) : (
								<TouchableOpacity
									style={styles.addDateButton}
									onPress={() => {}}
								>
									<Calendar size={20} color="#8E8E93" />
									<Text style={styles.addDateText}>Add due date</Text>
								</TouchableOpacity>
							)}

							{!dueDate && (
								<View style={styles.quickDates}>
									{getQuickDateOptions().map((option, index) => (
										<TouchableOpacity
											key={index}
											style={styles.quickDateButton}
											onPress={() => handleDateSelect(option.date)}
										>
											<Text style={styles.quickDateText}>{option.label}</Text>
										</TouchableOpacity>
									))}
								</View>
							)}
						</View>
					</View>
				</ScrollView>
			</KeyboardAvoidingView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#F8F9FA',
	},
	headerButton: {
		padding: 8,
	},
	saveButton: {
		fontSize: 17,
		fontWeight: '600',
		color: '#007AFF',
	},
	keyboardView: {
		flex: 1,
	},
	scrollView: {
		flex: 1,
	},
	form: {
		padding: 16,
	},
	inputGroup: {
		marginBottom: 24,
	},
	label: {
		fontSize: 16,
		fontWeight: '600',
		color: '#000000',
		marginBottom: 8,
	},
	titleInput: {
		backgroundColor: '#FFFFFF',
		borderRadius: 12,
		padding: 16,
		fontSize: 16,
		color: '#000000',
		borderWidth: 1,
		borderColor: '#E5E5EA',
	},
	descriptionInput: {
		backgroundColor: '#FFFFFF',
		borderRadius: 12,
		padding: 16,
		fontSize: 16,
		color: '#000000',
		borderWidth: 1,
		borderColor: '#E5E5EA',
		minHeight: 100,
	},
	selectedDateContainer: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		backgroundColor: '#FFFFFF',
		borderRadius: 12,
		padding: 16,
		borderWidth: 1,
		borderColor: '#E5E5EA',
	},
	selectedDate: {
		flexDirection: 'row',
		alignItems: 'center',
		flex: 1,
	},
	selectedDateText: {
		fontSize: 16,
		color: '#000000',
		marginLeft: 12,
	},
	removeDateButton: {
		padding: 4,
	},
	addDateButton: {
		flexDirection: 'row',
		alignItems: 'center',
		backgroundColor: '#FFFFFF',
		borderRadius: 12,
		padding: 16,
		borderWidth: 1,
		borderColor: '#E5E5EA',
	},
	addDateText: {
		fontSize: 16,
		color: '#8E8E93',
		marginLeft: 12,
	},
	quickDates: {
		flexDirection: 'row',
		marginTop: 12,
		gap: 8,
	},
	quickDateButton: {
		backgroundColor: '#F2F2F7',
		paddingHorizontal: 16,
		paddingVertical: 8,
		borderRadius: 20,
	},
	quickDateText: {
		fontSize: 14,
		fontWeight: '500',
		color: '#007AFF',
	},
});
