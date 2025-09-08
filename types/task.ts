export interface Task {
	id: string;
	title: string;
	description?: string;
	completed: boolean;
	createdAt: Date;
	dueDate?: Date;
}

export type TaskFilter = 'all' | 'active' | 'completed';

export type TaskSort = 'createdAt' | 'dueDate' | 'title';
