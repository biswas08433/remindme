<script lang="ts">
	import TaskForm from '$lib/components/TaskForm.svelte';
	import { goto } from '$app/navigation';
	import { Card } from 'flowbite-svelte';
	import { ArrowLeftOutline } from 'flowbite-svelte-icons';

	let title = $state('');
	let description = $state('');
	let taskDate = $state('');
	let isLoading = $state(false);
	let errorMessage = $state('');

	async function handleSubmit() {
		isLoading = true;
		errorMessage = '';

		try {
			const response = await fetch('/api/tasks', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({
					title,
					description,
					deadline: taskDate
				})
			});

			const data = await response.json();

			if (response.ok) {
				// Navigate back to home page after successful creation
				goto('/');
			} else {
				errorMessage = data.error || 'Failed to create task';
			}
		} catch (error) {
			console.error('Error creating task:', error);
			errorMessage = 'An error occurred while creating the task';
		} finally {
			isLoading = false;
		}
	}

	function handleCancel() {
		goto('/');
	}
</script>

<div class="min-h-screen bg-gray-50 dark:bg-gray-900">
	<!-- Mobile-optimized header -->
	<header class="sticky top-0 z-10 bg-white shadow-sm dark:bg-gray-800">
		<div class="mx-auto max-w-2xl px-4 py-4">
			<div class="flex items-center gap-3">
				<button
					onclick={handleCancel}
					class="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
					aria-label="Go back"
				>
					<ArrowLeftOutline class="h-6 w-6" />
				</button>
				<h1 class="text-2xl font-bold text-gray-900 dark:text-white">New Task</h1>
			</div>
		</div>
	</header>
	<div class="p-4">
		<TaskForm
			bind:title
			bind:description
			bind:taskDate
			onSubmit={handleSubmit}
			onCancel={handleCancel}
			submitLabel="Create Task"
			{isLoading}
		/>
	</div>
</div>
