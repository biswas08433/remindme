<script lang="ts">
	import { Tabs, TabItem, Badge, Alert } from 'flowbite-svelte';
	import { InfoCircleSolid } from 'flowbite-svelte-icons';
	import TaskCard from './TaskCard.svelte';
	import type { Task } from '@prisma/client';

	let {
		tasks = [],
		handleEdit,
		handleDelete,
		handleToggleComplete
	}: {
		tasks: Task[];
		handleEdit: (id: number) => void;
		handleDelete: (id: number) => void;
		handleToggleComplete: (id: number, completed: boolean) => void;
	} = $props();

	let activeTab = $state('all');

	let filteredTasks = $derived.by(() => {
		const now = new Date();

		switch (activeTab) {
			case 'upcoming':
				return tasks.filter((r) => !r.completed && r.deadline && new Date(r.deadline) >= now);
			case 'completed':
				return tasks.filter((r) => r.completed);
			case 'overdue':
				return tasks.filter((r) => !r.completed && r.deadline && new Date(r.deadline) < now);
			default:
				return tasks;
		}
	});
	let upcomingCount = $derived(
		tasks.filter((r) => !r.completed && r.deadline && new Date(r.deadline) >= new Date()).length
	);
	let completedCount = $derived(tasks.filter((r) => r.completed).length);
	let overdueCount = $derived(
		tasks.filter((r) => !r.completed && r.deadline && new Date(r.deadline) < new Date()).length
	);
</script>

<div class="w-full">
	<Tabs style="underline" classes={{ content: 'bg-transparent p-0 mt-4' }} class="mb-2">
		<TabItem open={activeTab === 'all'} onclick={() => (activeTab = 'all')}>
			{#snippet titleSlot()}
				<span class="flex items-center gap-2 text-sm sm:text-base">
					All
					<Badge>{tasks.length}</Badge>
				</span>
			{/snippet}

			<div>
				{#if filteredTasks.length === 0}
					<Alert color="blue" class="mb-4">
						{#snippet icon()}
							<InfoCircleSolid class="h-5 w-5" />
						{/snippet}
						<span class="font-medium">No tasks yet!</span>
						Get started by creating your first task.
					</Alert>
				{:else}
					{#each filteredTasks as task (task.id)}
						<TaskCard
							{task}
							onEdit={handleEdit}
							onDelete={handleDelete}
							onToggleComplete={handleToggleComplete}
						/>
					{/each}
				{/if}
			</div>
		</TabItem>

		<TabItem open={activeTab === 'upcoming'} onclick={() => (activeTab = 'upcoming')}>
			{#snippet titleSlot()}
				<span class="flex items-center gap-2 text-sm sm:text-base">
					Upcoming
					<Badge color="blue">{upcomingCount}</Badge>
				</span>
			{/snippet}
			<div>
				{#if filteredTasks.length === 0}
					<Alert color="blue" class="mb-4">
						{#snippet icon()}
							<InfoCircleSolid class="h-5 w-5" />
						{/snippet}
						<span class="font-medium">No upcoming tasks</span>
					</Alert>
				{:else}
					{#each filteredTasks as task (task.id)}
						<TaskCard
							{task}
							onEdit={handleEdit}
							onDelete={handleDelete}
							onToggleComplete={handleToggleComplete}
						/>
					{/each}
				{/if}
			</div>
		</TabItem>

		<TabItem open={activeTab === 'overdue'} onclick={() => (activeTab = 'overdue')}>
			{#snippet titleSlot()}
				<span class="flex items-center gap-2 text-sm sm:text-base">
					Overdue
					<Badge color="red">{overdueCount}</Badge>
				</span>
			{/snippet}
			<div>
				{#if filteredTasks.length === 0}
					<Alert color="green" class="mb-4">
						{#snippet icon()}
							<InfoCircleSolid class="h-5 w-5" />
						{/snippet}
						<span class="font-medium">Great job!</span>
						You have no overdue tasks.
					</Alert>
				{:else}
					{#each filteredTasks as task (task.id)}
						<TaskCard
							{task}
							onEdit={handleEdit}
							onDelete={handleDelete}
							onToggleComplete={handleToggleComplete}
						/>
					{/each}
				{/if}
			</div>
		</TabItem>

		<TabItem open={activeTab === 'completed'} onclick={() => (activeTab = 'completed')}>
			{#snippet titleSlot()}
				<span class="flex items-center gap-2 text-sm sm:text-base">
					Completed
					<Badge color="green">{completedCount}</Badge>
				</span>
			{/snippet}

			<div>
				{#if filteredTasks.length === 0}
					<Alert color="blue" class="mb-4">
						{#snippet icon()}
							<InfoCircleSolid class="h-5 w-5" />
						{/snippet}
						<span class="font-medium">No completed tasks</span>
					</Alert>
				{:else}
					{#each filteredTasks as task (task.id)}
						<TaskCard
							{task}
							onEdit={handleEdit}
							onDelete={handleDelete}
							onToggleComplete={handleToggleComplete}
						/>
					{/each}
				{/if}
			</div>
		</TabItem>
	</Tabs>
</div>
