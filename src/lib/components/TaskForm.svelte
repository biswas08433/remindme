<script lang="ts">
	import { Label, Input, Textarea, Button, Helper } from 'flowbite-svelte';

	let {
		title = $bindable(''),
		description = $bindable(''),
		taskDate = $bindable(''),
		onSubmit,
		onCancel,
		onDelete = null,
		submitLabel = 'Save',
		isLoading = false
	}: {
		title: string;
		description: string;
		taskDate: string;
		onSubmit: () => void | Promise<void>;
		onCancel: () => void;
		onDelete?: (() => void | Promise<void>) | null;
		submitLabel?: string;
		isLoading?: boolean;
	} = $props();

	let titleError = $state('');
	let dateError = $state('');

	function validateForm(): boolean {
		titleError = '';
		dateError = '';

		if (!title.trim()) {
			titleError = 'Title is required';
			return false;
		}

		if (title.length > 200) {
			titleError = 'Title must be less than 200 characters';
			return false;
		}

		return true;
	}

	async function handleSubmit() {
		if (validateForm()) {
			await onSubmit();
		}
	}

	async function handleDelete() {
		if (onDelete && confirm('Are you sure you want to delete this task?')) {
			await onDelete();
		}
	}

	function handleFormSubmit(event: SubmitEvent) {
		event.preventDefault();
		handleSubmit();
	}
</script>

<form onsubmit={handleFormSubmit} class="space-y-6">
	<div>
		<Label for="title" class="mb-2">
			Title <span class="text-red-600">*</span>
		</Label>
		<Input
			id="title"
			type="text"
			bind:value={title}
			placeholder="Enter task title"
			maxlength={200}
			color={titleError ? 'red' : 'default'}
			disabled={isLoading}
		/>
		{#if titleError}
			<Helper class="mt-2" color="red">{titleError}</Helper>
		{/if}
	</div>

	<div>
		<Label for="description" class="mb-2">Description</Label>
		<Textarea
			id="description"
			bind:value={description}
			placeholder="Enter task description (optional)"
			rows={4}
			maxlength={1000}
			disabled={isLoading}
		></Textarea>
		<Helper class="mt-2">
			{description.length}/1000 characters
		</Helper>
	</div>

	<div>
		<Label for="taskDate" class="mb-2">
			Task Date & Time <span class="text-red-600">*</span>
		</Label>
		<Input
			id="taskDate"
			type="datetime-local"
			bind:value={taskDate}
			color={dateError ? 'red' : 'default'}
			disabled={isLoading}
		/>
		{#if dateError}
			<Helper class="mt-2" color="red">{dateError}</Helper>
		{/if}
	</div>

	<div class="flex {onDelete ? 'justify-between' : 'justify-end'} gap-3 pt-4">
		{#if onDelete}
			<Button color="red" onclick={handleDelete} disabled={isLoading}>Delete</Button>
		{/if}

		<div class="flex gap-3">
			<Button color="alternative" onclick={onCancel} disabled={isLoading}>Cancel</Button>
			<Button type="submit" color="blue" disabled={isLoading}>
				{isLoading ? 'Saving...' : submitLabel}
			</Button>
		</div>
	</div>
</form>
