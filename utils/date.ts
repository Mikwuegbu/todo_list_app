export const formatRelativeDate = (date: Date): string => {
	const now = new Date();
	const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
	const targetDate = new Date(
		date.getFullYear(),
		date.getMonth(),
		date.getDate()
	);

	const diffTime = targetDate.getTime() - today.getTime();
	const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

	if (diffDays === 0) return 'Today';
	if (diffDays === 1) return 'Tomorrow';
	if (diffDays === -1) return 'Yesterday';
	if (diffDays > 1 && diffDays <= 7) return `In ${diffDays} days`;
	if (diffDays < -1 && diffDays >= -7) return `${Math.abs(diffDays)} days ago`;

	return date.toLocaleDateString('en-US', {
		month: 'short',
		day: 'numeric',
		year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
	});
};

export const isOverdue = (date: Date, completed: boolean): boolean => {
	if (completed) return false;
	const now = new Date();
	const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
	const targetDate = new Date(
		date.getFullYear(),
		date.getMonth(),
		date.getDate()
	);
	return targetDate < today;
};
