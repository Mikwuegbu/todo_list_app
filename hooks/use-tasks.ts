import AsyncStorage from '@react-native-async-storage/async-storage';
import createContextHook from '@nkzw/create-context-hook';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Task, TaskFilter, TaskSort } from '@/types/task';

const TASKS_STORAGE_KEY = 'tasks';

export const [TaskProvider, useTasks] = createContextHook(() => {
	const [tasks, setTasks] = useState<Task[]>([]);
	const [isLoading, setIsLoading] = useState(true);
	const [searchQuery, setSearchQuery] = useState('');
	const [filter, setFilter] = useState<TaskFilter>('all');
	const [sortBy, setSortBy] = useState<TaskSort>('createdAt');

	// Load tasks from AsyncStorage on mount
	useEffect(() => {
		loadTasks();
	}, []);

	const loadTasks = async () => {
		try {
			const storedTasks = await AsyncStorage.getItem(TASKS_STORAGE_KEY);
			if (storedTasks) {
				const parsedTasks = JSON.parse(storedTasks).map((task: any) => ({
					...task,
					createdAt: new Date(task.createdAt),
					dueDate: task.dueDate ? new Date(task.dueDate) : undefined,
				}));
				setTasks(parsedTasks);
			}
		} catch (error) {
			console.error('Failed to load tasks:', error);
		} finally {
			setIsLoading(false);
		}
	};

	const saveTasks = async (newTasks: Task[]) => {
		try {
			await AsyncStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(newTasks));
		} catch (error) {
			console.error('Failed to save tasks:', error);
		}
	};

	const addTask = useCallback(
		(taskData: Omit<Task, 'id' | 'createdAt'>) => {
			const newTask: Task = {
				...taskData,
				id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
				createdAt: new Date(),
			};

			const updatedTasks = [...tasks, newTask];
			setTasks(updatedTasks);
			saveTasks(updatedTasks);
		},
		[tasks]
	);

	const updateTask = useCallback(
		(id: string, updates: Partial<Task>) => {
			const updatedTasks = tasks.map((task) =>
				task.id === id ? { ...task, ...updates } : task
			);
			setTasks(updatedTasks);
			saveTasks(updatedTasks);
		},
		[tasks]
	);

	const deleteTask = useCallback(
		(id: string) => {
			const updatedTasks = tasks.filter((task) => task.id !== id);
			setTasks(updatedTasks);
			saveTasks(updatedTasks);
		},
		[tasks]
	);

	const toggleTask = useCallback(
		(id: string) => {
			updateTask(id, { completed: !tasks.find((t) => t.id === id)?.completed });
		},
		[tasks, updateTask]
	);

	// Filtered and sorted tasks
	const filteredTasks = useMemo(() => {
		let filtered = tasks;

		// Apply search filter
		if (searchQuery.trim()) {
			const query = searchQuery.toLowerCase();
			filtered = filtered.filter(
				(task) =>
					task.title.toLowerCase().includes(query) ||
					task.description?.toLowerCase().includes(query)
			);
		}

		// Apply completion filter
		switch (filter) {
			case 'active':
				filtered = filtered.filter((task) => !task.completed);
				break;
			case 'completed':
				filtered = filtered.filter((task) => task.completed);
				break;
			default:
				break;
		}

		// Apply sorting
		filtered.sort((a, b) => {
			switch (sortBy) {
				case 'title':
					return a.title.localeCompare(b.title);
				case 'dueDate':
					if (!a.dueDate && !b.dueDate) return 0;
					if (!a.dueDate) return 1;
					if (!b.dueDate) return -1;
					return a.dueDate.getTime() - b.dueDate.getTime();
				case 'createdAt':
				default:
					return b.createdAt.getTime() - a.createdAt.getTime();
			}
		});

		return filtered;
	}, [tasks, searchQuery, filter, sortBy]);

	const taskStats = useMemo(() => {
		const total = tasks.length;
		const completed = tasks.filter((task) => task.completed).length;
		const active = total - completed;
		const overdue = tasks.filter(
			(task) => task.dueDate && !task.completed && task.dueDate < new Date()
		).length;

		return { total, completed, active, overdue };
	}, [tasks]);

	return {
		tasks: filteredTasks,
		allTasks: tasks,
		isLoading,
		searchQuery,
		setSearchQuery,
		filter,
		setFilter,
		sortBy,
		setSortBy,
		taskStats,
		addTask,
		updateTask,
		deleteTask,
		toggleTask,
	};
});
