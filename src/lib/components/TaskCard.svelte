<script lang="ts">
	import type { Task } from '@prisma/client';
	import { Card, Badge } from 'flowbite-svelte';
	import {
		CalendarMonthOutline,
		ClockOutline,
		TrashBinOutline,
		CheckOutline
	} from 'flowbite-svelte-icons';

	let {
		task,
		onEdit = () => {},
		onDelete = () => {},
		onToggleComplete = () => {}
	}: {
		task: Task;
		onEdit?: (id: number) => void;
		onDelete?: (id: number) => void;
		onToggleComplete?: (id: number, completed: boolean) => void;
	} = $props();

	function formatDate(dateInput: Date | string): string {
		const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
		return date.toLocaleDateString('en-US', {
			month: 'short',
			day: 'numeric',
			year: 'numeric'
		});
	}

	function formatTime(dateInput: Date | string): string {
		const date = typeof dateInput === 'string' ? new Date(dateInput) : dateInput;
		return date.toLocaleTimeString('en-US', {
			hour: '2-digit',
			minute: '2-digit'
		});
	}

	function isOverdue(dateString: Date | string): boolean {
		const date = typeof dateString === 'string' ? new Date(dateString) : dateString;
		return date < new Date() && !task.completed;
	}

	function handleToggleClick(event: MouseEvent) {
		event.stopPropagation();
		onToggleComplete(task.id, !task.completed);
	}

	function handleDeleteClick(event: MouseEvent) {
		event.stopPropagation();
		onDelete(task.id);
	}

	function handleCardClick() {
		onEdit(task.id);
	}
</script>

<Card class="mb-3 p-2" size="md">
	<div
		onclick={handleCardClick}
		role="button"
		tabindex="0"
		onkeydown={(e) => e.key === 'Enter' && handleCardClick()}
		class="flex cursor-pointer items-center gap-3 transition-shadow hover:opacity-90"
	>
		<!-- Circular tick button -->
		<button
			onclick={handleToggleClick}
			class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all {task.completed
				? 'border-green-500 bg-green-500 hover:bg-green-600'
				: 'border-gray-300 hover:border-blue-500 dark:border-gray-600 dark:hover:border-blue-400'}"
			aria-label={task.completed ? 'Mark as incomplete' : 'Mark as complete'}
		>
			{#if task.completed}
				<CheckOutline class="h-4 w-4 text-white" />
			{/if}
		</button>

		<div class="min-w-0 flex-1">
			<div class="mb-2 flex flex-wrap items-start justify-between gap-2">
				<h3
					class="text-base font-semibold {task.completed
						? 'text-gray-500 line-through'
						: 'text-gray-900 dark:text-white'}"
				>
					{task.title}
				</h3>

				{#if task.deadline && isOverdue(task.deadline)}
					<Badge color="red" class="shrink-0">Overdue</Badge>
				{:else if task.completed}
					<Badge color="green" class="shrink-0">Completed</Badge>
				{:else if task.deadline}
					<Badge color="blue" class="shrink-0">Upcoming</Badge>
				{/if}
			</div>

			{#if task.description}
				<p
					class="mb-3 text-sm {task.completed
						? 'text-gray-500 line-through'
						: 'text-gray-700 dark:text-gray-400'}"
				>
					{task.description}
				</p>
			{/if}

			{#if task.deadline}
				<div class="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
					<div class="flex items-center gap-1">
						<CalendarMonthOutline size="sm" />
						<span>{formatDate(task.deadline)}</span>
					</div>
					<div class="flex items-center gap-1">
						<ClockOutline size="sm" />
						<span>{formatTime(task.deadline)}</span>
					</div>
				</div>
			{/if}
		</div>

		<!-- Circular delete button -->
		<button
			onclick={handleDeleteClick}
			class="group flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-red-300 transition-all hover:border-red-500 hover:bg-red-500 dark:border-red-800 dark:hover:border-red-600 dark:hover:bg-red-600"
			aria-label="Delete task"
		>
			<TrashBinOutline
				class="h-3.5 w-3.5 text-red-600 group-hover:text-white dark:text-red-400 dark:group-hover:text-white"
			/>
		</button>
	</div>
</Card>
