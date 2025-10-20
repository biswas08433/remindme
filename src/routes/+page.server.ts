import { redirect } from '@sveltejs/kit';
import { getAllTasksByUserId } from '$lib/dao/task.dao';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, depends }) => {
	const user = locals.user;
	if (!user) {
		throw redirect(302, '/auth/login');
	}

	depends('app:tasks');

	const tasks = await getAllTasksByUserId(user.id);

	return {
		tasks
	};
};
