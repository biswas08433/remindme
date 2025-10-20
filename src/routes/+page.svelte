<script lang="ts">
	import TaskList from '$lib/components/TaskList.svelte';
	import { Button } from 'flowbite-svelte';
	import { PlusOutline } from 'flowbite-svelte-icons';
	import { goto, invalidate } from '$app/navigation';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	function handleCreateTask() {
		goto('/new');
	}

	async function handleEdit(id: number) {
		goto(`/edit/${id}`);
	}

	async function handleDelete(id: number) {
		try {
			const response = await fetch(`/api/tasks/${id}`, {
				method: 'DELETE'
			});

			if (response.ok) {
				await invalidate('app:tasks');
			}
		} catch (error) {
			console.error('Error deleting task:', error);
		}
	}

	async function handleToggleComplete(id: number, completed: boolean) {
		try {
			const response = await fetch(`/api/tasks/${id}`, {
				method: 'PUT',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({ completed })
			});

			if (response.ok) {
				// Refresh the page data
				await invalidate('app:tasks');
			}
		} catch (error) {
			console.error('Error updating task:', error);
		}
	}
</script>

<div class="min-h-screen bg-gray-50 dark:bg-gray-900">
	<header class=" bg-white shadow-sm dark:bg-gray-800">
		<div class="mx-auto p-4">
			<div class="flex items-center justify-between">
				<h1 class="text-2xl font-bold text-gray-900 dark:text-white">RemindMe</h1>
				<Button size="sm" color="blue" onclick={handleCreateTask}>
					<PlusOutline class="mr-2 h-5 w-5" />
					New Task
				</Button>
			</div>
		</div>
	</header>
	<main class="mx-auto max-w-2xl px-4 py-6">
		<TaskList tasks={data.tasks} {handleEdit} {handleDelete} {handleToggleComplete} />
	</main>
</div>
