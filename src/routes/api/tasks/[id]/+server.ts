import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getTaskById, updateTask, deleteTask } from '$lib/dao/task.dao';

// GET /api/tasks/[id] - Get a single task
export const GET: RequestHandler = async ({ params, locals }) => {
	const user = locals.user;
	if (!user) {
		throw error(401, 'Unauthorized');
	}

	const { id } = params;
	const task = await getTaskById(Number(id));

	if (!task) {
		throw error(404, 'Task not found');
	}

	if (task.userId !== user.id) {
		throw error(403, 'Forbidden');
	}

	return json({ task });
};

// PUT /api/tasks/[id] - Update a task
export const PUT: RequestHandler = async ({ params, request, locals }) => {
	try {
		const user = locals.user;
		if (!user) {
			throw error(401, 'Unauthorized');
		}

		const { id } = params;
		const updates = await request.json();

		const existingTask = await getTaskById(Number(id));
		if (!existingTask) {
			throw error(404, 'Task not found');
		}

		if (existingTask.userId !== user.id) {
			throw error(403, 'Forbidden');
		}

		const task = await updateTask(Number(id), updates);
		return json({ task });
	} catch (err) {
		if ((err as any).status) {
			throw err;
		}
		return json(
			{ error: 'Failed to update task', details: (err as Error).message },
			{ status: 500 }
		);
	}
};

// DELETE /api/tasks/[id] - Delete a task
export const DELETE: RequestHandler = async ({ params, locals }) => {
	try {
		const user = locals.user;
		if (!user) {
			throw error(401, 'Unauthorized');
		}

		const { id } = params;

		const existingTask = await getTaskById(Number(id));
		if (!existingTask) {
			throw error(404, 'Task not found');
		}

		if (existingTask.userId !== user.id) {
			throw error(403, 'Forbidden');
		}

		await deleteTask(Number(id));
		return json({ success: true });
	} catch (err) {
		if ((err as any).status) {
			throw err;
		}
		return json(
			{ error: 'Failed to delete task', details: (err as Error).message },
			{ status: 500 }
		);
	}
};
