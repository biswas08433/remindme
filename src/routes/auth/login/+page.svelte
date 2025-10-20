<script lang="ts">
	import { Section, Register } from 'flowbite-svelte-blocks';
	import { Button, Checkbox, Label, Input } from 'flowbite-svelte';
	import type { PageProps } from './$types';
	import { enhance } from '$app/forms';

	let { form }: PageProps = $props();
</script>

<div class="py-8">
	<Section name="login">
		<Register href="/">
			{#snippet top()}
				RemindMe
			{/snippet}
			<div class="space-y-4 p-6 sm:p-8 md:space-y-6">
				<form class="flex flex-col space-y-6" method="POST" use:enhance>
					<h3 class="p-0 text-xl font-medium text-gray-900 dark:text-white">Login</h3>
					{#if form?.error}
						<div class="text-sm text-red-500">{form.error}</div>
					{/if}
					<Label class="space-y-2">
						<span>Your Username</span>
						<Input type="text" name="username" placeholder="Your Username" required />
					</Label>
					<Label class="space-y-2">
						<span>Your password</span>
						<Input type="password" name="password" placeholder="•••••" required />
					</Label>
					<Button type="submit" class="w-full1">Sign in</Button>
					<p class="text-sm font-light text-gray-500 dark:text-gray-400">
						Don’t have an account yet? <a
							href="/auth/register"
							class="font-medium text-primary-600 hover:underline dark:text-primary-500">Sign up</a
						>
					</p>
				</form>
			</div>
		</Register>
	</Section>
</div>
