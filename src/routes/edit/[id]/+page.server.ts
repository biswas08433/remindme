import type { PageServerLoad } from './$types';
import { getTaskById } from '$lib/dao/task.dao';

export const load: PageServerLoad = async ({ params }) => {
	const { id } = params;

	const task = await getTaskById(parseInt(id, 10));
	return {
		task
	};
};
