import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { createTask, getAllTasksByUserId } from '$lib/dao/task.dao';

// GET /api/tasks - Fetch all tasks
export const GET: RequestHandler = async ({ url, locals }) => {
	const user = locals.user;
	if (!user) {
		throw error(401, 'Unauthorized');
	}

	const tasks = await getAllTasksByUserId(user.id);
	return json({ tasks });
};

// POST /api/tasks - Create a new task
export const POST: RequestHandler = async ({ request, locals }) => {
	try {
		const user = locals.user;
		if (!user) {
			throw error(401, 'Unauthorized');
		}

		const { title, description, deadline } = await request.json();

		// Validate input
		if (!title || title.trim().length === 0) {
			return json({ error: 'Title is required' }, { status: 400 });
		}

		if (title.length > 200) {
			return json({ error: 'Title must be less than 200 characters' }, { status: 400 });
		}

		// Create task in database
		const task = await createTask({
			title: title.trim(),
			description: description?.trim() || null,
			deadline: deadline ? new Date(deadline) : null,
			user: {
				connect: {
					id: user.id
				}
			}
		});

		return json({ task }, { status: 201 });
	} catch (err) {
		console.error('Error creating task:', err);
		return json(
			{ error: 'Failed to create task', details: (err as Error).message },
			{ status: 500 }
		);
	}
};
