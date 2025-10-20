import { fail, redirect } from '@sveltejs/kit';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request, fetch, cookies }) => {
		const data = await request.formData();
		const username = data.get('username') as string;
		const password = data.get('password') as string;

		// Basic validation
		if (!username || !password) {
			return fail(400, { error: 'Username and password are required' });
		}

		const response = await fetch('/api/auth/register', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({ username, password })
		});

		const result = await response.json();

		if (!response.ok) {
			return fail(response.status, {
				error: result.error ? result.error : 'Registration failed'
			});
		}

		// Store token in cookie
		cookies.set('token', result.token, {
			path: '/',
			httpOnly: true,
			secure: process.env.NODE_ENV === 'production',
			sameSite: 'strict',
			maxAge: 60 * 60 * 24 // 24 hours
		});

		// Redirect to homepage
		return redirect(303, '/');
	}
};
